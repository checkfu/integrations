import assert from "node:assert/strict"
import { test } from "node:test"
import fc from "fast-check"
import { signedRequest } from "@checkfu/integrations/testing"
import { generateWebhookSecret, verifyStandardWebhook } from "@checkfu/integrations/webhooks"

const nowMs = 1_800_000_000_000
const toleranceMs = 300_000
const body = fc.jsonValue().map((value) => Buffer.from(JSON.stringify({ value })))
const runs = { numRuns: 200 }

void test("a delivery signed with a secret verifies with that secret", async () => {
	await fc.assert(
		fc.asyncProperty(body, async (payload) => {
			const secret = generateWebhookSecret()
			const request = await signedRequest("webhook", payload, secret, { nowMs })
			assert.equal((await verifyStandardWebhook(request, secret, { nowMs })).ok, true)
		}),
		runs,
	)
})

void test("changing any one body byte fails the signature", async () => {
	await fc.assert(
		fc.asyncProperty(
			body,
			fc.nat(),
			fc.integer({ min: 1, max: 255 }),
			async (payload, at, flip) => {
				const secret = generateWebhookSecret()
				const request = await signedRequest("webhook", payload, secret, { nowMs })
				const changed = Buffer.from(request.body)
				changed[at % changed.length] ^= flip
				assert.deepEqual(
					await verifyStandardWebhook({ ...request, body: changed }, secret, { nowMs }),
					{ ok: false, reason: "signature" },
				)
			},
		),
		runs,
	)
})

void test("a different secret fails the signature", async () => {
	await fc.assert(
		fc.asyncProperty(body, async (payload) => {
			const request = await signedRequest("webhook", payload, generateWebhookSecret(), { nowMs })
			assert.equal(
				(await verifyStandardWebhook(request, generateWebhookSecret(), { nowMs })).ok,
				false,
			)
		}),
		runs,
	)
})

void test("a delivery older or newer than the tolerance fails", async () => {
	await fc.assert(
		fc.asyncProperty(
			body,
			fc.integer({ min: toleranceMs + 1000, max: 10 * toleranceMs }),
			fc.boolean(),
			async (payload, skewMs, late) => {
				const secret = generateWebhookSecret()
				const request = await signedRequest("webhook", payload, secret, { nowMs })
				const outcome = await verifyStandardWebhook(request, secret, {
					nowMs: late ? nowMs + skewMs : nowMs - skewMs,
				})
				assert.equal(outcome.ok, false)
			},
		),
		runs,
	)
})
