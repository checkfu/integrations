import assert from "node:assert/strict"
import { test } from "node:test"
import anthropic from "@checkfu/integrations/providers/anthropic"
import mistral from "@checkfu/integrations/providers/mistral"
import { modelsRequest, providers, readModels } from "@checkfu/integrations/providers"
import { validateDefinition } from "@checkfu/integrations/validate"

const key = "example_provider_key"
const json = (/** @type {unknown} */ body, status = 200) =>
	new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } })

void test("every declared model list builds a GET with its documented credential placement", () => {
	const declared = Object.entries(providers).filter(([, provider]) => "models" in provider)
	assert.deepEqual(
		declared.map(([id]) => id),
		[
			"anthropic",
			"deepseek",
			"google-gemini",
			"groq",
			"mistral",
			"openai",
			"openrouter",
			"vercel-ai-gateway",
			"xai",
		],
	)
	for (const [id, provider] of declared) {
		const { models } = /** @type {import("@checkfu/integrations/providers").ProviderDefinition} */ (
			provider
		)
		const request = modelsRequest(id, key)
		assert.equal(request.method, "GET", id)
		assert.equal(request.redirect, "manual", id)
		assert.equal("GET " + request.url, models.request, id)
		assert.equal(new URL(request.url).protocol, "https:", id)
		assert.equal(request.headers.get("accept"), "application/json", id)
		for (const [name, value] of Object.entries(models.headers ?? {})) {
			assert.equal(request.headers.get(name), value, id)
		}
		if (models.send === undefined) {
			assert.equal(JSON.stringify([...request.headers]).includes(key), false, id)
			assert.deepEqual([...modelsRequest(id).headers], [...request.headers], id)
		} else {
			assert.ok("header" in models.send, id)
			assert.equal(
				request.headers.get(models.send.header),
				models.send.value.replaceAll("{key}", key),
				id,
			)
			assert.throws(() => modelsRequest(id), /^Error: Missing credential field: key$/u, id)
			assert.throws(() => modelsRequest(id, ""), /^Error: Missing credential field: key$/u, id)
		}
	}
	assert.equal(modelsRequest("together", key), null)
	assert.equal(modelsRequest("cloudflare-workers-ai", key, { account_id: "sample" }), null)
	assert.throws(() => modelsRequest("absent", key), /Unknown provider: absent/u)
})

void test("a model list accepts a catalog definition and sends the vendor's fixed headers", () => {
	const request = modelsRequest(anthropic, key)
	assert.equal(request.url, "https://api.anthropic.com/v1/models")
	assert.equal(request.headers.get("x-api-key"), key)
	assert.equal(
		request.headers.get("anthropic-version"),
		anthropic.reference.models.headers["anthropic-version"],
	)
})

void test("a model list address expands settings the way an inference route does", () => {
	/** @type {import("@checkfu/integrations/providers").ProviderDefinition} */
	const tenant = {
		name: "Tenant gateway",
		environment: "TENANT_KEY",
		key_prefix: null,
		settings: [{ id: "account_id", label: "Account" }],
		routes: {},
		models: {
			request: "GET https://gateway.example.test/v1/{account_id}/models",
			send: { header: "Authorization", value: "Bearer {token}" },
		},
	}
	assert.equal(
		modelsRequest(tenant, key, { account_id: "team a" }).url,
		"https://gateway.example.test/v1/team%20a/models",
	)
	assert.equal(
		modelsRequest(tenant, key, { account_id: "a" }).headers.get("authorization"),
		"Bearer " + key,
	)
	assert.throws(() => modelsRequest(tenant, key), /Missing setting: account_id/u)
	for (const request of [
		"POST https://gateway.example.test/models",
		"GET http://gateway.example.test/models",
		"GET https://gateway.example.test/models?limit=1",
		"https://gateway.example.test/models",
	]) {
		assert.throws(() => modelsRequest({ ...tenant, models: { request } }, key), Error, request)
	}
})

void test("model lists are read from each vendor's documented response shape", async () => {
	assert.deepEqual(
		await readModels(
			"openai",
			json({ object: "list", data: [{ id: "gpt-sample", object: "model", owned_by: "openai" }] }),
		),
		[{ id: "gpt-sample" }],
	)
	assert.deepEqual(
		await readModels(
			"anthropic",
			json({
				data: [
					{
						id: "claude-sample",
						display_name: "Claude Sample",
						max_input_tokens: 200_000,
						max_tokens: 64_000,
						type: "model",
					},
				],
				has_more: false,
			}),
		),
		[{ id: "claude-sample", name: "Claude Sample", contextWindow: 200_000, maxOutput: 64_000 }],
	)
	assert.deepEqual(
		await readModels(
			"xai",
			json({ models: [{ id: "grok-sample" }], data: [{ id: "from-the-wrong-list" }] }),
		),
		[{ id: "grok-sample" }],
	)
	assert.deepEqual(
		await readModels(
			"openrouter",
			json({
				data: [
					{
						id: "vendor/sample",
						name: "Vendor: Sample",
						context_length: 128_000,
						top_provider: { max_completion_tokens: 16_384 },
					},
					{ id: "vendor/unbounded", name: "Unbounded", top_provider: null },
				],
			}),
		),
		[
			{ id: "vendor/sample", name: "Vendor: Sample", contextWindow: 128_000, maxOutput: 16_384 },
			{ id: "vendor/unbounded", name: "Unbounded" },
		],
	)
})

