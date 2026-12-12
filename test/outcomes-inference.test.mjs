import assert from "node:assert/strict"
import { test } from "node:test"
import { readOutcome } from "@checkfu/integrations/outcomes"

const formats = /** @type {const} */ ([
	"anthropic-messages",
	"openai-responses",
	"openai-completions",
])
const openai = /** @type {const} */ (["openai-responses", "openai-completions"])

const json = (status, body, headers = {}) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { "content-type": "application/json", ...headers },
	})
const messages = (status, type, details) =>
	json(status, { type: "error", error: { type, message: "text", ...details } })
const coded = (status, type, code) =>
	json(status, { error: { type, code, message: "text", param: null } })
const read = (format, response, options = {}) =>
	readOutcome("inference", response, { format, ...options })

void test("the Messages format's printed error bodies are classified by type and code", async () => {
	// https://platform.claude.com/docs/en/api/errors#error-shapes
	const missing = json(404, {
		type: "error",
		error: {
			type: "not_found_error",
			message: "The requested resource could not be found.",
		},
		request_id: "req_011CSHoEeqs5C35K2UUqR7Fy",
	})
	assert.deepEqual(await read("anthropic-messages", missing), { class: "not_found" })
	assert.match(await missing.text(), /"request_id":"req_011CSHoEeqs5C35K2UUqR7Fy"/u)

	// https://platform.claude.com/docs/en/api/errors#error-codes
	const spendCap = json(
		429,
		{
			type: "error",
			error: {
				type: "rate_limit_error",
				message: "You have reached your API usage limits: ...",
				details: { error_code: "enforced_spend_limit_reached" },
			},
			request_id: "req_018EeWyXxfu5pfWkrYcMdjWG",
		},
		{ "retry-after": "5" },
	)
	assert.deepEqual(await read("anthropic-messages", spendCap), { class: "quota_exhausted" })

	// https://platform.claude.com/docs/en/api/errors#prefill-not-supported
	const prefill = json(400, {
		type: "error",
		error: {
			type: "invalid_request_error",
			message:
				"This model does not support assistant message prefill. The conversation must end with a user message.",
		},
	})
	assert.deepEqual(await read("anthropic-messages", prefill), { class: "rejected" })
})

void test("each Messages error type has one class", async () => {
	// https://platform.claude.com/docs/en/api/errors#http-errors
	const format = "anthropic-messages"
	const wait = { "retry-after": "3" }
	for (const { status, type, expected } of [
		{
			status: 401,
			type: "authentication_error",
			expected: { class: "credential_dead", code: "authentication_error" },
		},
		{ status: 402, type: "billing_error", expected: { class: "quota_exhausted" } },
		{ status: 403, type: "permission_error", expected: { class: "denied" } },
		{ status: 404, type: "not_found_error", expected: { class: "not_found" } },
		{ status: 409, type: "conflict_error", expected: { class: "rejected" } },
		{ status: 413, type: "request_too_large", expected: { class: "too_large" } },
		{
			status: 429,
			type: "rate_limit_error",
			expected: { class: "rate_limited", retryAfterMs: 3000 },
		},
		{ status: 500, type: "api_error", expected: { class: "unavailable", retryAfterMs: 3000 } },
		{ status: 504, type: "timeout_error", expected: { class: "unavailable", retryAfterMs: 3000 } },
		{
			status: 529,
			type: "overloaded_error",
			expected: { class: "unavailable", retryAfterMs: 3000 },
		},
		{ status: 400, type: "invalid_request_error", expected: { class: "rejected" } },
		{ status: 400, type: "a_type_added_later", expected: { class: "rejected" } },
	]) {
		const body = { type: "error", error: { type, message: "text" } }
		assert.deepEqual(await read(format, json(status, body, wait)), expected, type)
	}
	// The type decides when the status disagrees.
	// https://platform.claude.com/docs/en/api/errors#sdk-error-types
	assert.deepEqual(await read(format, messages(503, "overloaded_error")), {
		class: "unavailable",
		retryAfterMs: null,
	})
	assert.deepEqual(await read(format, messages(400, "billing_error")), {
		class: "quota_exhausted",
	})
})

