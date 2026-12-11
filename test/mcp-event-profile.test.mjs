import assert from "node:assert/strict"
import { test } from "node:test"
import agentmail from "@checkfu/integrations/services/agentmail"
import {
  canReconcileMcpEventSubscribe,
  mcpEventDiscoveryRequest,
  mcpEventListRequest,
  mcpEventProfile,
  mcpEventSubscribeRequest,
  mcpEventUnsubscribeRequest,
  readMcpEventCapabilities,
  readMcpEventLease,
  readMcpEventList,
  readMcpEventRemoval,
  validateMcpEventArguments,
  verifyMcpEventCallback,
} from "@checkfu/integrations/mcp-events"
import { defineService, validateDefinition } from "@checkfu/integrations/validate"
import { createMcpEventsServer } from "./fixtures/mcp-events-server.mjs"

function profileService(overrides = {}) {
  return /** @type {any} */ ({
    format: 1,
    id: "custom-mcp-events",
    name: "Custom MCP Events",
    reference: {
      domain: "events.example.com",
      categories: ["email"],
      sources: { mcp: { read: "2026-12-11", from: ["https://docs.events.example.com/mcp-events"] } },
      credentials: {
        token: { type: "secret", label: "Token", fields: [{ id: "token", label: "Token", secret: true }] },
      },
      surfaces: {
        mcp: {
          url: "https://mcp.events.example.com/mcp",
          accepts: [{ credential: "token", send: { header: "Authorization", value: "Bearer {token}" } }],
          events: {
            delivery: "webhook",
            capability_advertisement: true,
            signing: "standard_webhooks",
            challenge: "signed_body",
            subscription_header: "x-mcp-subscription-id",
            replay: "unsupported",
            lease: { renewable: true, default_ttl_seconds: 86400, max_ttl_seconds: 604800 },
            reconciliation: {
              matching_tuple_resubscribe: true,
              source: "https://docs.events.example.com/mcp-events#idempotency",
            },
            arguments: {
              max_bytes: 4096,
              max_depth: 4,
              max_nodes: 64,
              editor_hints: [
                {
                  name: "message.received",
                  summary: "Fires when a message arrives in an inbox.",
                  arguments: {
                    inbox_id: { type: "string", required: true, description: "Inbox identifier." },
                    priority: { type: "string", enum: ["normal", "high"] },
                  },
                },
              ],
            },
            ...overrides,
          },
        },
      },
    },
  })
}

test("validated MCP Events YAML profiles compile identically and reject unsafe declarations", () => {
  const valid = defineService(profileService())
  const compiled = mcpEventProfile(valid)
  assert.deepEqual(compiled, {
    delivery: "webhook",
    capabilityAdvertisement: true,
    signing: "standard_webhooks",
    challenge: "signed_body",
    subscriptionHeader: "x-mcp-subscription-id",
    replay: "unsupported",
    lease: { renewable: true, defaultTtlSeconds: 86400, maxTtlSeconds: 604800 },
    reconciliation: {
      matchingTupleResubscribe: true,
      source: "https://docs.events.example.com/mcp-events#idempotency",
    },
    arguments: {
      maxBytes: 4096,
      maxDepth: 4,
      maxNodes: 64,
      editorHints: [
        {
          name: "message.received",
          summary: "Fires when a message arrives in an inbox.",
          arguments: {
            inbox_id: { type: "string", required: true, description: "Inbox identifier." },
            priority: { type: "string", enum: ["normal", "high"] },
          },
        },
      ],
    },
  })
  assert.equal(canReconcileMcpEventSubscribe(valid), true)
  assert.equal(canReconcileMcpEventSubscribe(compiled), true)
  assert.equal(mcpEventProfile("agentmail"), null)
  assert.equal(mcpEventProfile(agentmail), null)
  assert.equal(canReconcileMcpEventSubscribe("agentmail"), false)
  assert.equal(canReconcileMcpEventSubscribe(null), false)

  // Conservative profile without matching_tuple_resubscribe cannot reconcile ambiguous writes
  const uncertain = defineService(profileService({ reconciliation: { matching_tuple_resubscribe: false } }))
  assert.equal(canReconcileMcpEventSubscribe(uncertain), false)

  // Bounded argument validation against profile + editor hints
  assert.deepEqual(
    validateMcpEventArguments(valid, "message.received", { inbox_id: "inbox_1", priority: "high" }),
    { inbox_id: "inbox_1", priority: "high" },
  )
  assert.throws(() => validateMcpEventArguments(valid, "message.received", {}), /Missing required MCP Events argument: inbox_id/u)
  assert.throws(() => validateMcpEventArguments(valid, "message.received", { inbox_id: 123 }), /Invalid MCP Events argument type/u)
  assert.throws(() => validateMcpEventArguments(valid, "message.received", { inbox_id: "a", priority: "urgent" }), /Invalid MCP Events argument value/u)
  assert.throws(() => validateMcpEventArguments(valid, "message.received", { inbox_id: "a".repeat(5000) }), /bounded JSON/u)

  // Schema rejects unverified reconciliation, remote $ref hints, oversized limits, and unsupported modes
  for (const invalid of [
    { delivery: "sse" },
    { capability_advertisement: false },
    { signing: "hmac_sha1" },
    { challenge: "header_echo" },
    { replay: "cursor" },
    { subscription_header: "x-other-header" },
    { lease: { renewable: true, default_ttl_seconds: 10 } },
    { lease: { renewable: true, default_ttl_seconds: 600, max_ttl_seconds: 300 } },
    { reconciliation: { matching_tuple_resubscribe: true } },
    { reconciliation: { matching_tuple_resubscribe: true, source: "http://insecure.example.com/docs" } },
    { arguments: { max_bytes: 65536 } },
    { arguments: { max_depth: 32 } },
    { arguments: { max_nodes: 2048 } },
    {
      arguments: {
        editor_hints: [{
          name: "message.received",
          arguments: { inbox_id: { type: "string", $ref: "https://evil.example/schema.json" } },
        }],
      },
    },
  ]) {
    const result = validateDefinition(profileService(invalid), { issues: true })
    assert.equal(result.ok, false, JSON.stringify(invalid))
  }
})

