import assert from "node:assert/strict"
import { generateKeyPairSync, sign } from "node:crypto"
import { test } from "node:test"
import { defineService } from "@checkfu/integrations/validate"
import {
	explain,
	readWebhookKeys,
	verifyWebhook,
	webhookKeysUrl,
} from "@checkfu/integrations/webhooks"

const issuer = "https://issuer.example.test"
const audience = "fixture-application"
const url = issuer + "/keys"
const keyId = "fixture-key"
const time = 1_765_152_000
const nowMs = time * 1000
const serviceUrl = "https://tickets.example.test/connector"
const body = Buffer.from(
	JSON.stringify({ serviceUrl, channelId: "fixture", id: "delivery-1", type: "created" }),
)
const { publicKey, privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 })
const key = {
	...publicKey.export({ format: "jwk" }),
	kid: keyId,
	use: "sig",
	alg: "RS256",
	endorsements: ["fixture"],
}
const options = { nowMs, jwt: { audience, keySet: { url, fetchedAtMs: nowMs, keys: [key] } } }

/** @type {import("@checkfu/integrations/validate").ServiceDefinition} */
const definition = {
	format: 1,
	id: "private-token-source",
	name: "Private token source",
	reference: {
		domain: "issuer.example.test",
		credentials: {},
		categories: [],
		sources: {},
		surfaces: {
			events: {
				verify: {
					type: "jwt",
					header: "Authorization",
					algorithm: "RS256",
					issuer,
					keys: url,
					skew_seconds: 60,
					keys_max_age_seconds: 600,
					claims: { serviceurl: "{body.serviceUrl}" },
					endorsement: "{body.channelId}",
				},
				event_type: "{body.type}",
				event_id: "{body.id}",
			},
		},
	},
	surfaces: { webhook: { setup: "import" } },
}

const part = (value) => Buffer.from(JSON.stringify(value)).toString("base64url")
const delivery = ({ claims = {}, protectedHeader = {}, payload = body } = {}) => {
	const encoded =
		part({ alg: "RS256", kid: keyId, ...protectedHeader }) +
		"." +
		part({
			iss: issuer,
			aud: audience,
			nbf: time - 30,
			exp: time + 30,
			serviceurl: serviceUrl,
			...claims,
		})
	const signature = sign("RSA-SHA256", Buffer.from(encoded), privateKey).toString("base64url")
	return {
		headers: new Headers({ authorization: "Bearer " + encoded + "." + signature }),
		body: payload,
	}
}

void test("a private JWT webhook checks the sender and leaves unsigned delivery metadata claimed", async () => {
	const source = defineService(definition)
	assert.deepEqual(webhookKeysUrl(source), { url, maxAgeSeconds: 600, format: "jwks" })
	assert.deepEqual(await verifyWebhook(source, delivery(), [], options), {
		ok: true,
		proof: "jwt",
		event: null,
		id: null,
		account: null,
		claimed: { event: "created", id: "delivery-1" },
		payload: JSON.parse(body.toString()),
	})
})

void test("the key set reader returns the keys of a JSON Web Key Set from the key address", async () => {
	const source = defineService(definition)
	const document = JSON.stringify({ keys: [key, "not a key"] })
	assert.deepEqual(await readWebhookKeys(source, new Response(document), { nowMs }), {
		url,
		fetchedAtMs: nowMs,
		keys: [key],
	})
	assert.deepEqual(
		await verifyWebhook(source, delivery(), [], {
			nowMs,
			jwt: { audience, keySet: await readWebhookKeys(source, new Response(document), { nowMs }) },
		}).then((result) => result.ok),
		true,
	)
	const redirected = new Response(document)
	Object.defineProperty(redirected, "redirected", { value: true })
	const elsewhere = new Response(document)
	Object.defineProperty(elsewhere, "url", { value: "https://other.example.test/keys" })
	for (const response of [
		new Response(document, { status: 404 }),
		redirected,
		elsewhere,
		new Response(JSON.stringify({ keys: "none" })),
		new Response(JSON.stringify({ keys: Array.from({ length: 513 }, () => key) })),
		new Response("x".repeat(256 * 1024 + 1)),
	]) {
		assert.equal(await readWebhookKeys(source, response, { nowMs }), null)
	}
	assert.equal(await readWebhookKeys("stripe", new Response(document)), null, "no token verifier")
})

void test("a key format other than a key set or certificates is refused", () => {
	const verify = { ...definition.reference.surfaces.events.verify }
	const surfaces = (keys_format) => ({
		...definition.reference.surfaces,
		events: { ...definition.reference.surfaces.events, verify: { ...verify, keys_format } },
	})
	for (const format of ["jwks", "x509"]) {
		const source = defineService({
			...definition,
			reference: { ...definition.reference, surfaces: surfaces(format) },
		})
		assert.equal(webhookKeysUrl(source)?.format, format)
	}
	assert.throws(() =>
		defineService({
			...definition,
			reference: { ...definition.reference, surfaces: surfaces("pem") },
		}),
	)
})

void test("key selection accepts a large rotating public key set with one matching key", async () => {
	const source = defineService(definition)
	const keys = [...Array.from({ length: 300 }, (_, i) => ({ ...key, kid: `unmatched-${i}` })), key]
	assert.equal(
		(
			await verifyWebhook(source, delivery(), [], {
				...options,
				jwt: { ...options.jwt, keySet: { ...options.jwt.keySet, keys } },
			})
		).ok,
		true,
	)
})