void test("a Messages spend cap is never a rate limit, and a ramp limit is", async () => {
	// https://platform.claude.com/docs/en/api/rate-limits#reaching-your-spend-cap
	const format = "anthropic-messages"
	for (const error_code of [
		"enforced_spend_limit_reached",
		"contract_spend_limit_reached",
		"linked_organization_spend_limit_reached",
	]) {
		assert.deepEqual(
			await read(format, messages(429, "rate_limit_error", { details: { error_code } })),
			{ class: "quota_exhausted" },
			error_code,
		)
	}
	// https://platform.claude.com/docs/en/api/rate-limits#ramp-limits
	assert.deepEqual(
		await read(
			format,
			messages(429, "rate_limit_error", { details: { error_code: "ramp_limit_exceeded" } }),
		),
		{ class: "rate_limited", retryAfterMs: null },
	)
	for (const details of [{ error_code: "a_code_added_later" }, { error_code: 7 }, "text", null]) {
		assert.deepEqual(await read(format, messages(429, "rate_limit_error", { details })), {
			class: "rate_limited",
			retryAfterMs: null,
		})
	}
})

void test("a Messages prompt over the context window is told apart by its documented phrase", async () => {
	// https://platform.claude.com/docs/en/build-with-claude/context-windows#context-window-overflow-behavior
	const format = "anthropic-messages"
	const body = (type, message) => json(400, { type: "error", error: { type, message } })
	assert.deepEqual(
		await read(format, body("invalid_request_error", "prompt is too long: 1200000 tokens")),
		{ class: "context_overflow" },
	)
	for (const response of [
		body("invalid_request_error", "max_tokens is too long"),
		body("invalid_request_error", "Prompt Is Too Long"),
		body("invalid_request_error", 7),
		json(400, { type: "error", error: { type: "invalid_request_error" } }),
		body("permission_error_later", "prompt is too long"),
	]) {
		assert.deepEqual(await read(format, response), { class: "rejected" })
	}
	for (const other of openai) {
		assert.deepEqual(
			await read(other, body("invalid_request_error", "prompt is too long: 1200000 tokens")),
			{ class: "rejected" },
		)
	}
})

