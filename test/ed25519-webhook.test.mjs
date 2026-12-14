import assert from "node:assert/strict"
import { generateKeyPairSync, sign } from "node:crypto"
import { test } from "node:test"
import { verifyKey } from "discord-interactions"
import { defineService } from "@checkfu/integrations/validate"
import { verifyWebhook, webhookHeaders } from "@checkfu/integrations/webhooks"

/** @type {import("@checkfu/integrations/validate").ServiceDefinition} */
const definition = {
	format: 1,
	id: "private-interactions",
	name: "Private interactions",
	reference: {
		domain: "interactions.example.test",
		categories: [],
		sources: {},
		credentials: {},
		surfaces: {
			events: {
				verify: {
					type: "ed25519",
					encoding: "hex",
					header: "X-Signature-Ed25519",
					header_format: "{signature}",
					signed_content: "{header.X-Signature-Timestamp}{body}",
					secret: { decode: "hex" },
					timestamp: { unit: "s", value: "{header.X-Signature-Timestamp}", tolerance_seconds: 300 },
				},
				event_type: "{body.action}",
				event_id: "{header.X-Unsigned-Id}",
			},
		},
	},
	surfaces: { webhook: { setup: "import" } },
}

void test("Ed25519 uses the same raw bytes as the Discord SDK and leaves unsigned delivery metadata claimed", async () => {
	const service = defineService(definition)
	const { publicKey, privateKey } = generateKeyPairSync("ed25519")
	const key = publicKey.export({ type: "spki", format: "der" }).subarray(-32).toString("hex")
	const body = Buffer.from('{"action":"received"}\n')
	const timestamp = "1765152000"
	const nowMs = Number(timestamp) * 1000
	const proof = sign(null, Buffer.concat([Buffer.from(timestamp), body]), privateKey).toString(
		"hex",
	)
	const headers = new Headers({
		"X-Signature-Timestamp": timestamp,
		"X-Signature-Ed25519": proof,
		"X-Unsigned-Id": "fake-id",
	})
	assert.equal(await verifyKey(body, proof, timestamp, key), true)
	assert.deepEqual(webhookHeaders(service), [
		"x-signature-ed25519",
		"x-signature-timestamp",
		"x-unsigned-id",
	])
	assert.deepEqual(await verifyWebhook(service, { body, headers }, key, { nowMs }), {
		ok: true,
		proof: "signature",
		event: "received",
		id: null,
		account: null,
		claimed: { event: null, id: "fake-id" },
		payload: { action: "received" },
	})
	assert.deepEqual(
		await verifyWebhook(service, { body, headers }, key, { nowMs: nowMs + 301_000 }),
		{ ok: false, reason: "timestamp" },
	)
	assert.deepEqual(
		await verifyWebhook(service, { body: body.subarray(0, -1), headers }, key, { nowMs }),
		{ ok: false, reason: "signature" },
	)
	headers.set("X-Signature-Timestamp", String(Number(timestamp) + 1))
	assert.deepEqual(await verifyWebhook(service, { body, headers }, key, { nowMs }), {
		ok: false,
		reason: "signature",
	})
})

void test("Ed25519 requires the separate timestamp and original body in the signed input", () => {
	const wrong = /** @type {any} */ (structuredClone(definition))
	for (const content of ["{body}", "{header.X-Signature-Timestamp}{header.X-Unsigned-Id}{body}"]) {
		wrong.reference.surfaces.events.verify.signed_content = content
		assert.throws(() => defineService(wrong), /Ed25519.*timestamp and raw body/u)
	}
})

void test("the catalog Discord interactions verifier agrees with the Discord SDK", async () => {
	const { publicKey, privateKey } = generateKeyPairSync("ed25519")
	const key = publicKey.export({ type: "spki", format: "der" }).subarray(-32).toString("hex")
	const body = Buffer.from('{"type":3,"id":"1144","application_id":"111"}')
	const timestamp = "1765152000"
	const nowMs = Number(timestamp) * 1000
	const proof = sign(null, Buffer.concat([Buffer.from(timestamp), body]), privateKey).toString(
		"hex",
	)
	const headers = new Headers({ "X-Signature-Timestamp": timestamp, "X-Signature-Ed25519": proof })
	assert.equal(await verifyKey(body, proof, timestamp, key), true)
	const verified = await verifyWebhook("discord", { body, headers }, key, { nowMs })
	assert.equal(verified.ok, true)
	assert.equal(verified.id, "1144")
	const changed = Buffer.from('{"type":3,"id":"1145","application_id":"111"}')
	assert.equal(await verifyKey(changed, proof, timestamp, key), false)
	assert.equal(
		(await verifyWebhook("discord", { body: changed, headers }, key, { nowMs })).ok,
		false,
	)
	assert.equal(
		(await verifyWebhook("discord", { body, headers }, key, { nowMs: nowMs + 301_000 })).ok,
		false,
	)
})
