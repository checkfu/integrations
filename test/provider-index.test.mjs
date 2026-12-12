import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { indexedProviders } from "@checkfu/integrations/index"
import {
	fromProviderEntry,
	indexedProvider,
	modelsRequest,
	providerEntryModels,
	providerRequest,
	providers,
	readModels,
} from "@checkfu/integrations/providers"
import { curated, importFeed } from "../scripts/import-provider-index.mjs"
import {
	answersAsApi,
	imitatesCurated,
	probeAddress,
	providerObservation,
	readRows,
	verifiedProviderIndex,
} from "../scripts/provider-index-records.mjs"

const feed = JSON.parse(
	readFileSync(new URL("./fixtures/registry/providers.json", import.meta.url), "utf8"),
)
const entry = {
	id: "alpha",
	name: "Alpha",
	env: ["ALPHA_API_KEY"],
	npm: "@ai-sdk/openai-compatible",
	api: "https://api.alpha-models.com/v1",
	doc: "https://alpha-models.com/docs",
}
const key = "sample-key"

void test("a registry provider becomes an indexed definition the request builders accept", async () => {
	const alpha = fromProviderEntry(feed.alpha)
	assert.deepEqual(alpha, {
		id: "alpha",
		name: "Alpha",
		tier: "indexed",
		domain: "api.alpha-models.com",
		routes: {
			"openai-completions": {
				base_url: "https://api.alpha-models.com/v1",
				send: { header: "Authorization", value: "Bearer {key}" },
			},
		},
		environment: "ALPHA_API_KEY",
		key_prefix: null,
		models: {
			request: "GET https://api.alpha-models.com/v1/models",
			send: { header: "Authorization", value: "Bearer {key}" },
			items: "data",
			id: "{id}",
		},
		documentation: "https://alpha-models.com/docs",
	})
	const request = providerRequest(alpha, "openai-completions", key)
	assert.equal(request.baseURL, "https://api.alpha-models.com/v1")
	assert.deepEqual([...request.headers], [["authorization", `Bearer ${key}`]])
	assert.throws(() => providerRequest(alpha, "anthropic-messages", key))
	const list = modelsRequest(alpha, key)
	assert.equal(list.url, "https://api.alpha-models.com/v1/models")
	assert.equal(list.headers.get("authorization"), `Bearer ${key}`)
	assert.deepEqual(await readModels(alpha, Response.json({ data: [{ id: "alpha-large" }] })), [
		{ id: "alpha-large" },
	])

	const beta = fromProviderEntry(feed.beta)
	assert.equal(beta.routes["anthropic-messages"].base_url, "https://api.beta-models.com/anthropic")
	assert.equal(beta.environment, "BETA_TOKEN")
	assert.equal(beta.documentation, undefined)
	assert.equal(beta.models, undefined)
	assert.equal(modelsRequest(beta, key), null)
	const anthropic = providerRequest(beta, "anthropic-messages", key)
	assert.equal(anthropic.baseURL, "https://api.beta-models.com/anthropic")
	assert.deepEqual([...anthropic.headers], [["x-api-key", key]])

	const gamma = fromProviderEntry(feed.gamma)
	assert.deepEqual(Object.keys(gamma.routes), ["openai-responses"])
	assert.equal(modelsRequest(gamma, key).url, "https://api.gamma-models.com/v1/models")

	const root = fromProviderEntry({ ...entry, api: "https://api.alpha-models.com" })
	assert.equal(
		providerRequest(root, "openai-completions", key).baseURL,
		"https://api.alpha-models.com",
	)
	assert.equal(modelsRequest(root, key).url, "https://api.alpha-models.com/models")
})

void test("the key variable is the first listed name that looks like one, or derived from the id", () => {
	const environment = (env, id = "alpha-two") =>
		fromProviderEntry({ ...entry, id, env }).environment
	assert.equal(environment(["lower", 7, "SECOND_KEY", "THIRD_KEY"]), "SECOND_KEY")
	assert.equal(environment([]), "ALPHA_TWO_API_KEY")
	assert.equal(environment(undefined), "ALPHA_TWO_API_KEY")
	assert.equal(environment("ALPHA_KEY"), "ALPHA_TWO_API_KEY")
	assert.equal(environment(["A".repeat(129)]), "ALPHA_TWO_API_KEY")
})