void test("the Responses and Chat Completions formats are classified by code, type and status", async () => {
	for (const format of openai) {
		// https://developers.openai.com/api/docs/guides/agents-api/errors#files-api-rate-limits
		const printed = json(
			429,
			{
				error: {
					type: "rate_limit_error",
					code: "files_api_rate_limit_exceeded",
					message:
						"The Files API rate limit for your user has been exceeded. Reduce the rate of requests that access files, then try again.",
					param: null,
				},
			},
			{ "retry-after": "56" },
		)
		assert.deepEqual(await read(format, printed), { class: "rate_limited", retryAfterMs: 56_000 })

		// https://developers.openai.com/api/docs/guides/error-codes#api-errors
		for (const code of [
			"credit_balance_exhausted",
			"organization_spend_limit_exceeded",
			"project_spend_limit_exceeded",
			"api_key_spend_limit_exceeded",
			"organization_usage_limit_exceeded",
			"insufficient_quota",
			"a_billing_code_added_later",
		]) {
			assert.deepEqual(
				await read(format, coded(429, "insufficient_quota", code)),
				{ class: "quota_exhausted" },
				code,
			)
		}
		assert.deepEqual(await read(format, coded(429, "billing", "credit_balance_exhausted")), {
			class: "quota_exhausted",
		})
		assert.deepEqual(await read(format, coded(400, "insufficient_quota", null)), {
			class: "quota_exhausted",
		})

		// https://developers.openai.com/api/docs/guides/rate-limits#handle-a-429-after-sdk-retries
		for (const [type, code] of [
			["rate_limit_error", "slow_down"],
			["invalid_request_error", "rate_limit_exceeded"],
			["tokens", "a_code_added_later"],
		]) {
			assert.deepEqual(
				await read(format, coded(429, type, code)),
				{ class: "rate_limited", retryAfterMs: null },
				code,
			)
		}

		// https://developers.openai.com/api/docs/guides/rate-limits#handle-rapid-traffic-increases-and-model-overload
		assert.deepEqual(
			await read(
				format,
				json(
					503,
					{ error: { type: "service_unavailable_error", code: "server_is_overloaded" } },
					{ "retry-after": "2" },
				),
			),
			{ class: "unavailable", retryAfterMs: 2000 },
		)
		assert.deepEqual(await read(format, coded(500, "server_error", null)), {
			class: "unavailable",
			retryAfterMs: null,
		})

		// https://developers.openai.com/api/docs/guides/agents-api/errors#turn-errors
		assert.deepEqual(
			await read(format, coded(400, "invalid_request_error", "context_length_exceeded")),
			{ class: "context_overflow" },
		)

		// https://developers.openai.com/api/docs/guides/rate-limits#model-availability
		assert.deepEqual(await read(format, coded(404, "invalid_request_error", "model_not_found")), {
			class: "not_found",
		})
		assert.deepEqual(await read(format, coded(400, "invalid_request_error", "model_not_found")), {
			class: "not_found",
		})

		assert.deepEqual(await read(format, coded(401, "invalid_request_error", "invalid_api_key")), {
			class: "credential_dead",
			code: "invalid_api_key",
		})
		assert.deepEqual(await read(format, json(401, { error: { message: "text" } })), {
			class: "credential_dead",
			code: null,
		})
		assert.deepEqual(await read(format, coded(403, "invalid_request_error", null)), {
			class: "denied",
		})
		assert.deepEqual(await read(format, coded(413, "invalid_request_error", null)), {
			class: "too_large",
		})
		assert.deepEqual(await read(format, coded(400, "invalid_request_error", "invalid_prompt")), {
			class: "rejected",
		})
		assert.deepEqual(await read(format, coded(402, "invalid_request_error", null)), {
			class: "rejected",
		})
	}
})

void test("an error body that cannot be read is classified by status alone", async () => {
	const endless = () =>
		new ReadableStream({
			pull(controller) {
				controller.enqueue(new Uint8Array(16_384))
			},
		})
	const quota = JSON.stringify({
		type: "error",
		error: { type: "billing_error", code: "insufficient_quota", padding: "x".repeat(70_000) },
	})
	const bodies = [
		() => null,
		() => "",
		() => "<html><body>502 Bad Gateway</body></html>",
		() => "[]",
		() => '"insufficient_quota"',
		() => '{"error":"insufficient_quota"}',
		() => '{"error":null}',
		() => quota,
		endless,
	]
	for (const format of formats) {
		for (const body of bodies) {
			for (const { status, expected } of [
				{ status: 400, expected: { class: "rejected" } },
				{ status: 401, expected: { class: "credential_dead", code: null } },
				{ status: 403, expected: { class: "denied" } },
				{ status: 404, expected: { class: "not_found" } },
				{ status: 408, expected: { class: "unavailable", retryAfterMs: null } },
				{ status: 413, expected: { class: "too_large" } },
				{ status: 422, expected: { class: "rejected" } },
				{ status: 429, expected: { class: "rate_limited", retryAfterMs: null } },
				{ status: 500, expected: { class: "unavailable", retryAfterMs: null } },
				{ status: 503, expected: { class: "unavailable", retryAfterMs: null } },
				{ status: 529, expected: { class: "unavailable", retryAfterMs: null } },
			]) {
				const response = new Response(body(), { status })
				assert.deepEqual(await read(format, response), expected, `${format} ${status}`)
			}
		}
		assert.deepEqual(await read(format, new Response(null, { status: 402 })), {
			class: format === "anthropic-messages" ? "quota_exhausted" : "rejected",
		})
		assert.deepEqual(
			await read(
				format,
				new Response(null, { status: 302, headers: { location: "https://elsewhere.example" } }),
			),
			{ class: "malformed" },
		)
	}
})

