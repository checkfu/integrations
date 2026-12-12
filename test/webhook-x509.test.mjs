import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { channelSigningKeys } from "@checkfu/integrations/testing"
import { readWebhookKeys, webhookKeysUrl } from "@checkfu/integrations/webhooks"

const id = "google-chat"
const keysUrl =
	"https://www.googleapis.com/service_accounts/v1/metadata/x509/chat@system.gserviceaccount.com"
const nowMs = Date.parse("2026-12-12T00:00:00Z")
const keys = await channelSigningKeys(id, { nowMs })
assert.ok(keys)
const encoder = new TextEncoder()
const read = (document) => readWebhookKeys(id, new Response(document), { nowMs })
const keySet = await read(keys.keyDocument)
assert.ok(keySet)

/** One DER element with a minimal definite length. */
function der(tag, ...parts) {
	const length = parts.reduce((total, part) => total + part.length, 0)
	const size =
		length < 0x80 ? [length] : length < 0x1_00 ? [0x81, length] : [0x82, length >> 8, length & 0xff]
	return Uint8Array.from([tag, ...size, ...parts.flatMap((part) => [...part])])
}

/** A certificate outline around any SubjectPublicKeyInfo. Its signature bytes are not checked. */
function certificate(
	spki,
	{ version = true, serial = der(0x02, Uint8Array.from([1])), after = [], signed = true } = {},
) {
	const algorithm = der(0x30, der(0x06, Uint8Array.from([42, 134, 72, 134, 247, 13, 1, 1, 11])))
	const name = der(0x30)
	const validity = der(
		0x30,
		der(0x17, encoder.encode("260101000000Z")),
		der(0x17, encoder.encode("360101000000Z")),
	)
	const tbs = der(
		0x30,
		...(version ? [der(0xa0, der(0x02, Uint8Array.from([2])))] : []),
		serial,
		algorithm,
		name,
		validity,
		name,
		spki,
		...after,
	)
	return der(0x30, tbs, algorithm, ...(signed ? [der(0x03, Uint8Array.from([0, 1, 2, 3]))] : []))
}

const pem = (bytes) =>
	`-----BEGIN CERTIFICATE-----\n${Buffer.from(bytes)
		.toString("base64")
		.match(/.{1,64}/gu)
		.join("\n")}\n-----END CERTIFICATE-----\n`
const rsaSpki = async () => {
	const pair = await crypto.subtle.generateKey(
		{
			name: "RSASSA-PKCS1-v1_5",
			modulusLength: 2048,
			publicExponent: Uint8Array.from([1, 0, 1]),
			hash: "SHA-256",
		},
		true,
		["sign", "verify"],
	)
	return new Uint8Array(await crypto.subtle.exportKey("spki", pair.publicKey))
}

void test("the key address serves certificates, which the reader turns into RSA keys", async () => {
	assert.deepEqual(webhookKeysUrl(id), { url: keysUrl, maxAgeSeconds: 21_600, format: "x509" })
	assert.equal(keySet.url, keysUrl)
	assert.equal(keySet.fetchedAtMs, nowMs)
	assert.deepEqual(
		/** @type {ReadonlyArray<any>} */ (keySet.keys).map(({ kty, kid }) => [kty, kid]),
		[["RSA", "fixture-key-1"]],
	)
	// Google's own response, fetched on 2026-12-12.
	const live = readFileSync(
		new URL("fixtures/google-chat-certificates.json", import.meta.url),
		"utf8",
	)
	const google = await read(live)
	assert.deepEqual(
		/** @type {ReadonlyArray<any>} */ (google?.keys ?? []).map(({ kty, kid, n }) => [
			kty,
			kid,
			Buffer.from(n, "base64url").length,
		]),
		Object.keys(JSON.parse(live)).map((kid) => ["RSA", kid, 256]),
	)
})

