import assert from "node:assert/strict"
import { test } from "node:test"
import { catalog } from "@checkfu/integrations/catalog"
import deepseek from "@checkfu/integrations/providers/deepseek"
import { providerRequest, providers } from "@checkfu/integrations/providers"

void test("every provider and inference format builds its documented address and authentication", () => {
	const listed = catalog.filter((entry) =>
		entry.capabilities.some((item) => item.surface === "inference"),
	)
	assert.deepEqual(Object.keys(providers).sort(), listed.map((entry) => entry.id).sort())
	for (const [id, provider] of Object.entries(providers)) {
		assert.match(provider.environment, /^[A-Z][A-Z0-9_]+$/u)
		assert.ok(provider.key_prefix === null || typeof provider.key_prefix === "string")
		for (const [name, route] of Object.entries(provider.routes)) {
			const format = /** @type {import("@checkfu/integrations/providers").ProviderFormat} */ (name)
			const key = "example_provider_key"
			const settings = { account_id: "sample", gateway_id: "sample" }
			const { baseURL, headers } = providerRequest(id, format, key, settings)
			assert.equal(new URL(baseURL).protocol, "https:", id)
			assert.equal(
				headers.get(route.send.header),
				route.send.value.replaceAll(/\{key\}|\{token\}/gu, key),
			)
		}
	}
})

void test("DeepSeek uses different header placement for its two inference formats", () => {
	const key = "example_provider_key"
	const native = providerRequest("deepseek", "openai-completions", key)
	assert.equal(native.baseURL, "https://api.deepseek.com")
	assert.deepEqual([...native.headers], [["authorization", `Bearer ${key}`]])
	const messages = providerRequest(deepseek, "anthropic-messages", key)
	assert.equal(messages.baseURL, "https://api.deepseek.com/anthropic")
	assert.deepEqual([...messages.headers], [["x-api-key", key]])
})

void test("provider requests refuse an unavailable format or missing tenant settings", () => {
	const key = "example_provider_key"
	assert.throws(
		() => providerRequest("anthropic", "gemini-generate-content", key),
		/gemini-generate-content/u,
	)
	assert.throws(
		() => providerRequest("cloudflare-workers-ai", "openai-completions", key),
		/account_id/u,
	)
	assert.throws(() => providerRequest("openai", "openai-completions", ""), /key/u)
})