void test("a success is ok without its body being read", async () => {
	for (const format of formats) {
		for (const status of [200, 201, 204]) {
			let pulls = 0
			const stream = new ReadableStream(
				{
					pull(controller) {
						pulls += 1
						controller.enqueue(new TextEncoder().encode('data: {"error":{}}\n\n'))
					},
				},
				{ highWaterMark: 0 },
			)
			const response = new Response(status === 204 ? null : stream, { status })
			assert.deepEqual(await read(format, response), { class: "ok" })
			assert.equal(pulls, 0)
			assert.equal(response.bodyUsed, false)
		}
		const error = json(200, { type: "error", error: { type: "overloaded_error" } })
		assert.deepEqual(await read(format, error), { class: "ok" })
	}
})

void test("an inference Retry-After is read as seconds or a date and is bounded", async () => {
	const nowMs = Date.parse("2026-12-11T10:00:00Z")
	for (const format of formats) {
		for (const { status, kind } of [
			{ status: 429, kind: "rate_limited" },
			{ status: 503, kind: "unavailable" },
		]) {
			const limited = (headers) => new Response(null, { status, headers })
			assert.deepEqual(await read(format, limited({ "retry-after": "56" })), {
				class: kind,
				retryAfterMs: 56_000,
			})
			// https://www.rfc-editor.org/rfc/rfc9110#field.retry-after
			assert.deepEqual(
				await read(format, limited({ "retry-after": "Fri, 11 Dec 2026 10:00:30 GMT" }), { nowMs }),
				{ class: kind, retryAfterMs: 30_000 },
			)
			assert.deepEqual(
				await read(format, limited({ "retry-after": "Fri, 11 Dec 2026 10:00:30 GMT" })),
				{ class: kind, retryAfterMs: null },
			)
			assert.deepEqual(await read(format, limited({ "retry-after": "999999999" })), {
				class: kind,
				retryAfterMs: 86_400_000,
			})
			assert.deepEqual(await read(format, limited({ "retry-after-ms": "250" })), {
				class: kind,
				retryAfterMs: null,
			})
		}
	}
})

void test("the inference surface needs a format, and the other surfaces ignore one", async () => {
	const failed = () => new Response(null, { status: 500 })
	await assert.rejects(readOutcome("inference", failed()), TypeError)
	await assert.rejects(readOutcome("inference", failed(), { nowMs: 0 }), /options\.format/u)
	await assert.rejects(readOutcome("inference", new Response(null, { status: 200 })), TypeError)

	const format = "anthropic-messages"
	const dead = () => messages(401, "authentication_error")
	assert.deepEqual(await readOutcome("api", dead(), { format }), { class: "credential_expired" })
	assert.deepEqual(await readOutcome("mcp", dead(), { format }), { class: "credential_expired" })
	assert.deepEqual(await readOutcome("token", dead(), { format }), { class: "rejected" })
	assert.deepEqual(await readOutcome("api", new Response(null, { status: 413 }), { format }), {
		class: "rejected",
	})
	assert.deepEqual(await readOutcome("api", new Response(null, { status: 402 }), { format }), {
		class: "rejected",
	})
	const classes = new Set()
	for (let status = 200; status < 600; status += 1) {
		for (const surface of /** @type {const} */ (["api", "mcp", "token"])) {
			const body = [204, 205, 304].includes(status) ? null : "{}"
			classes.add((await readOutcome(surface, new Response(body, { status }))).class)
		}
	}
	for (const added of ["quota_exhausted", "context_overflow", "too_large"]) {
		assert.ok(!classes.has(added), added)
	}
})
