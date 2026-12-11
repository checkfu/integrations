import assert from "node:assert/strict"
import { createHmac } from "node:crypto"
import { test } from "node:test"
import { channels } from "@checkfu/integrations/channels"
import twilio from "@checkfu/integrations/services/twilio"
import { subscriptionSetup } from "@checkfu/integrations/subscriptions"
import { signedRequest } from "@checkfu/integrations/testing"
import { defineService } from "@checkfu/integrations/validate"
import { manualWebhookSetup } from "@checkfu/integrations/webhook-setup"
import { verifyWebhook, webhookHeaders } from "@checkfu/integrations/webhooks"

// The published incoming-call example uses this exact URL, parameters, Auth Token, and signature.
// https://www.twilio.com/docs/usage/security#explore-the-algorithm-yourself
const url = "https://example.com/myapp.php?foo=1&bar=2"
const secret = "12345"
const form =
	"Digits=1234&To=%2B18005551212&From=%2B14158675310&Caller=%2B14158675310&CallSid=CA1234567890ABCDE"
const signature = "L/OH5YylLD5NRKLltdqwSvS0BnU="
const receipt = {
	ok: true,
	proof: "signature",
	payload: null,
	event: null,
	id: null,
	account: null,
	claimed: { event: null, id: null },
}
const refused = { ok: false, reason: "signature" }

/** @param {string | Buffer} [body] */
function request(body = form, proof = signature) {
	return {
		body: Buffer.from(body),
		headers: new Headers({
			"Content-Type": "application/x-www-form-urlencoded",
			"X-Twilio-Signature": proof,
		}),
	}
}

function signatureForContent(content) {
	return createHmac("sha1", secret).update(content).digest("base64")
}

function customDefinition() {
	const source = /** @type {any} */ (structuredClone(twilio))
	source.id = "private-sorted-form"
	delete source.reference.surfaces.channel.form_message_lookup
	return source
}

void test("Twilio's published form signature verifies through both catalog and private definitions", async () => {
	for (const source of ["twilio", defineService(customDefinition())]) {
		assert.deepEqual(webhookHeaders(source), ["x-twilio-signature"])
		assert.deepEqual(await verifyWebhook(source, request(), secret, { receiverUrl: url }), receipt)
	}
	const signed = await signedRequest("twilio", form, secret, { receiverUrl: url })
	assert.equal(signed.headers.get("x-twilio-signature"), signature)
	assert.deepEqual(await verifyWebhook("twilio", signed, secret, { receiverUrl: url }), receipt)
	assert.equal(manualWebhookSetup("twilio"), null)
	assert.equal(manualWebhookSetup(twilio), null)
	assert.equal(subscriptionSetup("twilio"), null)
	assert.equal(Object.hasOwn(channels, "twilio"), false)
})

void test("the form verifier uses the exact callback and requires its signature", async () => {
	for (const receiverUrl of [
		undefined,
		"",
		url.replace("https:", "http:"),
		url.replace(".com", ".net"),
		url.replace(".php?", ".php/?"),
		url.replace(".com", ".com:443"),
		url.replace("foo=1&bar=2", "bar=2&foo=1"),
	]) {
		assert.deepEqual(await verifyWebhook("twilio", request(), secret, { receiverUrl }), refused)
	}
	for (const proof of ["", signature.slice(1), signature + "=", signature + ", " + signature]) {
		assert.deepEqual(
			await verifyWebhook("twilio", request(form, proof), secret, { receiverUrl: url }),
			refused,
		)
	}
	const unsigned = request()
	unsigned.headers.delete("X-Twilio-Signature")
	assert.deepEqual(await verifyWebhook("twilio", unsigned, secret, { receiverUrl: url }), refused)
	assert.deepEqual(
		await verifyWebhook("twilio", request(), "wrong-token", { receiverUrl: url }),
		refused,
	)
	for (const body of [
		form.replace("1234", "2234"),
		form.replace("Digits=", "digits="),
		form + "&Other=1",
	]) {
		assert.deepEqual(
			await verifyWebhook("twilio", request(body), secret, { receiverUrl: url }),
			refused,
		)
	}
	await assert.rejects(signedRequest("twilio", form, secret), /Missing signed webhook inputs/u)
})

void test("URL serialization and form decoding preserve Twilio's canonical inputs", async () => {
	const receiverUrl = "https://example.com:443/form?q=%2b+O'hara"
	const proof = signatureForContent(receiverUrl + "Body café\r\n+ x Flaglowerx")
	for (const body of [
		"lower=x&Flag=&Body=+caf%C3%A9%0D%0A%2B+x+",
		"%42ody=%20caf%c3%a9%0d%0a%2b%20x%20&lower=x&Flag=",
	]) {
		assert.deepEqual(
			await verifyWebhook("twilio", request(body, proof), secret, { receiverUrl }),
			receipt,
		)
	}
	for (const normalized of [
		receiverUrl.replace(":443", ""),
		receiverUrl.replace("%2b", "%2B"),
		receiverUrl.replace("'", "%27"),
	]) {
		assert.deepEqual(
			await verifyWebhook(
				"twilio",
				request("Body=+caf%C3%A9%0D%0A%2B+x+&Flag=&lower=x", proof),
				secret,
				{ receiverUrl: normalized },
			),
			refused,
		)
	}
})

