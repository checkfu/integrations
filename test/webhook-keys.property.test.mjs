import assert from "node:assert/strict"
import { generateKeyPairSync, sign } from "node:crypto"
import { test } from "node:test"
import fc from "fast-check"
import { defineService } from "@checkfu/integrations/validate"
import { verifyWebhook } from "@checkfu/integrations/webhooks"

const runs = { numRuns: 100 }
const time = 1_765_152_000
const nowMs = time * 1000
const body = fc
	.record({ action: fc.string({ minLength: 1 }), value: fc.jsonValue() })
	.map((value) => Buffer.from(JSON.stringify(value)))

const service = (verify, fields) =>
	defineService({
		format: 1,
		id: "private-signed-source",
		name: "Private signed source",
		reference: {
			domain: "signed.example.test",
			categories: [],
			sources: {},
			credentials: {},
			surfaces: { events: { verify, ...fields } },
		},
		surfaces: { webhook: { setup: "import" } },
	})

const ed25519 = service(
	{
		type: "ed25519",
		encoding: "hex",
		header: "X-Signature-Ed25519",
		header_format: "{signature}",
		signed_content: "{header.X-Signature-Timestamp}{body}",
		secret: { decode: "hex" },
		timestamp: { unit: "s", value: "{header.X-Signature-Timestamp}", tolerance_seconds: 300 },
	},
	{ event_type: "{body.action}" },
)
const ed25519Key = () => {
	const { publicKey, privateKey } = generateKeyPairSync("ed25519")
	return {
		privateKey,
		key: publicKey.export({ type: "spki", format: "der" }).subarray(-32).toString("hex"),
	}
}
const signer = ed25519Key()
const other = ed25519Key()
const ed25519Delivery = (payload, privateKey = signer.privateKey) => ({
	body: payload,
	headers: new Headers({
		"X-Signature-Timestamp": String(time),
		"X-Signature-Ed25519": sign(
			null,
			Buffer.concat([Buffer.from(String(time)), payload]),
			privateKey,
		).toString("hex"),
	}),
})

void test("ed25519: a signed delivery verifies with the signer's public key", async () => {
	await fc.assert(
		fc.asyncProperty(body, async (payload) => {
			assert.equal(
				(await verifyWebhook(ed25519, ed25519Delivery(payload), signer.key, { nowMs })).ok,
				true,
			)
		}),
		runs,
	)
})

void test("ed25519: changing any one body byte fails the signature", async () => {
	await fc.assert(
		fc.asyncProperty(
			body,
			fc.nat(),
			fc.integer({ min: 1, max: 255 }),
			async (payload, at, flip) => {
				const request = ed25519Delivery(payload)
				const changed = Buffer.from(request.body)
				changed[at % changed.length] ^= flip
				assert.equal(
					(await verifyWebhook(ed25519, { ...request, body: changed }, signer.key, { nowMs })).ok,
					false,
				)
			},
		),
		runs,
	)
})

void test("ed25519: another key's signature fails", async () => {
	await fc.assert(
		fc.asyncProperty(body, async (payload) => {
			const request = ed25519Delivery(payload, other.privateKey)
			assert.deepEqual(await verifyWebhook(ed25519, request, signer.key, { nowMs }), {
				ok: false,
				reason: "signature",
			})
		}),
		runs,
	)
})

const issuer = "https://issuer.example.test"
const audience = "fixture-application"
const keysUrl = issuer + "/keys"
const keyId = "fixture-key"
const jwt = service(
	{
		type: "jwt",
		header: "Authorization",
		algorithm: "RS256",
		issuer,
		keys: keysUrl,
		skew_seconds: 60,
		keys_max_age_seconds: 600,
		claims: { action: "{body.action}" },
	},
	{ event_type: "{body.action}" },
)
const rsa = () => generateKeyPairSync("rsa", { modulusLength: 2048 })
const jwtSigner = rsa()
const jwtOther = rsa()
const publicKey = {
	...jwtSigner.publicKey.export({ format: "jwk" }),
	kid: keyId,
	use: "sig",
	alg: "RS256",
}
const jwtOptions = {
	nowMs,
	jwt: { audience, keySet: { url: keysUrl, fetchedAtMs: nowMs, keys: [publicKey] } },
}
const part = (value) => Buffer.from(JSON.stringify(value)).toString("base64url")
const token = (claims, privateKey = jwtSigner.privateKey) => {
	const encoded =
		part({ alg: "RS256", kid: keyId }) +
		"." +
		part({ iss: issuer, aud: audience, nbf: time - 30, exp: time + 30, ...claims })
	return encoded + "." + sign("RSA-SHA256", Buffer.from(encoded), privateKey).toString("base64url")
}
const claims = fc.dictionary(fc.stringMatching(/^x_[a-z]{1,8}$/), fc.jsonValue(), { maxKeys: 4 })
const jwtDelivery = (signed, payload) => ({
	body: payload,
	headers: new Headers({ authorization: "Bearer " + signed }),
})
const action = (payload) => JSON.parse(payload.toString()).action

void test("jwt: a token signed by a published key verifies", async () => {
	await fc.assert(
		fc.asyncProperty(claims, body, async (extra, payload) => {
			assert.equal(
				(
					await verifyWebhook(
						jwt,
						jwtDelivery(token({ ...extra, action: action(payload) }), payload),
						[],
						jwtOptions,
					)
				).ok,
				true,
			)
		}),
		{ numRuns: 30 },
	)
})

void test("jwt: changing any one byte of the signed token fails", async () => {
	await fc.assert(
		fc.asyncProperty(
			claims,
			body,
			fc.nat(),
			fc.integer({ min: 1, max: 255 }),
			async (extra, payload, at, flip) => {
				const original = token({ ...extra, action: action(payload) })
				const bytes = Buffer.from(original)
				bytes[at % bytes.length] ^= flip
				const changed = bytes.toString("latin1")
				// A header carries visible ASCII only, and a flip in a final character's unused low bits
				// decodes to the same bytes, so neither is a changed token.
				const decoded = (value) =>
					value
						.split(".")
						.map((segment) => Buffer.from(segment, "base64url").toString("hex"))
						.join(".")
				fc.pre(/^[\u0021-\u007e]+$/.test(changed) && decoded(changed) !== decoded(original))
				assert.equal(
					(await verifyWebhook(jwt, jwtDelivery(changed, payload), [], jwtOptions)).ok,
					false,
				)
			},
		),
		{ numRuns: 30 },
	)
})

void test("jwt: a token signed by an unpublished key fails", async () => {
	await fc.assert(
		fc.asyncProperty(claims, body, async (extra, payload) => {
			const request = jwtDelivery(
				token({ ...extra, action: action(payload) }, jwtOther.privateKey),
				payload,
			)
			assert.equal((await verifyWebhook(jwt, request, [], jwtOptions)).ok, false)
		}),
		{ numRuns: 30 },
	)
})