test("stateful MCP Events fixture exercises discovery, 2-page list, signed challenge, lost-reply recovery, replay dedup, and cleanup", async () => {
  const nowMs = Date.parse("2026-10-11T00:00:00Z")
  const secret = "whsec_" + Buffer.alloc(32, 9).toString("base64")
  const callbackUrl = "https://callbacks.example.com/inbound/mcp_1"
  const auth = "Bearer sample-vault-token"
  const definition = defineService(profileService())
  const profile = mcpEventProfile(definition)
  assert.ok(profile)

  const server = createMcpEventsServer({
    validToken: auth,
    dropFirstSubscribeReply: true,
    supportsMatchingTupleReconcile: true,
    nowMs,
  })

  // 1. Scoped discovery
  const discoverRes = await server.rpc(mcpEventDiscoveryRequest("disc_1"), { authorization: auth })
  assert.deepEqual(readMcpEventCapabilities(discoverRes.body, "disc_1"), { ok: true, advertised: true })
  assert.deepEqual(readMcpEventCapabilities(discoverRes.body, "foreign_id"), { ok: false, reason: "invalid_receipt" })

  // 2. Opaque two-page events/list pagination (independent of delivery replay)
  const discovered = []
  let cursor
  for (let page = 0; page < 4; page++) {
    const reqId = `list_${page}`
    const res = await server.rpc(mcpEventListRequest(reqId, cursor), { authorization: auth })
    const parsed = readMcpEventList(res.body, reqId)
    assert.equal(parsed.ok, true)
    if (!parsed.ok) break
    discovered.push(...parsed.webhookEvents)
    cursor = parsed.nextCursor
    if (cursor === undefined) break
  }
  assert.deepEqual(discovered, ["message.received", "message.sent"])

  // 3. Subscribe with signed verification challenge + lost reply reconciled ONLY because validated profile permits it
  const args = validateMcpEventArguments(profile, "message.received", { inbox_id: "inbox_1" })
  const target = { name: "message.received", args, callbackUrl }
  const sub1 = mcpEventSubscribeRequest("sub_req_1", { ...target, secret, ttlMs: 86_400_000 })
  let verifiedChallenge = null
  const onChallenge = async challengeReq => {
    const checked = await verifyMcpEventCallback(challengeReq, secret, {
      nowMs, expectedEvent: "message.received",
    })
    assert.equal(checked.ok, true)
    assert.equal(checked.kind, "challenge")
    verifiedChallenge = checked.challenge
    return checked.challenge
  }

  await assert.rejects(() => server.rpc(sub1, { authorization: auth, onChallenge }), /Simulated lost reply/u)
  assert.ok(verifiedChallenge)
  assert.deepEqual(server.snapshot(), { revoked: false, leaseCount: 1, leaseIds: ["sub_1"] })

  assert.equal(canReconcileMcpEventSubscribe(profile), true)
  const subRetry = mcpEventSubscribeRequest("sub_req_2", { ...target, secret, ttlMs: 86_400_000 })
  const subRes = await server.rpc(subRetry, { authorization: auth, onChallenge })
  const lease = readMcpEventLease(subRes.body, "sub_req_2", { nowMs })
  assert.equal(lease.ok, true)
  if (!lease.ok) throw new Error("Expected confirmed lease")
  assert.equal(lease.id, "sub_1")
  assert.deepEqual(server.snapshot(), { revoked: false, leaseCount: 1, leaseIds: ["sub_1"] })

  // 4. Signed event delivery, duplicate delivery dedup, wrong binding header, bad signature
  const seenEvents = new Set()
  const delivery = server.emitEvent(lease.id, { eventId: "evt_001", data: { text: "hello" } })
  for (const attempt of [delivery, delivery]) {
    const checked = await verifyMcpEventCallback(attempt, secret, {
      nowMs, expectedEvent: "message.received", expectedSubscriptionId: lease.id,
    })
    assert.equal(checked.ok, true)
    if (checked.ok && checked.kind === "event") seenEvents.add(checked.id)
  }
  assert.deepEqual([...seenEvents], ["evt_001"])

  const wrongHeader = server.emitEvent(lease.id, { eventId: "evt_002", data: { text: "spoof" }, headerOverride: "sub_other" })
  assert.deepEqual(
    await verifyMcpEventCallback(wrongHeader, secret, {
      nowMs, expectedEvent: "message.received", expectedSubscriptionId: lease.id,
    }),
    { ok: false, reason: "subscription_mismatch" },
  )
  assert.deepEqual(
    await verifyMcpEventCallback({ ...delivery, body: delivery.body.subarray(0, -1) }, secret, {
      nowMs, expectedEvent: "message.received", expectedSubscriptionId: lease.id,
    }),
    { ok: false, reason: "signature" },
  )

  // 5. Renewal confirms same lease ID
  server.setNowMs(nowMs + 3_600_000)
  const renewReq = mcpEventSubscribeRequest("renew_1", { ...target, secret, ttlMs: 86_400_000 })
  const renewRes = await server.rpc(renewReq, { authorization: auth })
  const renewed = readMcpEventLease(renewRes.body, "renew_1", { nowMs: nowMs + 3_600_000, expectedId: lease.id })
  assert.equal(renewed.ok, true)
  if (renewed.ok) assert.ok(Date.parse(renewed.refreshBefore) > Date.parse(lease.refreshBefore))

  // 6. Idempotent cleanup removes the lease once; revoked credentials are denied
  const unsub1 = await server.rpc(mcpEventUnsubscribeRequest("unsub_1", target), { authorization: auth })
  assert.deepEqual(readMcpEventRemoval(unsub1.body, "unsub_1"), { ok: true })
  const unsub2 = await server.rpc(mcpEventUnsubscribeRequest("unsub_2", target), { authorization: auth })
  assert.deepEqual(readMcpEventRemoval(unsub2.body, "unsub_2"), { ok: true })
  assert.deepEqual(server.snapshot(), { revoked: false, leaseCount: 0, leaseIds: [] })

  server.revokeCredential()
  const denied = await server.rpc(mcpEventDiscoveryRequest("disc_revoked"), { authorization: auth })
  assert.equal(denied.status, 401)
  assert.deepEqual(readMcpEventCapabilities(denied.body, "disc_revoked"), { ok: false, reason: "remote_error", code: -32001 })
})

test("profile without matching_tuple_resubscribe keeps ambiguous subscribe uncertain instead of creating duplicate leases", async () => {
  const nowMs = Date.parse("2026-10-11T00:00:00Z")
  const secret = "whsec_" + Buffer.alloc(32, 3).toString("base64")
  const callbackUrl = "https://callbacks.example.com/inbound/mcp_2"
  const auth = "Bearer sample-vault-token"
  const definition = defineService(profileService({ reconciliation: { matching_tuple_resubscribe: false } }))
  const server = createMcpEventsServer({
    validToken: auth,
    dropFirstSubscribeReply: true,
    supportsMatchingTupleReconcile: false,
    nowMs,
  })
  const target = { name: "message.received", args: { inbox_id: "inbox_2" }, callbackUrl }
  const sub1 = mcpEventSubscribeRequest("sub_u_1", { ...target, secret })
  await assert.rejects(() => server.rpc(sub1, { authorization: auth }), /Simulated lost reply/u)
  assert.equal(canReconcileMcpEventSubscribe(definition), false)
  // Host must retain uncertain state rather than blind resubscribe
  assert.equal(server.snapshot().leaseCount, 1)
})
