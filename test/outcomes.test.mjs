import assert from "node:assert/strict"
import { test } from "node:test"
import { deadGrantErrors } from "@checkfu/integrations/connectors"
import { readOutcome } from "@checkfu/integrations/outcomes"

const json = (status, body, headers = {}) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { "content-type": "application/json", ...headers },
	})

void test("a token endpoint's success leaves the body readable", async () => {
	// https://www.rfc-editor.org/rfc/rfc6749#section-5.1
	const response = json(200, {
		access_token: "2YotnFZFEjr1zCsicMWpAA",
		token_type: "example",
		expires_in: 3600,
		refresh_token: "tGzv3JOkF0XG5Qx2TlKWIA",
	})
	assert.deepEqual(await readOutcome("token", response), { class: "ok" })
	assert.match(await response.text(), /"expires_in":3600/u)
})

void test("every listed dead-grant code ends the grant, at 400 and at 200", async () => {
	for (const { code } of deadGrantErrors) {
		for (const status of [400, 200]) {
			assert.deepEqual(await readOutcome("token", json(status, { error: code })), {
				class: "credential_dead",
				code,
			})
		}
	}
})

void test("a refused client is not a dead grant", async () => {
	// https://www.rfc-editor.org/rfc/rfc6749#section-5.2
	for (const code of ["invalid_client", "unauthorized_client"]) {
		assert.deepEqual(await readOutcome("token", json(401, { error: code })), {
			class: "client_misconfigured",
			code,
		})
	}
	assert.deepEqual(await readOutcome("token", json(400, { error: "invalid_scope" })), {
		class: "scope_missing",
		scopes: [],
	})
	assert.deepEqual(await readOutcome("token", json(400, { error: "invalid_request" })), {
		class: "rejected",
	})
	assert.deepEqual(await readOutcome("token", json(400, { error: "unsupported_grant_type" })), {
		class: "rejected",
	})
})

void test("a token endpoint that is busy or down asks for a retry, never a new sign-in", async () => {
	assert.deepEqual(
		await readOutcome(
			"token",
			json(503, { error: "temporarily_unavailable" }, { "retry-after": "7" }),
		),
		{ class: "unavailable", retryAfterMs: 7000 },
	)
	assert.deepEqual(
		await readOutcome("token", new Response("<html>bad gateway</html>", { status: 502 })),
		{
			class: "unavailable",
			retryAfterMs: null,
		},
	)
	assert.deepEqual(await readOutcome("token", json(429, {})), {
		class: "rate_limited",
		retryAfterMs: null,
	})
	// https://www.rfc-editor.org/rfc/rfc8628#section-3.5
	assert.deepEqual(await readOutcome("token", json(400, { error: "slow_down" })), {
		class: "rate_limited",
		retryAfterMs: null,
	})
})

void test("a token success that is not a JSON object is malformed", async () => {
	for (const response of [
		new Response("access_token=abc", { status: 200 }),
		new Response("[]", { status: 200 }),
		new Response(null, { status: 204 }),
		new Response("x".repeat(70_000), { status: 200 }),
		new Response(
			new ReadableStream({
				pull(controller) {
					controller.enqueue(new Uint8Array(16_384))
				},
			}),
			{ status: 200 },
		),
		new Response(null, { status: 302, headers: { location: "https://elsewhere.example" } }),
	]) {
		assert.deepEqual(await readOutcome("token", response), { class: "malformed" })
	}
})

void test("a bearer resource reports expiry, missing scope and denial apart", async () => {
	// https://www.rfc-editor.org/rfc/rfc6750#section-3
	const expired = new Response(null, {
		status: 401,
		headers: {
			"www-authenticate":
				'Bearer realm="example", error="invalid_token", error_description="The access token expired"',
		},
	})
	assert.deepEqual(await readOutcome("api", expired), { class: "credential_expired" })
	assert.deepEqual(await readOutcome("api", new Response(null, { status: 401 })), {
		class: "credential_expired",
	})

	// https://www.rfc-editor.org/rfc/rfc6750#section-3.1
	const scope = new Response(null, {
		status: 403,
		headers: {
			"www-authenticate": 'Bearer error="insufficient_scope", scope="files:read files:write"',
		},
	})
	assert.deepEqual(await readOutcome("api", scope), {
		class: "scope_missing",
		scopes: ["files:read", "files:write"],
	})
	assert.deepEqual(await readOutcome("api", new Response(null, { status: 403 })), {
		class: "denied",
	})
})