void test("only keeps the models whose fields equal the declared values", async () => {
	const body = {
		data: [
			{
				id: "chat",
				name: "Chat",
				max_context_length: 32_000,
				capabilities: { completion_chat: true },
			},
			{ id: "embed", capabilities: { completion_chat: false } },
			{ id: "text-true", capabilities: { completion_chat: "true" } },
			{ id: "bare" },
		],
	}
	assert.deepEqual(await readModels("mistral", json(body)), [
		{ id: "chat", name: "Chat", contextWindow: 32_000 },
	])
	assert.deepEqual(await readModels(mistral, json(body)), [
		{ id: "chat", name: "Chat", contextWindow: 32_000 },
	])
	assert.deepEqual(
		await readModels(
			"vercel-ai-gateway",
			json({
				data: [
					{ id: "a/chat", name: "Chat", type: "language", context_window: 1000, max_tokens: 100 },
					{ id: "a/embed", name: "Embed", type: "embedding" },
				],
			}),
		),
		[{ id: "a/chat", name: "Chat", contextWindow: 1000, maxOutput: 100 }],
	)
})

void test("a bare array is the list when no items path is declared", async () => {
	/** @type {import("@checkfu/integrations/providers").ProviderDefinition} */
	const bare = {
		name: "Bare",
		environment: "BARE_KEY",
		key_prefix: null,
		routes: {},
		models: { request: "GET https://models.example.test/list", id: "models/{name}" },
	}
	assert.deepEqual(await readModels(bare, json([{ name: "one" }, { name: "two" }])), [
		{ id: "models/one" },
		{ id: "models/two" },
	])
	await assert.rejects(
		readModels({ ...bare, models: { ...bare.models, items: "data" } }, json([{ name: "one" }])),
		/did not hold a list/u,
	)
	assert.deepEqual(await readModels(bare, json({ data: [{ name: "three" }] })), [
		{ id: "models/three" },
	])
})

void test("hostile and odd items are skipped without a throw", async () => {
	const hostile = JSON.parse(
		`{"data":[
			{"id":"good","name":"Good","context_window":4096,"max_output_tokens":512},
			{"id":"good","name":"Second copy"},
			{"id":7},{"id":null},{"id":""},{"id":["x"]},{"id":{"id":"x"}},
			{"id":"line\\nbreak"},{"id":"${"x".repeat(257)}"},
			null,"text",7,[],
			{"__proto__":{"id":"inherited"}},
			{"id":"numbers","name":7,"context_window":-1,"max_output_tokens":1.5},
			{"id":"more-numbers","name":"","context_window":"4096","max_output_tokens":9007199254740992},
			{"id":"zero","context_window":0,"name":"bell\\u0007"}
		]}`,
	)
	assert.deepEqual(await readModels("deepseek", json(hostile)), [
		{ id: "good", name: "Good", contextWindow: 4096, maxOutput: 512 },
		{ id: "numbers" },
		{ id: "more-numbers" },
		{ id: "zero" },
	])

	/** @type {import("@checkfu/integrations/providers").ProviderDefinition} */
	const reaching = {
		name: "Reaching",
		environment: "REACHING_KEY",
		key_prefix: null,
		routes: {},
		models: {
			request: "GET https://models.example.test/list",
			items: "constructor.prototype",
			id: "{__proto__.id}",
			name: "{constructor.name}",
			only: { "toString.name": "toString" },
		},
	}
	await assert.rejects(readModels(reaching, json({ data: [{ id: "x" }] })), /did not hold a list/u)
	assert.deepEqual(
		await readModels(
			{ ...reaching, models: { id: "{__proto__.id}" } },
			json(JSON.parse(`{"data":[{"__proto__":{"id":"own"}}]}`)),
		),
		[],
	)
	assert.deepEqual(
		await readModels(
			{ ...reaching, models: { id: "{id}", name: "{constructor.name}" } },
			json({ data: [{ id: "x" }] }),
		),
		[{ id: "x" }],
	)
	assert.deepEqual(
		await readModels(
			{ ...reaching, models: { only: { "toString.name": "toString" } } },
			json({ data: [{ id: "x" }] }),
		),
		[],
	)
})

