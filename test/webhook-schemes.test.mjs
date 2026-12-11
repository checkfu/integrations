import assert from "node:assert/strict"
import { createHash, createHmac } from "node:crypto"
import { test } from "node:test"
import { sign } from "@octokit/webhooks-methods"
import { webhooks, verifyWebhook } from "@checkfu/integrations/webhooks"

void test("compiled HMAC plans come from each source's verification definition", async () => {
	assert.equal(webhooks.github.verify[0].header, "X-Hub-Signature-256")
	assert.equal(webhooks.linear.verify[0].timestamp.value, "{body.webhookTimestamp}")
	assert.equal(webhooks.polar.verify.length, 2)

	const secret = "example-github-webhook-secret"
	const json = '{"repository":{"id":9},"action":"opened","issue":{"number":1}}\n'
	const signature = await sign(secret, json)
	const headers = new Headers({ "x-hub-signature-256": signature })
	const body = Buffer.from(json)
	const opened = await verifyWebhook("github", { headers, body }, secret)
	assert.ok(opened.ok)
	assert.equal(opened.event, "issues.opened")
	headers.set("x-hub-signature-256", signature + ", " + signature)
	assert.deepEqual(await verifyWebhook("github", { headers, body }, secret), {
		ok: false,
		reason: "signature",
	})
})

void test("compiled metadata classifies unsigned headers as claims", () => {
	assert.equal(webhooks.github.fields.claimedEvent, "{header.X-GitHub-Event}.{body.action}")
	assert.equal(webhooks.github.fields.claimedEventFallback, "{header.X-GitHub-Event}")
	// @ts-expect-error -- GitHub's event header is unsigned, so the plan must not declare a signed event field
	assert.equal(webhooks.github.fields.event, undefined)
	assert.equal(webhooks.github.fields.claimedId, "{header.X-GitHub-Delivery}")
	assert.equal(webhooks.resend.fields.id, "{header.svix-id}")
	assert.equal(webhooks.polar.fields.id, "{header.webhook-id}")
	assert.equal(webhooks.notion.fields.account, "{body.workspace_id}")
})

void test("the compiler rejects unsigned timestamps and unconstrained signed headers", async () => {
	const { webhookPlan } = await import("../dist/webhook-plan.js")
	const sample = (options) =>
		/** @type {any} */ ({
			name: "Example",
			surfaces: { webhook: { setup: "import" } },
			reference: {
				surfaces: {
					events: {
						event_id: "{header.x-unbound}",
						event_account: "{header.x-account}",
						verify: {
							type: "hmac_sha256",
							encoding: "hex",
							header: "x-signature",
							header_format: "{signature}",
							...options,
						},
					},
				},
			},
		})
	assert.throws(
		() =>
			webhookPlan(
				"example",
				sample({
					signed_content: "{body}",
					timestamp: { value: "{header.x-timestamp}", unit: "s", tolerance_seconds: 300 },
				}),
			),
		/Timestamp must be covered/u,
	)
	assert.throws(
		() =>
			webhookPlan(
				"example",
				sample({
					signed_content: "{body}{timestamp}",
					header_format: "sha256={signature},t={timestamp}",
				}),
			),
		/must come from one signed header and declare a freshness limit/u,
	)
	assert.throws(
		() =>
			webhookPlan(
				"example",
				sample({
					signed_content: "{header.x-unbound}{body}",
				}),
			),
		/constrained delivery ID/u,
	)
	assert.deepEqual(webhookPlan("example", sample({ signed_content: "{body}" })).fields, {
		claimedId: "{header.x-unbound}",
	})
})

