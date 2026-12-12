import assert from "node:assert/strict"
import { createHash, createHmac, randomBytes } from "node:crypto"
import linear from "@checkfu/integrations/connectors/linear"
import linearService from "@checkfu/integrations/services/linear"
import { providerNames } from "@checkfu/integrations/provider-names"
import { catalogByKind } from "@checkfu/integrations/catalog"
import { discordReplyRequest } from "@checkfu/integrations/channels"
import { indexedConnectors, indexedProviders } from "@checkfu/integrations/index"
import { connectors } from "@checkfu/integrations/connectors"
import {
	canReconcileMcpEventSubscribe,
	mcpEventProfile,
	readMcpEventRemoval,
} from "@checkfu/integrations/mcp-events"
import { readOutcome } from "@checkfu/integrations/outcomes"
import { indexedProvider, providerRequest, providers } from "@checkfu/integrations/providers"
import {
	channelHandshakeRequest,
	channelSigningKeys,
	fakeService,
	signedChannelDelivery,
	signedRequest,
} from "@checkfu/integrations/testing"
import { manualWebhookSetup, webhookSetup } from "@checkfu/integrations/webhook-setup"
import { verifyWebhook } from "@checkfu/integrations/webhooks"

assert.ok(Object.values(providers).some((provider) => Object.keys(provider.routes).length > 0))
assert.deepEqual(readMcpEventRemoval({ jsonrpc: "2.0", id: "remove", result: {} }, "remove"), {
	ok: true,
})
assert.equal(mcpEventProfile("agentmail"), null)
assert.equal(canReconcileMcpEventSubscribe("agentmail"), false)
assert.equal(connectors.linear.mcp.registration, "client_id_document")
assert.equal(linear, connectors.linear)
assert.equal(providerNames.openai, providers.openai.name)
assert.ok(indexedConnectors.filter((entry) => entry.status === "active").length >= 1000)
assert.ok(indexedProviders.filter((entry) => entry.status === "active").length >= 200)
assert.ok(
	indexedProviders.every(
		(entry) =>
			entry.tier === "indexed" &&
			!Object.hasOwn(providers, entry.id) &&
			new URL(providerRequest(indexedProvider(entry), entry.format, "sample-key").baseURL)
				.hostname === entry.domain,
	),
)
assert.ok(
	indexedConnectors.every(
		(entry) => entry.registration && entry.checked && entry.tier === "indexed",
	),
)
assert.ok(catalogByKind.channel.some((entry) => entry.id === "discord"))
assert.equal(discordReplyRequest("123", "fixture", "reply").redirect, "manual")
assert.ok(catalogByKind.trigger.some((entry) => entry.id === "webhook"))
assert.equal(webhookSetup("airtable")?.managedOnly, true)
assert.equal(manualWebhookSetup("airtable"), null)

const organizationId = "ae69a7ad-9d20-459f-9d46-152f5376b8a3"
const event = { organizationId, type: "Issue", action: "create", data: { id: "fixture-issue" } }
const now = Date.now()
const body = Buffer.from(JSON.stringify({ ...event, webhookTimestamp: now }))
const secret = randomBytes(32).toString("hex")
const { headers } = await signedRequest("linear", body, secret, { nowMs: now })
const expected = {
	ok: true,
	proof: "signature",
	claimed: { event: null, id: null },
	payload: JSON.parse(body.toString()),
	event: "Issue.create",
	account: organizationId,
	id: createHash("sha256").update(JSON.stringify(event)).digest("hex"),
}
assert.deepEqual(await verifyWebhook("linear", { body, headers }, secret, { nowMs: now }), expected)
assert.deepEqual(
	await verifyWebhook("linear", { body: body.subarray(0, -1), headers }, secret, { nowMs: now }),
	{ ok: false, reason: "signature" },
)

const { default: slack } = await import("@checkfu/integrations/services/slack")
const { default: openai } = await import("@checkfu/integrations/providers/openai")
const { defineService, defineProvider, validateDefinition } =
	await import("@checkfu/integrations/validate")
assert.equal(slack.id, "slack")
assert.ok(slack.reference.surfaces.events.verify.header)
assert.equal(openai.id, "openai")
assert.doesNotThrow(() => validateDefinition(slack))
assert.doesNotThrow(() => validateDefinition(openai))

assert.equal(defineProvider(openai), openai)
const service = defineService({
	format: 1,
	id: "private-hook",
	name: "Private hook",
	surfaces: { webhook: { setup: "import" } },
	reference: {
		domain: "hooks.example.com",
		categories: [],
		credentials: {},
		sources: { events: { read: "2026-12-07", from: ["https://hooks.example.com/docs"] } },
		surfaces: {
			events: {
				verify: {
					type: "hmac_sha256",
					encoding: "hex",
					header: "X-Hook-Signature",
					header_format: "sha256={signature}",
					signed_content: "{body}",
				},
				event_id: "{body.id}",
				event_type: "{body.type}",
			},
		},
	},
})
const privateBody = Buffer.from('{"id":"evt_example","type":"created"}')
const signature = createHmac("sha256", secret).update(privateBody).digest("hex")
const privateHeaders = new Headers({ "X-Hook-Signature": `sha256=${signature}` })
assert.deepEqual(
	await verifyWebhook(service, { body: privateBody, headers: privateHeaders }, secret),
	{
		ok: true,
		proof: "signature",
		id: "evt_example",
		event: "created",
		account: null,
		claimed: { id: null, event: null },
		payload: { id: "evt_example", type: "created" },
	},
)
assert.deepEqual(await readOutcome("api", new Response(null, { status: 410 })), { class: "gone" })
assert.deepEqual(
	await readOutcome("inference", new Response(null, { status: 413 }), {
		format: "openai-responses",
	}),
	{ class: "too_large" },
)

const delivery = await signedChannelDelivery("telegram", { text: "Hello" }, "receiver-token")
assert.equal(delivery.ok && delivery.message.text, "Hello")
assert.equal((await channelHandshakeRequest("whatsapp"))?.method, "GET")
assert.equal(await channelHandshakeRequest("telegram"), null)
assert.equal(await channelSigningKeys("telegram"), null)
assert.deepEqual(fakeService(linearService, { credentials: {} }).calls, [])

const { operationEffect } = await import("@checkfu/integrations/api")
const { toolEffect } = await import("@checkfu/integrations/connectors")
assert.equal(operationEffect("GET"), "read")
assert.equal(toolEffect({ annotations: { readOnlyHint: true } }, { trusted: true }), "read")

const { apiOAuth } = await import("@checkfu/integrations/api")
const [signIn] = apiOAuth("asana")
assert.equal(signIn?.ready && signIn.tokenUrl, "https://app.asana.com/-/oauth_token")