void test("malformed form inputs and unsupported URL variants fail even with an equivalent signature", async () => {
	const single = signatureForContent(url + "A1")
	for (const body of [
		"A=1&A=1",
		"A=1&%41=1",
		"A=1&",
		"&A=1",
		"A=1&&A=1",
		"A=1&missing",
		"A=1&=",
		"A[]=1",
	]) {
		assert.deepEqual(
			await verifyWebhook("twilio", request(body, single), secret, { receiverUrl: url }),
			refused,
		)
	}
	for (const [body, canonical] of [
		["A=%", "A%"],
		["A=%C3", "A�"],
		["A=%GG", "A%GG"],
		["A=%00", "A\0"],
		["A=1\n", "A1\n"],
		[Buffer.from([65, 61, 255]), "A�"],
		["", ""],
		['{"A":1}', ""],
	]) {
		assert.deepEqual(
			await verifyWebhook("twilio", request(body, signatureForContent(url + canonical)), secret, {
				receiverUrl: url,
			}),
			refused,
		)
	}
	for (const receiverUrl of [
		"https://user:pass@example.com/form",
		"https:///example.com/form",
		"https://example.com/form#fragment",
		"https://example.com/form?q=%ZZ",
		url + "&bodySHA256=test",
		url + "&%62odySHA256=test",
	]) {
		assert.deepEqual(
			await verifyWebhook(
				"twilio",
				request("A=1", signatureForContent(receiverUrl + "A1")),
				secret,
				{ receiverUrl },
			),
			refused,
		)
	}
})

void test("canonical aliases prove the same string and expose no routing fields", async () => {
	const proof = signatureForContent(url + "A1MessageSidSMexample")
	for (const body of ["A=1&MessageSid=SMexample", "A=1MessageSidSMexample"]) {
		const delivery = request(body, proof)
		delivery.headers.set("content-type", "application/json")
		delivery.headers.set("x-event-type", "changed")
		assert.deepEqual(await verifyWebhook("twilio", delivery, secret, { receiverUrl: url }), receipt)
	}
	for (const mapping of [
		{ event_type: "incoming_message" },
		{ event_id: "{body.MessageSid}" },
		{ event_account: "{body.AccountSid}" },
		{ occurred_at: { unit: "s", value: "{body.timestamp}" } },
		{ type_from_key: { in: "body", keys: ["MessageSid"] } },
	]) {
		const source = customDefinition()
		Object.assign(source.reference.surfaces.events, mapping)
		assert.throws(() => defineService(source), /sorted form.*metadata/iu)
	}
})

void test("the private form layout refuses mixed proofs and unsigned timestamps", () => {
	const mixed = customDefinition()
	const mixedEvents = mixed.reference.surfaces.events
	mixedEvents.more_verify = [{ ...mixedEvents.verify, signed_content: "{body}" }]
	assert.throws(() => defineService(mixed), /one HMAC verifier/iu)

	const wrongScheme = customDefinition()
	Object.assign(wrongScheme.reference.surfaces.events.verify, {
		type: "standard_webhooks",
		tolerance_seconds: 300,
	})
	assert.throws(() => defineService(wrongScheme), /one HMAC verifier/iu)

	const expires = customDefinition()
	expires.reference.surfaces.events.verify.timestamp = {
		unit: "s",
		value: "{header.X-Unsigned}",
		tolerance_seconds: 300,
	}
	assert.throws(() => defineService(expires), /sorted form.*timestamp/iu)
})

void test("a private form verifier can name its own unsupported query variant", async () => {
	const custom = customDefinition()
	const verifier = custom.reference.surfaces.events.verify
	verifier.reject_url_query_parameter = "jsonDigest"
	const source = defineService(custom)
	const body = "B=3"
	for (const [key, expected] of [
		["bodySHA256", receipt],
		["jsonDigest", refused],
		["%6asonDigest", refused],
	]) {
		const receiverUrl = url + `&${key}=digest`
		const proof = signatureForContent(receiverUrl + "B3")
		assert.deepEqual(
			await verifyWebhook(source, request(body, proof), secret, { receiverUrl }),
			expected,
		)
	}
	verifier.reject_url_query_parameter = "two&keys"
	assert.throws(() => defineService(custom), /one rejected URL query parameter/iu)
	verifier.reject_url_query_parameter = "jsonDigest"
	verifier.signed_content = "{body}"
	assert.throws(() => defineService(custom), /sorted form proof/iu)
})
