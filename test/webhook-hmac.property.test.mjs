import assert from "node:assert/strict"
import { test } from "node:test"
import fc from "fast-check"
import { signedRequest } from "@checkfu/integrations/testing"
import { verifyWebhook } from "@checkfu/integrations/webhooks"

const nowMs = 1_800_000_000_000
const runs = { numRuns: 100 }
// Header values lose surrounding whitespace and a comma separates repeated headers, so a secret or
// token is visible ASCII without a comma.
const secret = fc.stringMatching(/^[!-+\--~]{8,64}$/)
const twoSecrets = fc.tuple(secret, secret).filter(([left, right]) => left !== right)
const receiverUrl = "https://receiver.example.test/twilio"

// One source per HMAC layout: the bare body, a timestamp before the body, and Twilio's sorted form.
const layouts = [
	{
		source: /** @type {const} */ ("github"),
		timestamped: false,
		body: fc
			.record({
				action: fc.string(),
				repository: fc.record({ id: fc.nat() }),
				value: fc.jsonValue(),
			})
			.map((value) => Buffer.from(JSON.stringify(value))),
	},
	{
		source: /** @type {const} */ ("slack"),
		timestamped: true,
		body: fc
			.record({
				event_id: fc.string(),
				event: fc.record({ type: fc.string() }),
				value: fc.jsonValue(),
			})
			.map((value) => Buffer.from(JSON.stringify(value))),
	},
	{
		source: /** @type {const} */ ("twilio"),
		timestamped: false,
		body: fc
			.dictionary(
				fc.stringMatching(/^[A-Za-z0-9_.-]{1,12}$/),
				fc.string().filter((value) => !value.includes("\0")),
				{ minKeys: 1 },
			)
			.map((fields) => Buffer.from(new URLSearchParams(fields).toString())),
	},
]
const options = { nowMs, receiverUrl }

// A form's signature covers its decoded fields, so a changed byte in Twilio's body may still decode
// to the same form (%2A and %2a). Change a decoded value instead.
const changeOneByte = (source, body, at, flip) => {
	if (source === "twilio") {
		const form = new URLSearchParams(body.toString())
		const keys = [...form.keys()]
		const key = keys[at % keys.length]
		form.set(key, form.get(key) + String.fromCharCode(32 + (flip % 95)))
		return Buffer.from(form.toString())
	}
	const changed = Buffer.from(body)
	changed[at % changed.length] ^= flip
	return changed
}

for (const { source, timestamped, body } of layouts) {
	void test(`${source}: a delivery signed with a secret verifies with that secret`, async () => {
		await fc.assert(
			fc.asyncProperty(body, secret, async (payload, key) => {
				const request = await signedRequest(source, payload, key, options)
				assert.equal((await verifyWebhook(source, request, key, options)).ok, true)
			}),
			runs,
		)
	})

	void test(`${source}: changing the signed content fails the signature`, async () => {
		await fc.assert(
			fc.asyncProperty(
				body,
				secret,
				fc.nat(),
				fc.integer({ min: 1, max: 255 }),
				async (payload, key, at, flip) => {
					const request = await signedRequest(source, payload, key, options)
					const changed = { ...request, body: changeOneByte(source, request.body, at, flip) }
					assert.deepEqual(await verifyWebhook(source, changed, key, options), {
						ok: false,
						reason: "signature",
					})
				},
			),
			runs,
		)
	})

	void test(`${source}: a different secret fails the signature`, async () => {
		await fc.assert(
			fc.asyncProperty(body, twoSecrets, async (payload, [signer, verifier]) => {
				const request = await signedRequest(source, payload, signer, options)
				assert.deepEqual(await verifyWebhook(source, request, verifier, options), {
					ok: false,
					reason: "signature",
				})
			}),
			runs,
		)
	})

	if (timestamped) {
		void test(`${source}: a delivery older or newer than the tolerance fails`, async () => {
			await fc.assert(
				fc.asyncProperty(
					body,
					secret,
					fc.integer({ min: 301, max: 3000 }),
					fc.boolean(),
					async (payload, key, skewSeconds, late) => {
						const request = await signedRequest(source, payload, key, options)
						const at = nowMs + (late ? 1 : -1) * skewSeconds * 1000
						assert.deepEqual(await verifyWebhook(source, request, key, { ...options, nowMs: at }), {
							ok: false,
							reason: "timestamp",
						})
					},
				),
				runs,
			)
		})
	}
}

void test("github: an unsigned event header changes only the claimed event", async () => {
	await fc.assert(
		fc.asyncProperty(
			layouts[0].body,
			secret,
			fc.stringMatching(/^[a-z_]{1,24}$/),
			fc.stringMatching(/^[a-z_]{1,24}$/),
			async (payload, key, first, second) => {
				const request = await signedRequest("github", payload, key, options)
				const withEvent = async (event) => {
					const headers = new Headers(request.headers)
					headers.set("x-github-event", event)
					return verifyWebhook("github", { ...request, headers }, key, options)
				}
				const [left, right] = [await withEvent(first), await withEvent(second)]
				if (!left.ok || !right.ok) {
					return assert.fail("a signed delivery failed to verify")
				}
				const { claimed: leftClaim, ...leftProven } = left
				const { claimed: rightClaim, ...rightProven } = right
				assert.deepEqual(leftProven, rightProven)
				assert.equal(leftClaim.event?.startsWith(first), true)
				assert.equal(rightClaim.event?.startsWith(second), true)
			},
		),
		runs,
	)
})

void test("telegram: any token other than the secret fails", async () => {
	await fc.assert(
		fc.asyncProperty(twoSecrets, async ([key, token]) => {
			const body = Buffer.from(JSON.stringify({ update_id: 1, message: { text: "hello" } }))
			const headers = new Headers({ "x-telegram-bot-api-secret-token": token })
			assert.equal((await verifyWebhook("telegram", { body, headers }, key, options)).ok, false)
			headers.set("x-telegram-bot-api-secret-token", key)
			assert.equal((await verifyWebhook("telegram", { body, headers }, key, options)).ok, true)
		}),
		runs,
	)
})