void test("a model list is capped at 5,000 distinct models", async () => {
	const data = Array.from({ length: 10_000 }, (_, index) => ({ id: "model-" + index }))
	const models = await readModels("openai", json({ data: [{ id: "model-0" }, ...data] }))
	assert.equal(models.length, 5000)
	assert.equal(models[0].id, "model-0")
	assert.equal(models[4999].id, "model-4999")
})

void test("a refused, unreadable or oversized model list is an error without the body", async () => {
	for (const status of [401, 403, 404, 429, 500]) {
		await assert.rejects(
			readModels("openai", json({ error: { message: "secret detail " + key } }, status)),
			(error) =>
				error instanceof Error &&
				error.message.includes(String(status)) &&
				!error.message.includes("secret detail"),
		)
	}
	await assert.rejects(
		readModels(
			"openai",
			new Response(null, { status: 302, headers: { location: "https://elsewhere.example.test" } }),
		),
		/302/u,
	)
	await assert.rejects(readModels("openai", new Response("not json")), /did not hold a list/u)
	await assert.rejects(readModels("openai", json({ data: "text" })), /did not hold a list/u)
	await assert.rejects(readModels("openai", new Response(null, { status: 204 })), /204|list/u)
	const padding = "x".repeat(8 * 1024 * 1024)
	await assert.rejects(
		readModels("openai", json({ data: [{ id: "gpt-sample", padding }] })),
		/did not hold a list/u,
	)
	assert.deepEqual(
		await readModels(
			"openai",
			json({ data: [{ id: "gpt-sample", padding: padding.slice(0, 1024 * 1024) }] }),
		),
		[{ id: "gpt-sample" }],
	)
})

void test("the models block is checked key by key", () => {
	/** @type {(models: unknown, format?: string) => import("@checkfu/integrations/validate").DefinitionValidation} */
	const check = (models, format = "openai-completions") =>
		validateDefinition(
			{
				format: 1,
				id: "private-models",
				name: "Private models",
				reference: {
					domain: "models.example.test",
					kind: "direct",
					speaks: [
						{
							format,
							base_url: "https://models.example.test/v1",
							send: { header: "Authorization", value: "Bearer {key}" },
						},
					],
					...(models === undefined ? {} : { models }),
					credentials: {},
					sources: {},
				},
			},
			{ issues: true },
		)
	const request = "GET https://models.example.test/v1/models"
	assert.deepEqual(check(undefined).ok, true)
	assert.deepEqual(
		check({
			request,
			send: { header: "x-api-key", value: "{key}" },
			headers: { "x-version": "1" },
			items: "result.models",
			id: "models/{name}",
			name: "{display.name}",
			context_window: "{limits.input}",
			max_output: "{limits.output}",
			only: { type: "chat", "flags.public": true, tier: 1, retired: null },
		}).ok,
		true,
	)
	for (const format of ["openai-chat", "", 7]) {
		assert.deepEqual(check(undefined, /** @type {string} */ (format)), {
			ok: false,
			issues: [
				{
					path: "reference.speaks.0.format",
					message:
						"expected anthropic-messages, gemini-generate-content, openai-responses, or openai-completions",
				},
			],
		})
	}
	/** @type {ReadonlyArray<readonly [unknown, string]>} */
	const refused = [
		[{ request, pages: "cursor" }, "reference.models.pages"],
		[{ request: "POST https://models.example.test/v1/models" }, "reference.models.request"],
		[{ request: "GET http://models.example.test/v1/models" }, "reference.models.request"],
		[{ request: "https://models.example.test/v1/models" }, "reference.models.request"],
		[{ request: 7 }, "reference.models.request"],
		[{ request, send: { path: "/{key}" } }, "reference.models.send"],
		[{ request, send: { header: "x-api-key" } }, "reference.models.send.value"],
		[{ request, send: "bearer" }, "reference.models.send"],
		[{ request, headers: { "x-version": 1 } }, "reference.models.headers.x-version"],
		[{ request, headers: ["x-version"] }, "reference.models.headers"],
		[{ request, items: "data..models" }, "reference.models.items"],
		[{ request, items: "__proto__.models" }, "reference.models.items"],
		[{ request, id: "id" }, "reference.models.id"],
		[{ request, id: "{vendor}/{id}" }, "reference.models.id"],
		[{ request, id: "{constructor.name}" }, "reference.models.id"],
		[{ request, name: "{}" }, "reference.models.name"],
		[{ request, context_window: "about {limit}" }, "reference.models.context_window"],
		[{ request, max_output: 4096 }, "reference.models.max_output"],
		[{ request, only: { type: ["chat"] } }, "reference.models.only.type"],
		[{ request, only: { type: { is: "chat" } } }, "reference.models.only.type"],
		[{ request, only: { "prototype.type": "chat" } }, "reference.models.only"],
		[{ request, only: "chat" }, "reference.models.only"],
	]
	for (const [models, path] of refused) {
		const result = check(models)
		assert.equal(result.ok === false && result.issues[0].path, path)
	}
})