void test("registry provider entries with an unsafe, templated or unknown shape are refused", () => {
	for (const api of [
		undefined,
		null,
		7,
		"",
		"http://api.alpha-models.com/v1",
		"http://127.0.0.1:1234/v1",
		"https://127.0.0.1/v1",
		"https://169.254.169.254/v1",
		"https://[::1]/v1",
		"https://0x7f000001/v1",
		"https://localhost/v1",
		"https://models.internal/v1",
		"https://user:token@api.alpha-models.com/v1",
		"https://api.alpha-models.com:8443/v1",
		"https://api.alpha-models.com/v1?key=fixture",
		"https://api.alpha-models.com/v1#anchor",
		"https://${ALPHA_HOST}/v1",
		"${ALPHA_BASE_URL}/v1",
		"https://api.alpha-models.com/accounts/${ALPHA_ACCOUNT}/v1",
		"https://{tenant}.alpha-models.com/v1",
		"https://api.alpha-models.com/{tenant}/v1",
		"https://api.alpha-models.com/v1/../admin",
		"https://api.alpha-models.com/%2e%2e/v1",
		"https://api.alpha-models.com//v1",
		"https://api.alpha-models.com/v1;param",
		"https://api.alpha-models.com/v 1",
		"https://api.alpha-models.com./v1",
		String.raw`https://api.alpha-models.com\v1`,
		"https://api.alpha-models.com/v1\n",
	]) {
		assert.equal(fromProviderEntry({ ...entry, api }), null, String(api))
	}
	for (const id of [
		undefined,
		7,
		"",
		"Alpha",
		"9alpha",
		"alpha.ai",
		"alpha_one",
		"a".repeat(65),
		"__proto__",
	]) {
		assert.equal(fromProviderEntry({ ...entry, id }), null, String(id))
	}
	for (const name of [undefined, 7, "", "   ", "A".repeat(129), "Al\u0000pha", "Al\npha"]) {
		assert.equal(fromProviderEntry({ ...entry, name }), null, String(name))
	}
	for (const npm of [
		undefined,
		7,
		"",
		"vendor-ai-sdk-provider",
		"@ai-sdk/google",
		"@ai-sdk/openai-compatible ",
		"constructor",
		"__proto__",
		"toString",
	]) {
		assert.equal(fromProviderEntry({ ...entry, npm }), null, String(npm))
	}
	// A vendor package with no address names the vendor's own service, which needs its own code.
	for (const npm of ["@ai-sdk/anthropic", "@ai-sdk/openai", "@ai-sdk/openai-compatible"]) {
		const { api: _api, ...hosted } = entry
		assert.equal(fromProviderEntry({ ...hosted, npm }), null, npm)
	}
	// An Anthropic-format address in the registry ends with the version segment.
	assert.equal(
		fromProviderEntry({
			...entry,
			npm: "@ai-sdk/anthropic",
			api: "https://api.alpha-models.com/anthropic",
		}),
		null,
	)
	for (const input of [undefined, null, 7, "alpha", [], [entry], () => entry]) {
		assert.equal(fromProviderEntry(input), null)
	}
	assert.equal(fromProviderEntry(Object.create(entry)), null)
	assert.equal(fromProviderEntry(JSON.parse('{"__proto__":{"id":"alpha"}}')), null)
	assert.equal(fromProviderEntry({ ...entry, name: "  Alpha  " }).name, "Alpha")
	for (const doc of [
		7,
		"http://alpha-models.com/docs",
		"https://alpha-models.com/#/docs",
		"https://127.0.0.1/docs",
		"https://alpha-models.com/" + "d".repeat(300),
		"javascript:alert(1)",
	]) {
		const provider = fromProviderEntry({ ...entry, doc })
		assert.equal(provider.id, "alpha")
		assert.equal("documentation" in provider, false, String(doc))
	}
	assert.equal(
		fromProviderEntry({ ...entry, doc: "https://alpha-models.com/docs?tab=keys" }).documentation,
		"https://alpha-models.com/docs?tab=keys",
	)
	assert.equal(Object.hasOwn(Object.prototype, "id"), false)
})