void test("a certificate document with a key that is not RSA, or a malformed entry, is refused whole", async () => {
	const rsa = await rsaSpki()
	assert.equal((await read(JSON.stringify({ a: pem(certificate(rsa)) })))?.keys.length, 1)
	assert.equal(
		(await read(JSON.stringify({ a: pem(certificate(rsa, { version: false })) })))?.keys.length,
		1,
	)
	const ec = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, [
		"sign",
		"verify",
	])
	const ecSpki = new Uint8Array(await crypto.subtle.exportKey("spki", ec.publicKey))
	const ed = /** @type {any} */ (
		await crypto.subtle.generateKey({ name: "Ed25519" }, true, ["sign", "verify"])
	)
	const edSpki = new Uint8Array(await crypto.subtle.exportKey("spki", ed.publicKey))
	const good = pem(certificate(rsa))
	const whole = certificate(rsa)
	const indefinite = Uint8Array.from(whole)
	indefinite[1] = 0x80
	const longLength = Uint8Array.from([
		0x30,
		0x83,
		0,
		whole.length >> 8,
		whole.length & 0xff,
		...whole.slice(4),
	])
	const cases = {
		"an EC key": pem(certificate(ecSpki)),
		"an Ed25519 key": pem(certificate(edSpki)),
		"a field after the key bits": pem(certificate(der(0x30, rsa.slice(4), der(0x05)))),
		"a long length that fits in one byte": pem(
			certificate(rsa, { serial: Uint8Array.from([0x02, 0x81, 0x01, 0x01]) }),
		),
		"a long length with a leading zero": pem(
			certificate(rsa, { serial: Uint8Array.from([0x02, 0x82, 0x00, 0x01, 0x01]) }),
		),
		"a high tag number": pem(certificate(rsa, { serial: Uint8Array.from([0x1f, 0x01, 0x01]) })),
		"more fields than a certificate has": pem(
			certificate(rsa, { after: Array.from({ length: 10 }, () => der(0x05)) }),
		),
		"no signature": pem(certificate(rsa, { signed: false })),
		"the key in the wrong place": pem(certificate(der(0x31, rsa.slice(4)))),
		"trailing bytes": pem(Uint8Array.from([...whole, 0])),
		"a truncated certificate": pem(whole.slice(0, -1)),
		"an indefinite length": pem(indefinite),
		"a three-byte length": pem(longLength),
		"no key field": pem(
			der(
				0x30,
				der(0x30, der(0x02, Uint8Array.from([1]))),
				der(0x30),
				der(0x03, Uint8Array.from([0])),
			),
		),
		"two certificates in one entry": good + good,
		"a public key block": good.replaceAll("CERTIFICATE", "PUBLIC KEY"),
		"bad Base64": good.replace(/[A-Za-z](?=[A-Za-z0-9+/]*\n-----END)/u, "!"),
		"an oversized certificate": pem(new Uint8Array(9000)),
		"not text": 42,
		"an empty string": "",
	}
	for (const [name, entry] of Object.entries(cases)) {
		assert.equal(await read(JSON.stringify({ good, bad: entry })), null, name)
	}
	assert.equal(await read(JSON.stringify({})), null, "no keys")
	assert.equal(
		await read(
			JSON.stringify(
				Object.fromEntries(Array.from({ length: 17 }, (_, index) => [`k${index}`, good])),
			),
		),
		null,
		"too many certificates",
	)
	assert.equal(
		await read(JSON.stringify({ keys: [] })),
		null,
		"a key set where certificates belong",
	)
	assert.equal(await read("not json"), null)
	for (const kid of [" ", " k", "k ", "k".repeat(257)]) {
		assert.equal(await read(JSON.stringify({ [kid]: good })), null, `key id ${JSON.stringify(kid)}`)
	}
	assert.equal(
		(await read(JSON.stringify({ ["k".repeat(256)]: good.replaceAll("\n", "\r\n") })))?.keys.length,
		1,
		"a 256-character key id and CRLF line breaks",
	)
	assert.equal(
		(await read(JSON.stringify({ a: pem(certificate(rsa, { after: [der(0xa3, der(0x30))] })) })))
			?.keys.length,
		1,
		"extensions after the key",
	)
	assert.equal(
		(
			await read(
				JSON.stringify(
					Object.fromEntries(Array.from({ length: 16 }, (_, index) => [`k${index}`, good])),
				),
			)
		)?.keys.length,
		16,
		"sixteen certificates",
	)
	assert.equal(await readWebhookKeys(id, new Response(keys.keyDocument, { status: 500 })), null)
	assert.equal(
		await readWebhookKeys("microsoft-teams", new Response(keys.keyDocument)),
		null,
		"certificates where a key set belongs",
	)
})
