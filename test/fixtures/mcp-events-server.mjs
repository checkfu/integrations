import assert from "node:assert/strict"
import { Webhook } from "standardwebhooks"

function canonicalTuple(params) {
  return JSON.stringify({
    name: params.name,
    arguments: params.arguments,
    url: params.delivery?.url,
  })
}

/**
 * Reusable stateful MCP Events JSON-RPC & signed callback fixture.
 * Covers capability discovery, two-page opaque events/list pagination,
 * signed verification challenge, matching-tuple resubscribe reconciliation,
 * lost reply simulation, duplicate signed event delivery, renewal, and cleanup.
 */
export function createMcpEventsServer({
  validToken = "Bearer sample-vault-token",
  events = [
    { name: "message.received", delivery: ["webhook"] },
    { name: "message.sent", delivery: ["webhook"] },
    { name: "internal.stream", delivery: ["sse"] },
  ],
  pageSize = 1,
  supportsMatchingTupleReconcile = true,
  dropFirstSubscribeReply = false,
  nowMs = Date.parse("2026-10-11T00:00:00Z"),
  leaseTtlMs = 86_400_000,
} = {}) {
  const leasesByTuple = new Map()
  const leasesById = new Map()
  const rpcCalls = []
  let revoked = false
  let nextLeaseNumber = 1
  let droppedOnce = false
  let currentNowMs = nowMs

  function signCallback(payload, { id, secret, subscriptionId = undefined, timestampMs = currentNowMs }) {
    const rawKey = secret.startsWith("whsec_") ? Buffer.from(secret.slice(6), "base64") : Buffer.from(secret, "base64")
    const body = Buffer.from(JSON.stringify(payload) + "\n")
    const signature = new Webhook(rawKey, { format: "raw" }).sign(id, new Date(timestampMs), body)
    const headers = new Headers({
      "content-type": "application/json",
      "webhook-id": id,
      "webhook-timestamp": String(Math.floor(timestampMs / 1000)),
      "webhook-signature": signature,
      ...(subscriptionId === undefined ? {} : { "x-mcp-subscription-id": subscriptionId }),
    })
    return { method: "POST", headers, body }
  }

  return {
    rpcCalls,
    setNowMs(value) { currentNowMs = value },
    revokeCredential() { revoked = true },
    snapshot() {
      return {
        revoked,
        leaseCount: leasesById.size,
        leaseIds: [...leasesById.keys()].sort(),
      }
    },
    /** @param {any} message @param {{ authorization?: string, onChallenge?: (req: any) => Promise<string> }} [options] */
    async rpc(message, { authorization, onChallenge } = {}) {
      rpcCalls.push({ method: message.method, id: message.id, authorized: !revoked && authorization === validToken })
      if (revoked || authorization !== validToken) {
        return { status: 401, body: { jsonrpc: "2.0", id: message.id, error: { code: -32001, message: "Unauthorized" } } }
      }
      switch (message.method) {
        case "server/discover":
          return {
            status: 200,
            body: { jsonrpc: "2.0", id: message.id, result: { resultType: "complete", capabilities: { events: {} } } },
          }
        case "events/list": {
          const offset = message.params?.cursor === undefined ? 0 : Number(message.params.cursor.replace(/^page:/u, ""))
          assert.ok(Number.isSafeInteger(offset) && offset >= 0)
          const slice = events.slice(offset, offset + pageSize)
          const nextCursor = offset + pageSize < events.length ? `page:${offset + pageSize}` : undefined
          return {
            status: 200,
            body: {
              jsonrpc: "2.0", id: message.id,
              result: { resultType: "complete", events: slice, ...(nextCursor === undefined ? {} : { nextCursor }) },
            },
          }
        }
        case "events/subscribe": {
          const tuple = canonicalTuple(message.params)
          const existing = supportsMatchingTupleReconcile ? leasesByTuple.get(tuple) : undefined
          const lease = existing ?? {
            id: `sub_${nextLeaseNumber++}`,
            tuple,
            name: message.params.name,
            callbackUrl: message.params.delivery.url,
            secret: message.params.delivery.secret,
            refreshBefore: new Date(currentNowMs + (message.params.ttlMs ?? leaseTtlMs)).toISOString(),
          }
          if (existing === undefined) {
            if (onChallenge !== undefined) {
              const challengeValue = `verify_${lease.id}`
              const challengeReq = signCallback(
                { type: "verification", challenge: challengeValue },
                { id: `msg_verify_${lease.id}`, secret: lease.secret },
              )
              const echoed = await onChallenge(challengeReq)
              if (echoed !== challengeValue) {
                return {
                  status: 200,
                  body: { jsonrpc: "2.0", id: message.id, error: { code: -32010, message: "Challenge rejected" } },
                }
              }
            }
            leasesByTuple.set(tuple, lease)
            leasesById.set(lease.id, lease)
          } else {
            lease.secret = message.params.delivery.secret
            lease.refreshBefore = new Date(currentNowMs + (message.params.ttlMs ?? leaseTtlMs)).toISOString()
          }
          if (dropFirstSubscribeReply && !droppedOnce) {
            droppedOnce = true
            throw new Error("Simulated lost reply after upstream subscribe commit")
          }
          return {
            status: 200,
            body: {
              jsonrpc: "2.0", id: message.id,
              result: {
                resultType: "complete", id: lease.id, refreshBefore: lease.refreshBefore,
                cursor: null, truncated: false,
              },
            },
          }
        }
        case "events/unsubscribe": {
          const tuple = canonicalTuple(message.params)
          const lease = leasesByTuple.get(tuple)
          if (lease !== undefined) {
            leasesByTuple.delete(tuple)
            leasesById.delete(lease.id)
          }
          return { status: 200, body: { jsonrpc: "2.0", id: message.id, result: { resultType: "complete" } } }
        }
        default:
          return {
            status: 200,
            body: { jsonrpc: "2.0", id: message.id, error: { code: -32601, message: "Method not found" } },
          }
      }
    },
    /** @param {string} subscriptionId @param {{ eventId: string, data: Record<string, unknown>, timestamp?: string, headerOverride?: string }} options */
    emitEvent(subscriptionId, { eventId, data, timestamp = new Date(currentNowMs).toISOString(), headerOverride }) {
      const lease = leasesById.get(subscriptionId)
      assert.ok(lease, `Unknown lease ${subscriptionId}`)
      return signCallback(
        { eventId, name: lease.name, timestamp, data, cursor: null },
        { id: eventId, secret: lease.secret, subscriptionId: headerOverride ?? lease.id },
      )
    },
  }
}