void test("registry model metadata is read defensively", () => {
	assert.deepEqual(providerEntryModels(feed.alpha), [
		{
			id: "alpha-large",
			name: "Alpha Large",
			contextWindow: 200_000,
			maxOutput: 8192,
			toolCall: true,
			reasoning: false,
			input: ["text", "image"],
			inputCost: 0.15,
			outputCost: 0.6,
			deprecated: true,
		},
	])
	for (const input of [
		undefined,
		null,
		7,
		"x",
		[],
		{},
		{ models: null },
		{ models: [] },
		{ models: "x" },
	]) {
		assert.deepEqual(providerEntryModels(input), [])
	}
	assert.deepEqual(providerEntryModels(Object.create({ models: feed.alpha.models })), [])
	const hostile = JSON.parse(`{"models":{
		"__proto__":{"id":"proto-model","limit":{"context":-1,"output":1.5},"cost":{"input":-1,"output":null}},
		"constructor":{"id":"constructor","tool_call":"yes","reasoning":1,"name":"  ","status":"beta"},
		"a":{"id":""},
		"b":{"id":"${"m".repeat(257)}"},
		"c":{"id":"line\\nbreak"},
		"d":"text",
		"e":null,
		"f":{"name":"No id"},
		"g":{"id":7},
		"h":{"id":"limits","limit":{"context":9007199254740993,"output":0},"cost":{"input":1e400,"output":0},"modalities":{"input":"text"}},
		"i":{"id":"limits","name":"Second"},
		"j":{"id":"inputs","modalities":{"input":["pdf","pdf","video","audio",{"x":1},"__proto__"]},"limit":[],"cost":"free"}
	}}`)
	assert.deepEqual(providerEntryModels(hostile), [
		{ id: "proto-model" },
		{ id: "constructor" },
		{ id: "limits", outputCost: 0 },
		{ id: "inputs", input: ["audio", "video", "pdf"] },
	])
	assert.equal(Object.hasOwn(Object.prototype, "id"), false)
	const inherited = { id: "inherited", limit: Object.create({ context: 5 }) }
	assert.deepEqual(providerEntryModels({ models: { inherited } }), [{ id: "inherited" }])
	const many = Object.fromEntries(
		Array.from({ length: 2100 }, (_, index) => [`m${index}`, { id: `m${index}` }]),
	)
	assert.equal(providerEntryModels({ models: many }).length, 2000)
})

void test("the importer drops curated imitations, de-duplicates addresses and keeps first-seen dates", async () => {
	const curatedProviders = await curated()
	assert.ok(curatedProviders.ids.has("deepseek"))
	assert.ok(curatedProviders.hosts.includes("api.openai.com"))
	assert.ok(curatedProviders.hosts.includes("openai.com"))
	assert.ok(curatedProviders.hosts.every((host) => !/[{}/]/u.test(host)))
	const previous = [
		{
			id: "alpha",
			base_url: "https://api.alpha-models.com/v1",
			format: "openai-completions",
			found: "2026-11-01",
			checked: "2026-11-30",
			status: "stale",
			failedWeeks: 2,
			lastFailureWeek: 2970,
		},
		{
			id: "gamma",
			base_url: "https://old.gamma-models.com/v1",
			format: "openai-responses",
			found: "2026-11-02",
			checked: "2026-11-30",
			status: "active",
			failedWeeks: 0,
		},
	]
	const { rows, counts } = importFeed(feed, previous, curatedProviders, "2026-12-11")
	assert.deepEqual(counts, { feed: 10, accepted: 6, curated: 2, duplicates: 1, written: 3 })
	assert.deepEqual(rows, [
		{
			id: "alpha",
			name: "Alpha",
			domain: "api.alpha-models.com",
			base_url: "https://api.alpha-models.com/v1",
			format: "openai-completions",
			header: "Authorization",
			source: "models.dev",
			source_id: "alpha",
			found: "2026-11-01",
			documentation: "https://alpha-models.com/docs",
			checked: "2026-11-30",
			status: "stale",
			failedWeeks: 2,
			lastFailureWeek: 2970,
		},
		{
			id: "beta",
			name: "Beta",
			domain: "api.beta-models.com",
			base_url: "https://api.beta-models.com/anthropic",
			format: "anthropic-messages",
			header: "x-api-key",
			environment: "BETA_TOKEN",
			source: "models.dev",
			source_id: "beta",
			found: "2026-12-11",
		},
		{
			id: "gamma",
			name: "Gamma",
			domain: "api.gamma-models.com",
			base_url: "https://api.gamma-models.com/v1",
			format: "openai-responses",
			header: "Authorization",
			source: "models.dev",
			source_id: "gamma",
			found: "2026-11-02",
			documentation: "https://gamma-models.com/docs",
		},
	])
	assert.deepEqual(importFeed(null, [], curatedProviders).rows, [])
	assert.deepEqual(importFeed([feed.alpha], [], curatedProviders).rows, [])
	for (const [domain, expected] of [
		["api.openai.com", true],
		["eu.api.openai.com", true],
		["openai.com", true],
		["notopenai.com", false],
		["openai.com.alpha-models.com", false],
	]) {
		assert.equal(
			imitatesCurated({ id: "alpha", domain }, curatedProviders),
			expected,
			String(domain),
		)
	}
	assert.equal(
		imitatesCurated({ id: "openai", domain: "alpha-models.com" }, curatedProviders),
		true,
	)
})