void test("a webhook whose sender leaves freshness to the receiver requires the host policy", async () => {
	const { defineService } = await import("@checkfu/integrations/validate")
	const { createHmac } = await import("node:crypto")
	const source = defineService({
		format: 1,
		id: "private-source",
		name: "Private fixture",
		surfaces: { webhook: { setup: "import" } },
		reference: {
			domain: "sender.example",
			categories: [],
			sources: {},
			credentials: {},
			surfaces: {
				events: {
					verify: {
						type: "hmac_sha256",
						encoding: "hex",
						header: "X-Signature",
						header_format: "{signature}",
						signed_content: "v0:{timestamp}:{body}",
						timestamp: { value: "{header.x-sent-at}", unit: "s", tolerance_seconds: "host" },
					},
					event_id: "{body.id}",
				},
			},
		},
	})
	const secret = "fixture-secret"
	const timestamp = "1796641200"
	const nowMs = Number(timestamp) * 1000
	const body = Buffer.from('{"id":"delivery"}')
	const headers = new Headers({
		"x-sent-at": timestamp,
		"x-signature": createHmac("sha256", secret)
			.update("v0:" + timestamp + ":")
			.update(body)
			.digest("hex"),
	})
	const request = { headers, body }
	const fresh = await verifyWebhook(source, request, secret, {
		nowMs,
		timestampToleranceSeconds: 5,
	})
	assert.ok(fresh.ok)
	assert.equal(fresh.id, "delivery")
	for (const timing of [
		{ nowMs },
		{ nowMs, timestampToleranceSeconds: -1 },
		{ nowMs, timestampToleranceSeconds: 1.5 },
		{ nowMs, timestampToleranceSeconds: Infinity },
		{ nowMs: nowMs + 6000, timestampToleranceSeconds: 5 },
	]) {
		assert.deepEqual(await verifyWebhook(source, request, secret, timing), {
			ok: false,
			reason: "timestamp",
		})
	}
	headers.set("x-sent-at", String(Number(timestamp) + 1))
	assert.deepEqual(
		await verifyWebhook(source, request, secret, { nowMs, timestampToleranceSeconds: 5 }),
		{
			ok: false,
			reason: "signature",
		},
	)
})

void test("a separate opaque signing ID requires a delimited header prefix and raw body", async () => {
	const { webhookPlan } = await import("../dist/webhook-plan.js")
	const id = "{header.x-signing-id}"
	const time = "{header.x-timestamp}"
	const canonical = id + "." + time + ".{body}"
	const sample = (signed_content) =>
		/** @type {any} */ ({
			name: "Example",
			surfaces: { webhook: { setup: "import" } },
			reference: {
				surfaces: {
					events: {
						event_id: "{body.event_id}",
						verify: {
							type: "hmac_sha256",
							header: "x-signature",
							header_format: "{signature}",
							encoding: "hex",
							signed_content,
							signing_id: id,
							timestamp: { value: time, unit: "s", tolerance_seconds: 300 },
						},
					},
				},
			},
		})
	assert.equal(webhookPlan("example", sample(canonical)).fields.id, "{body.event_id}")
	for (const ambiguous of [id + "." + time + "{body}", id + canonical]) {
		assert.throws(() => webhookPlan("example", sample(ambiguous)), /delimited signed prefix/u)
	}
})

void test("a timestamp suffixed to the exact JSON body is signed and cannot be redelimited", async () => {
	const { defineService } = await import("@checkfu/integrations/validate")
	const { createHmac } = await import("node:crypto")
	const source = defineService({
		format: 1,
		id: "private-source",
		name: "Private fixture",
		surfaces: { webhook: { setup: "import" } },
		reference: {
			domain: "sender.example",
			categories: [],
			sources: {},
			credentials: {},
			surfaces: {
				events: {
					event_type: "{body.event}",
					verify: {
						type: "hmac_sha256",
						encoding: "hex",
						header: "X-Signature",
						header_format: "sha256={signature},t={timestamp}",
						signed_content: "{body}{timestamp}",
						timestamp: { unit: "ms", tolerance_seconds: 5 },
					},
				},
			},
		},
	})
	const secret = "fixture-secret"
	const nowMs = 1_796_601_600_321
	const body = Buffer.from('{"event":"published","title":"Café"}')
	const signature = (body, timestamp) =>
		"sha256=" + createHmac("sha256", secret).update(body).update(String(timestamp)).digest("hex")
	const headers = new Headers({ "x-signature": signature(body, nowMs) + ", t=" + nowMs })
	const verified = await verifyWebhook(source, { headers, body }, secret, { nowMs })
	assert.ok(verified.ok)
	assert.equal(verified.event, "published")
	assert.equal(verified.id, null)
	assert.deepEqual(
		await verifyWebhook(source, { headers, body }, secret, { nowMs: nowMs + 5001 }),
		{ ok: false, reason: "timestamp" },
	)
	const tampered = new Headers({ "x-signature": signature(body, nowMs) + ", t=" + (nowMs + 1) })
	assert.deepEqual(await verifyWebhook(source, { headers: tampered, body }, secret, { nowMs }), {
		ok: false,
		reason: "signature",
	})

	for (const time of ["0" + nowMs, nowMs + "e0", nowMs + ", t=" + nowMs]) {
		const malformed = new Headers({ "x-signature": signature(body, time) + ", t=" + time })
		assert.deepEqual(await verifyWebhook(source, { headers: malformed, body }, secret, { nowMs }), {
			ok: false,
			reason: "timestamp",
		})
	}
	const numeric = Buffer.from("12")
	const ambiguous = new Headers({ "x-signature": signature(numeric, nowMs) + ", t=" + nowMs })
	assert.deepEqual(
		await verifyWebhook(source, { headers: ambiguous, body: numeric }, secret, { nowMs }),
		{ ok: false, reason: "signature" },
	)
})