void test("an MCP step-up challenge at 401 names its scopes", async () => {
	// https://modelcontextprotocol.io/specification/2025-06-18/basic/authorization#scope-challenge-handling
	const response = new Response(null, {
		status: 401,
		headers: {
			"www-authenticate":
				'Basic realm="x", Bearer error="insufficient_scope", scope="mcp:tools", resource_metadata="https://mcp.example.com/.well-known/oauth-protected-resource"',
		},
	})
	assert.deepEqual(await readOutcome("mcp", response), {
		class: "scope_missing",
		scopes: ["mcp:tools"],
	})
})

void test("a challenge for another scheme, or a hostile one, is read as plain expiry", async () => {
	for (const header of [
		'Basic realm="x", error="insufficient_scope"',
		'Bearer error="insufficient_scope',
		"Bearer",
		'Bearer scope="a", error=insufficient_scope, scope="b"',
		`Bearer ${'a="b", '.repeat(5000)}`,
	]) {
		const outcome = await readOutcome(
			"api",
			new Response(null, { status: 401, headers: { "www-authenticate": header } }),
		)
		assert.ok(
			outcome.class === "credential_expired" ||
				(outcome.class === "scope_missing" && outcome.scopes.join() === "a"),
			header.slice(0, 60),
		)
	}
})

void test("an unknown MCP session is told apart from a missing address", async () => {
	const missing = () => new Response(null, { status: 404 })
	assert.deepEqual(await readOutcome("mcp", missing(), { session: true }), {
		class: "session_unknown",
	})
	assert.deepEqual(await readOutcome("mcp", missing()), { class: "not_found" })
	assert.deepEqual(await readOutcome("api", missing(), { session: true }), { class: "not_found" })
	assert.deepEqual(await readOutcome("api", new Response(null, { status: 410 })), {
		class: "gone",
	})
})

void test("Retry-After is read as seconds or a date and is bounded", async () => {
	const limited = (value) => new Response(null, { status: 429, headers: { "retry-after": value } })
	const nowMs = Date.parse("2026-12-11T10:00:00Z")
	assert.deepEqual(await readOutcome("api", limited("120")), {
		class: "rate_limited",
		retryAfterMs: 120_000,
	})
	// https://www.rfc-editor.org/rfc/rfc9110#field.retry-after
	assert.deepEqual(await readOutcome("api", limited("Fri, 11 Dec 2026 10:00:30 GMT"), { nowMs }), {
		class: "rate_limited",
		retryAfterMs: 30_000,
	})
	assert.deepEqual(await readOutcome("api", limited("Fri, 11 Dec 2026 09:00:00 GMT"), { nowMs }), {
		class: "rate_limited",
		retryAfterMs: 0,
	})
	assert.deepEqual(await readOutcome("api", limited("Fri, 11 Dec 2026 10:00:30 GMT")), {
		class: "rate_limited",
		retryAfterMs: null,
	})
	for (const value of ["999999999", "-5", "soon", "1e9", ""]) {
		const outcome = await readOutcome("api", limited(value), { nowMs })
		assert.equal(outcome.class, "rate_limited")
		assert.ok(outcome.retryAfterMs === null || outcome.retryAfterMs <= 86_400_000, value)
		assert.ok(outcome.retryAfterMs === null || outcome.retryAfterMs >= 0, value)
	}
})

void test("every status has exactly one class and success keeps its body", async () => {
	const classes = new Set()
	for (let status = 200; status < 600; status += 1) {
		for (const surface of /** @type {const} */ (["api", "mcp", "token"])) {
			const body = [204, 205, 304].includes(status) ? null : "{}"
			const outcome = await readOutcome(surface, new Response(body, { status }))
			assert.equal(typeof outcome.class, "string")
			classes.add(outcome.class)
			if (status >= 500) {
				assert.equal(outcome.class, "unavailable", `${surface} ${status}`)
			}
		}
	}
	assert.ok(!classes.has("credential_dead"))
	const ok = json(200, { value: 1 })
	assert.deepEqual(await readOutcome("api", ok), { class: "ok" })
	assert.deepEqual(await ok.json(), { value: 1 })
	assert.deepEqual(await readOutcome("api", new Response(null, { status: 400 })), {
		class: "rejected",
	})
})