void test("a provider probe asks the model list and counts four unsuccessful weeks", () => {
	assert.equal(
		probeAddress({ base_url: "https://api.alpha-models.com/v1", format: "openai-completions" }),
		"https://api.alpha-models.com/v1/models",
	)
	assert.equal(
		probeAddress({
			base_url: "https://api.beta-models.com/anthropic",
			format: "anthropic-messages",
		}),
		"https://api.beta-models.com/anthropic/v1/models",
	)
	assert.deepEqual(
		[200, 401, 403, 204, 301, 400, 404, 405, 429, 500, "unreachable"].filter(answersAsApi),
		[200, 401, 403],
	)
	const candidate = { id: "alpha", found: "2026-11-01" }
	assert.equal(providerObservation(candidate, false, "2026-11-02"), null)
	let row = providerObservation(candidate, true, "2026-11-02")
	assert.deepEqual(row, { ...candidate, checked: "2026-11-02", status: "active", failedWeeks: 0 })
	const statuses = []
	for (const date of [
		"2026-11-09",
		"2026-11-10",
		"2026-11-16",
		"2026-11-23",
		"2026-11-30",
		"2026-12-07",
	]) {
		row = providerObservation(row, false, date)
		statuses.push([row.status, row.failedWeeks])
	}
	assert.deepEqual(statuses, [
		["stale", 1],
		["stale", 1],
		["stale", 2],
		["stale", 3],
		["gone", 4],
		["gone", 4],
	])
	row = providerObservation(row, true, "2026-12-14")
	assert.deepEqual(row, { ...candidate, checked: "2026-12-14", status: "active", failedWeeks: 0 })
})

void test("every committed indexed provider is runnable and imitates no curated provider", async () => {
	const curatedProviders = await curated()
	const text = readFileSync(new URL("../catalog/index/providers.jsonl", import.meta.url), "utf8")
	const rows = readRows(text)
	const verified = verifiedProviderIndex(text, curatedProviders)
	assert.deepEqual(indexedProviders, verified)
	assert.equal(rows.length, indexedProviders.length)
	assert.deepEqual(
		rows.map(({ id }) => id),
		rows.map(({ id }) => id).sort(),
	)
	assert.equal(new Set(rows.map(({ id }) => id)).size, rows.length)
	assert.equal(new Set(rows.map(({ base_url }) => base_url.toLowerCase())).size, rows.length)
	const names = new Set(Object.values(providers).map(({ name }) => name.toLowerCase()))
	for (const record of indexedProviders) {
		assert.equal(Object.hasOwn(providers, record.id), false, record.id)
		assert.equal(imitatesCurated(record, curatedProviders), false, record.id)
		assert.equal(names.has(record.name.toLowerCase()), false, record.id)
		assert.equal(record.tier, "indexed")
		assert.equal("models" in record, false)
		assert.ok((record.documentation ?? "").length <= 300)
		const provider = indexedProvider(record)
		assert.equal(provider.id, record.id)
		assert.equal(provider.domain, record.domain)
		assert.equal(provider.key_prefix, null)
		const request = providerRequest(provider, record.format, key)
		const address = new URL(request.baseURL)
		assert.equal(address.protocol, "https:")
		assert.equal(address.hostname, record.domain)
		assert.equal(request.baseURL, record.base_url)
		assert.equal(
			request.headers.get(record.header),
			record.format === "anthropic-messages" ? key : `Bearer ${key}`,
		)
		assert.equal([...request.headers].length, 1)
		const list = modelsRequest(provider, key)
		if (record.format === "anthropic-messages") {
			assert.equal(list, null)
		} else {
			assert.equal(new URL(list.url).hostname, record.domain)
			assert.equal(list.url, `${record.base_url}/models`)
		}
	}
	assert.throws(() => indexedProvider({ ...indexedProviders[0], domain: "api.openai.com" }))
	assert.throws(() => indexedProvider({ ...indexedProviders[0], base_url: "http://127.0.0.1/v1" }))
	const forged = /** @type {any} */ ({ ...indexedProviders[0], header: "cookie" })
	assert.throws(() => indexedProvider(forged))
	assert.throws(() =>
		verifiedProviderIndex(
			JSON.stringify({ ...rows[0], id: "openai", source_id: "openai" }),
			curatedProviders,
		),
	)
	assert.throws(() =>
		verifiedProviderIndex(
			`${JSON.stringify(rows[1])}\n${JSON.stringify(rows[0])}`,
			curatedProviders,
		),
	)
	const { checked: _checked, ...unprobed } = rows[0]
	assert.throws(() => verifiedProviderIndex(JSON.stringify(unprobed), curatedProviders))
})