void test("test delivery signing preserves millisecond timestamps from the suffix layout", async () => {
	const { signedRequest } = await import("@checkfu/integrations/testing")
	const nowMs = 1_796_601_600_321
	const secret = "fixture-secret"
	const request = await signedRequest("ghost", '{"event":"post.published"}', secret, { nowMs })
	assert.match(request.headers.get("x-ghost-signature"), /,t=1796601600321$/u)
	const published = await verifyWebhook("ghost", request, secret, {
		nowMs,
		timestampToleranceSeconds: 0,
	})
	assert.ok(published.ok)
	assert.equal(published.event, "post.published")
})

void test("an ISO timestamp is checked and signed verbatim before or after the body", async () => {
	const { defineService } = await import("@checkfu/integrations/validate")
	const { signHmacRequest } = await import("../dist/webhook-hmac.js")
	const { webhookPlan } = await import("../dist/webhook-plan.js")
	const { createHmac } = await import("node:crypto")
	const nowMs = Date.parse("2026-12-08T07:00:00Z")
	const time = "2026-12-08T08:00:00.000+01:00"
	const secret = "fixture-secret"
	const body = Buffer.from('{"event":"published","title":"Café"}\n')
	for (const suffix of [false, true]) {
		const source = defineService({
			format: 1,
			id: "private-source",
			name: "Private fixture",
			surfaces: { webhook: { setup: "import" } },
			reference: {
				domain: "sender.example",
				categories: [],
				sources: {},
				credentials: {},
				surfaces: {
					events: {
						event_type: "{body.event}",
						verify: {
							type: "hmac_sha256",
							encoding: "base64",
							header: "x-signature",
							header_format: "{signature}",
							signed_content: suffix ? "{body}{timestamp}" : "{timestamp}{body}",
							timestamp: { value: "{header.x-time}", unit: "iso", tolerance_seconds: 5 },
						},
					},
				},
			},
		})
		const signTime = (timestamp) => {
			const parts = suffix ? [body, timestamp] : [timestamp, body]
			const key = createHmac("sha256", secret).update(parts[0]).update(parts[1]).digest("base64")
			return new Headers({ "x-time": timestamp, "x-signature": key })
		}
		const headers = signTime(time)
		const exact = await verifyWebhook(source, { body, headers }, secret, { nowMs })
		assert.ok(exact.ok)
		assert.equal(exact.event, "published")
		const lowerCaseTime = "2026-12-08t07:00:00z"
		const lowerCase = await verifyWebhook(
			source,
			{ body, headers: signTime(lowerCaseTime) },
			secret,
			{ nowMs },
		)
		assert.ok(lowerCase.ok)
		assert.equal(lowerCase.event, "published")
		for (const skew of [-5001, 5001]) {
			assert.deepEqual(
				await verifyWebhook(source, { body, headers }, secret, { nowMs: nowMs + skew }),
				{ ok: false, reason: "timestamp" },
			)
		}
		for (const invalid of ["2026-02-30T07:00:00Z", "2026-12-08T07:00:00", "2026-12-08T24:00:00Z"]) {
			assert.deepEqual(
				await verifyWebhook(source, { body, headers: signTime(invalid) }, secret, {
					nowMs: Date.parse(invalid),
				}),
				{ ok: false, reason: "timestamp" },
			)
		}
		headers.set("x-time", "2026-12-08T07:00:00.000Z")
		assert.deepEqual(await verifyWebhook(source, { body, headers }, secret, { nowMs }), {
			ok: false,
			reason: "signature",
		})
		const [verifier] = /** @type {import("../dist/webhook-hmac.js").HmacVerifier[]} */ (
			webhookPlan(source.id, source).verify
		)
		const generated = await signHmacRequest(verifier, body, secret, nowMs, "delivery", undefined)
		assert.equal(generated.headers.get("x-time"), "2026-12-08T07:00:00.000Z")
		assert.equal((await verifyWebhook(source, generated, secret, { nowMs })).ok, true)
	}
})