void test("JWT verification refuses altered claims, stale keys, ambiguous keys, and unnamed algorithms", async () => {
	const source = defineService(definition)
	for (const claims of [
		{ iss: "https://wrong.example.test" },
		{ aud: "wrong-app" },
		{ serviceurl: "https://different.example.test" },
		{ exp: time - 61 },
		{ nbf: time + 61 },
	]) {
		assert.equal((await verifyWebhook(source, delivery({ claims }), [], options)).ok, false)
	}
	const unsigned = JSON.parse(body.toString())
	unsigned.channelId = "another-channel"
	assert.equal(
		(
			await verifyWebhook(
				source,
				delivery({ payload: Buffer.from(JSON.stringify(unsigned)) }),
				[],
				options,
			)
		).ok,
		false,
	)
	assert.deepEqual(
		await verifyWebhook(source, delivery(), [], {
			...options,
			jwt: { ...options.jwt, keySet: { ...options.jwt.keySet, fetchedAtMs: nowMs - 601_000 } },
		}),
		{ ok: false, reason: "keys" },
	)
	assert.deepEqual(
		await verifyWebhook(source, delivery(), [], {
			...options,
			jwt: { ...options.jwt, keySet: { ...options.jwt.keySet, keys: [key, key] } },
		}),
		{ ok: false, reason: "keys" },
	)
	assert.deepEqual(
		await verifyWebhook(source, delivery({ protectedHeader: { alg: "none" } }), [], options),
		{ ok: false, reason: "signature" },
	)
})

void test("JWT diagnostics report the proof without including bearer tokens, bodies, or keys", async () => {
	const source = defineService(definition)
	const request = delivery()
	const steps = await explain(source, request, [], options)
	assert.deepEqual(steps, [
		{ kind: "scheme", schemes: ["jwt"] },
		{
			kind: "inputs",
			bodyBytes: body.byteLength,
			headers: [{ name: "authorization", present: true }],
		},
		{ kind: "result", ok: true, proof: "jwt" },
	])
	const text = JSON.stringify(steps)
	for (const value of [
		request.headers.get("authorization"),
		body.toString("utf8"),
		key.n,
		key.kid,
	]) {
		assert.equal(text.includes(value), false)
	}
	assert.deepEqual(await verifyWebhook(source, request, [], { nowMs }), {
		ok: false,
		reason: "keys",
	})

	const invalidClaim = /** @type {any} */ (structuredClone(definition))
	invalidClaim.reference.surfaces.events.event_id = "{header.Authorization}"
	assert.throws(() => defineService(invalidClaim), /must exclude the token/u)
})

void test("an address claim must name the body's address, whatever its letter case or trailing slash", async () => {
	const source = defineService({
		...definition,
		id: "private-address-source",
		reference: {
			...definition.reference,
			surfaces: {
				events: {
					...definition.reference.surfaces.events,
					verify: {
						...definition.reference.surfaces.events.verify,
						claims: {},
						address_claims: { serviceurl: "{body.serviceUrl}" },
					},
				},
			},
		},
	})
	const missing = "missing"
	const verify = (claims, bodyAddress = serviceUrl) =>
		verifyWebhook(
			source,
			delivery({
				claims,
				payload: Buffer.from(
					JSON.stringify({
						...JSON.parse(body.toString()),
						serviceUrl: bodyAddress === missing ? undefined : bodyAddress,
					}),
				),
			}),
			[],
			options,
		)
	assert.equal((await verify({})).ok, true)
	assert.equal((await verify({ serviceurl: serviceUrl.toUpperCase() + "//" })).ok, true)
	assert.equal((await verify({}, "HTTPS://Tickets.Example.Test/connector/")).ok, true)
	for (const [claims, bodyAddress] of /** @type {Array<[any, any?]>} */ ([
		[{ serviceurl: "https://different.example.test" }],
		[{ serviceurl: serviceUrl + "/x" }],
		[{ serviceurl: "/" + serviceUrl }],
		[{ serviceurl: "" }, ""],
		[{ serviceurl: "/" }, "/"],
		[{ serviceurl: undefined }],
		[{ serviceurl: undefined }, missing],
		[{ serviceurl: 7 }, 7],
		[{ serviceurl: null }, null],
		[{}, missing],
		[{}, "https://tickets.example.test/connector/x"],
	])) {
		assert.deepEqual(
			await verify(claims, bodyAddress),
			{ ok: false, reason: "claims" },
			JSON.stringify([claims, bodyAddress]),
		)
	}
})

void test("an address claim is a body field, named once, and the audience is a credential", () => {
	const withVerify = (change) => ({
		...definition,
		reference: {
			...definition.reference,
			surfaces: {
				events: {
					...definition.reference.surfaces.events,
					verify: { ...definition.reference.surfaces.events.verify, ...change },
				},
			},
		},
	})
	assert.doesNotThrow(() => defineService(withVerify({ audience: "{credential.app_id}" })))
	for (const change of [
		{ address_claims: { serviceurl: "{body.serviceUrl}" } },
		{ claims: {}, address_claims: { serviceurl: "https://tickets.example.test" } },
		{ claims: {}, address_claims: { serviceurl: "{credential.app_id}" } },
		{ audience: "fixture-application" },
		{ audience: "{body.serviceUrl}" },
	]) {
		assert.throws(() => defineService(withVerify(change)), JSON.stringify(change))
	}
})
