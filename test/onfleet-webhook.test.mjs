import assert from "node:assert/strict"
import { createHmac } from "node:crypto"
import { test } from "node:test"
import { defineService } from "@checkfu/integrations/validate"
import {
	isWebhookEndpointSecret,
	verifyWebhook,
	webhookHeaders,
} from "@checkfu/integrations/webhooks"

// Exact taskPredictedEta example from https://docs.onfleet.com/reference/webhook-payload-examples
const body = Buffer.from(`{
  "predictedArrivalTime": 1793383200000,
  "triggerId": 31,
  "triggerName": "taskPredictedEta",
  "taskId": "fwh7fhVNlmMeY4JbC7DiY2HO",
  "workerId": "ZmGkGjvWBhN3eU5G~kVjAV0D",
  "adminId": null,
  "data": {
    "task": {
      "id": "fwh7fhVNlmMeY4JbC7DiY2HO",
      "shortId": "8e3b1b1d",
      "state": 1,
      "worker": "ZmGkGjvWBhN3eU5G~kVjAV0D",
      "destination": { "...": "..." },
      "recipients": [ { "...": "..." } ],
      "completeAfter": null,
      "completeBefore": null,
      "...": "..."
    },
    "worker": {
      "id": "ZmGkGjvWBhN3eU5G~kVjAV0D",
      "name": "Jane Driver",
      "onDuty": true,
      "location": [ -122.4194, 37.7749 ],
      "...": "..."
    }
  },
  "actionContext": null,
  "time": 1793376000000
}`)

const secret = "000102037f80feff"
// The public Node recipe calculates a digest with a hex-decoded key and the raw body.
// https://docs.onfleet.com/reference/secrets
const signature = createHmac("sha512", Buffer.from(secret, "hex")).update(body).digest("hex")
const headers = new Headers({
	"X-Onfleet-Signature": signature,
	"X-Private-Delivery": "unsigned-delivery",
	"X-Private-Account": "unsigned-account",
})

/** @type {import("@checkfu/integrations/validate").ServiceDefinition} */
const source = {
	format: 1,
	id: "private-onfleet-source",
	name: "Private Onfleet source",
	reference: {
		domain: "onfleet.com",
		categories: [],
		credentials: {},
		sources: {},
		surfaces: {
			events: {
				verify: {
					type: "hmac_sha512",
					encoding: "hex",
					header: "X-Onfleet-Signature",
					header_format: "{signature}",
					signed_content: "{body}",
					secret: { decode: "hex" },
				},
				event_type: "{body.triggerName}",
				event_id: "{header.X-Private-Delivery}",
				event_account: "{header.X-Private-Account}",
			},
		},
	},
	surfaces: { webhook: { setup: "import" } },
}

void test("private SHA-512 webhook definitions verify the documented Onfleet calculation and preserve claim trust", async () => {
	const definition = defineService(source)
	assert.deepEqual([...webhookHeaders(definition)].sort(), [
		"x-onfleet-signature",
		"x-private-delivery",
	])
	const verified = {
		ok: true,
		proof: "signature",
		event: "taskPredictedEta",
		id: null,
		account: null,
		claimed: { event: null, id: "unsigned-delivery" },
		payload: JSON.parse(body.toString()),
	}
	assert.deepEqual(
		await verifyWebhook(definition, { headers, body }, secret.toUpperCase()),
		verified,
	)
	const replaced = new Headers(headers)
	replaced.set("X-Private-Delivery", "changed-unsigned-delivery")
	replaced.set("X-Private-Account", "changed-unsigned-account")
	assert.deepEqual(await verifyWebhook(definition, { headers: replaced, body }, secret), {
		...verified,
		claimed: { event: null, id: "changed-unsigned-delivery" },
	})
})

void test("SHA-512 rejects altered bytes, alternative signature encodings, and invalid hex keys", async () => {
	const definition = defineService(source)
	for (const altered of [
		Buffer.concat([body, Buffer.from("\n")]),
		Buffer.from(body.toString().replace("taskPredictedEta", "taskUpdated")),
	]) {
		assert.deepEqual(await verifyWebhook(definition, { headers, body: altered }, secret), {
			ok: false,
			reason: "signature",
		})
	}
	for (const value of [
		Buffer.from(signature, "hex").toString("base64"),
		createHmac("sha512", secret).update(body).digest("hex"),
		createHmac("sha256", Buffer.from(secret, "hex")).update(body).digest("hex"),
	]) {
		const wrong = new Headers(headers)
		wrong.set("X-Onfleet-Signature", value)
		assert.deepEqual(await verifyWebhook(definition, { headers: wrong, body }, secret), {
			ok: false,
			reason: "signature",
		})
	}
	for (const invalid of [
		"",
		secret + "0",
		secret + "zz",
		`0x${secret}`,
		` ${secret}`,
		`${secret}\n`,
	]) {
		assert.deepEqual(await verifyWebhook(definition, { headers, body }, invalid), {
			ok: false,
			reason: "secret",
		})
	}
	assert.deepEqual(await verifyWebhook(definition, { headers, body }, "000102037f80fefe"), {
		ok: false,
		reason: "signature",
	})
})

void test("configured prefixes also validate the hex key at endpoint setup", async () => {
	const definition = /** @type {any} */ (structuredClone(source))
	definition.surfaces.webhook.secretPrefixes = ["hook_"]
	definition.reference.surfaces.events.verify.secret.strip_prefix = "hook_"
	assert.equal(isWebhookEndpointSecret(defineService(definition), `hook_${secret}`), true)
	assert.equal(isWebhookEndpointSecret(definition, `hook_${secret}0`), false)
	assert.equal(isWebhookEndpointSecret(definition, `hook_${secret}zz`), false)
	assert.equal((await verifyWebhook(definition, { headers, body }, `hook_${secret}`)).ok, true)
})