void test("derived delivery IDs omit only the timestamp authenticated by the body proof", async () => {
	const { webhookPlan } = await import("../dist/webhook-plan.js")
	const definition = /** @type {any} */ ({
		format: 1,
		id: "example",
		name: "Example",
		surfaces: { webhook: { setup: "import" } },
		reference: {
			surfaces: {
				events: {
					event_id_from: "signed_body_without_timestamp",
					event_id: "{header.X-Delivery}",
					verify: {
						type: "hmac_sha256",
						encoding: "hex",
						header: "X-Signature",
						header_format: "{signature}",
						signed_content: "{body}",
						timestamp: { value: "{body.sentAt}", unit: "ms", tolerance_seconds: 60 },
					},
				},
			},
		},
	})
	const requestAt = (sentAt, value = "open") => {
		const body = Buffer.from(JSON.stringify({ entity: { value }, sentAt }))
		const signature = createHmac("sha256", "sample-key").update(body).digest("hex")
		return {
			body,
			headers: new Headers({ "X-Signature": signature, "X-Delivery": String(sentAt) }),
		}
	}
	const now = 1_800_000_000_000
	const expected = createHash("sha256").update('{"entity":{"value":"open"}}').digest("hex")
	for (const sentAt of [now, now + 1000]) {
		const result = await verifyWebhook(definition, requestAt(sentAt), "sample-key", {
			nowMs: sentAt,
		})
		assert.ok(result.ok)
		assert.equal(result.id, expected)
		assert.equal(result.claimed.id, String(sentAt))
	}
	const changed = await verifyWebhook(definition, requestAt(now, "closed"), "sample-key", {
		nowMs: now,
	})
	assert.ok(changed.ok)
	assert.notEqual(changed.id, expected)

	const events = definition.reference.surfaces.events
	const compile = () => webhookPlan(definition.id, definition)
	events.event_id = "{body.entity.value}"
	assert.throws(compile, /conflicts with a signed delivery ID/u)
	delete events.event_id
	events.verify.timestamp.value = "{body.entity.sentAt}"
	assert.throws(compile, /requires the same top-level body timestamp/u)
	delete events.verify.timestamp
	assert.throws(compile, /requires the same top-level body timestamp/u)
})

void test("a verified MAC can identify a delivery while an event fallback stays a claim", async () => {
	const definition = /** @type {any} */ ({
		format: 1,
		id: "mac-example",
		name: "MAC example",
		surfaces: { webhook: { setup: "import" } },
		reference: {
			surfaces: {
				events: {
					event_id_from: "authenticated_signature",
					event_id: "{header.X-Delivery}",
					event_type: "{header.X-Event}.{body.action}",
					event_type_fallback: "{header.X-Event}",
					verify: {
						type: "hmac_sha256",
						encoding: "hex",
						header: "X-Signature",
						header_format: "sha256={signature}",
						signed_content: "{body}",
					},
				},
			},
		},
	})
	const secret = "fixture-key"
	const request = (payload, type) => {
		const body = Buffer.from(JSON.stringify(payload))
		const mac = createHmac("sha256", secret).update(body).digest("hex")
		const headers = new Headers({
			"X-Signature": "sha256=" + mac.toUpperCase(),
			"X-Delivery": "claimed-id",
		})
		if (type !== null) {
			headers.set("X-Event", type)
		}
		return { body, headers, mac }
	}
	for (const [body, header, claim] of [
		[{ action: "opened" }, "issue", "issue.opened"],
		[{ action: 7 }, "issue", "issue"],
		[{}, "issue", "issue"],
		[{ action: "opened" }, null, null],
	]) {
		const input = request(body, header)
		assert.deepEqual(await verifyWebhook(definition, input, secret), {
			ok: true,
			proof: "signature",
			payload: body,
			id: input.mac,
			account: null,
			event: null,
			claimed: { id: "claimed-id", event: claim },
		})
		assert.deepEqual(await verifyWebhook(definition, input, "wrong-key"), {
			ok: false,
			reason: "signature",
		})
	}

	const events = definition.reference.surfaces.events
	events.verify = { type: "standard_webhooks" }
	assert.deepEqual(await verifyWebhook(definition, request({}, "issue"), secret), {
		ok: false,
		reason: "unknown_source",
	})
})
