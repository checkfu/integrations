import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { test } from "node:test"
import { parse } from "yaml"
import * as api from "@checkfu/integrations/api"
import * as mcp from "@checkfu/integrations/connectors"
import { catalog } from "@checkfu/integrations/catalog"
import { defineService } from "@checkfu/integrations/validate"
import { api as apiPlans } from "../dist/generated/api.js"

/** @typedef {import("@checkfu/integrations/validate").ServiceDefinition} ServiceDefinition */

const files = new URL("../catalog/services/", import.meta.url)
const services = readdirSync(files)
	.filter((name) => name.endsWith(".yaml"))
	.map((name) => parse(readFileSync(new URL(name, files), "utf8")))

function settingsFor(definition) {
	return Object.fromEntries([
		["host_url", "https://fixture.example.com"],
		["host_version", "test"],
		...(definition.reference.settings ?? []).map((field) => [
			field.id,
			field.default ??
				field.choices?.[0]?.value ??
				(field.pattern === undefined ? undefined : field.placeholder) ??
				(field.host?.suffixes?.[0] === undefined
					? undefined
					: "fixture." + field.host.suffixes[0]) ??
				(field.id === "host" || field.id === "tenant_domain"
					? "fixture.example.com"
					: field.id === "region"
						? "us"
						: field.id === "phone_number_id"
							? "12345"
							: "fixture"),
		]),
	])
}

void test("every API base builds a credentials-free request to the declared origin", () => {
	const bases = services.filter(
		(definition) => definition.reference.surfaces.api?.base_url !== undefined,
	)
	assert.ok(bases.length >= 95)
	for (const definition of bases) {
		const request = api.apiRequest(
			definition.id,
			{ method: "GET", path: "/example", query: { limit: 3 } },
			settingsFor(definition),
		)
		const url = new URL(request.url)
		assert.equal(url.protocol, "https:", definition.id)
		assert.ok(url.pathname.endsWith("/example"), definition.id)
		assert.equal(url.searchParams.get("limit"), "3", definition.id)
		assert.equal(request.headers.has("authorization"), false, definition.id)
		assert.equal(request.redirect, "manual", definition.id)
	}
})

void test("protected API bases declare a credential check or record what blocks it", () => {
	const unaccounted = services.filter(({ reference }) => {
		const surface = reference.surfaces.api
		return (
			surface?.base_url !== undefined &&
			(surface.accepts?.length ?? 0) > 0 &&
			surface.check === undefined &&
			!(reference.gaps ?? []).some(
				(gap) =>
					gap.surface === "api" && gap.needs === "api.credential_check" && gap.detail.trim() !== "",
			)
		)
	})
	assert.deepEqual(
		unaccounted.map(({ id }) => id).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)),
		[],
	)
})

void test("all declared checks resolve their path and select the vendor's API credential", () => {
	const withCheck = services.filter(
		(definition) => definition.reference.surfaces.api?.check !== undefined,
	)
	assert.ok(withCheck.length >= 94)
	for (const definition of withCheck) {
		const surface = definition.reference.surfaces.api
		const accepted = surface.accepts?.[0]
		assert.ok(accepted, definition.id)
		const bodyField = api.bodyCredentialCheckField(definition.id, accepted.credential)
		const request = api.checkRequest(
			definition.id,
			accepted.credential,
			settingsFor(definition),
			bodyField === null ? undefined : "fixture-token",
		)
		assert.equal(request.method, surface.check.request.split(" ")[0], definition.id)
		assert.ok(!decodeURI(request.url).includes("{"), definition.id)
		assert.deepEqual(
			api.credentialSend(definition.id, accepted.credential),
			accepted.send,
			definition.id,
		)
	}
})

void test("readCheck uses the vendor's expectations and keeps unsigned API credential values out", async () => {
	assert.deepEqual(
		await api.readCheck(
			"slack",
			Response.json({ ok: false, error: "invalid_auth", user: "a", team: "b" }),
		),
		{
			ok: false,
			account: null,
		},
	)
	assert.deepEqual(
		await api.readCheck("slack", Response.json({ ok: true, user: "A", team: "Team" })),
		{
			ok: true,
			account: "A in Team",
		},
	)
	assert.deepEqual(await api.readCheck("attio", Response.json({ active: false })), {
		ok: false,
		account: null,
	})
	assert.deepEqual(await api.readCheck("github", Response.json({ login: "fixture" })), {
		ok: true,
		account: "fixture",
	})
})

void test("Linq checks and reads a bounded chat page through its partner API", async () => {
	const check = api.checkRequest("linq", "api_key")
	assert.equal(check.url, "https://api.linqapp.com/api/partner/v3/chats?limit=1")
	assert.equal(check.headers.has("authorization"), false)
	assert.deepEqual(await api.readCheck("linq", Response.json({ chats: [], next_cursor: null })), {
		ok: true,
		account: null,
	})
	assert.deepEqual(
		await api.readCheck("linq", Response.json({ error: "invalid_token" }, { status: 401 })),
		{
			ok: false,
			account: null,
		},
	)
	assert.equal(
		api.actionRequest("linq", "list_recent_chats", {}).url,
		"https://api.linqapp.com/api/partner/v3/chats?limit=20",
	)
})

void test("regional catalog checks keep API and MCP credentials on their documented hosts", async () => {
	assert.equal(mcp.mcpUrl("fullstory", { region: "us" }), "https://api.fullstory.com/mcp/fullstory")
	assert.equal(
		mcp.mcpUrl("fullstory", { region: "eu" }),
		"https://api.eu1.fullstory.com/mcp/fullstory",
	)
	assert.equal(
		mcp.credentialHeaders("fullstory", "api_key", { token: "fixture" }).get("Authorization"),
		"Bearer fixture",
	)
	const fullstory = api.checkRequest("fullstory", "api_key", { region: "eu" })
	assert.equal(fullstory.url, "https://api.fullstory.com/me")
	assert.deepEqual(await api.readCheck("fullstory", Response.json({ role: "USER" })), {
		ok: true,
		account: null,
	})
	assert.throws(() => mcp.mcpUrl("fullstory", { region: "arbitrary.example" }), /region/u)

	const fillout = api.checkRequest("fillout", "api_key", { region: "eu", form_id: "fixture-form" })
	assert.equal(fillout.url, "https://eu-api.fillout.com/v1/api/forms/fixture-form")
	assert.equal(fillout.redirect, "manual")
	assert.deepEqual(
		await api.readCheck(
			"fillout",
			Response.json({ id: "fixture-form", name: "Fixture", questions: [] }),
		),
		{ ok: true, account: null },
	)
	assert.throws(
		() => api.checkRequest("fillout", "api_key", { region: "eu", form_id: "../fixture" }),
		/form_id/u,
	)

	const gocardless = api.checkRequest("gocardless", "token", {
		environment: "sandbox",
		event_id: "EV123",
	})
	assert.equal(gocardless.url, "https://api-sandbox.gocardless.com/events/EV123")
	assert.equal(gocardless.headers.get("GoCardless-Version"), "2015-07-06")
	assert.equal(gocardless.headers.has("Authorization"), false)
	assert.deepEqual(await api.readCheck("gocardless", Response.json({ events: { id: "EV123" } })), {
		ok: true,
		account: null,
	})
	assert.deepEqual(await api.readCheck("gocardless", Response.json({ id: "EV123" })), {
		ok: false,
		account: null,
	})
})

void test("API requests refuse ambiguous paths and preserve the base path", () => {
	for (const path of [
		"https://other.test/example",
		"//other.test/example",
		"/../outside",
		"/a/%2E%2E/b",
		"/a/%2f%2fother.test",
		String.raw`/a\b`,
		"/example?token=abc",
		"/example#target",
	]) {
		assert.throws(() => api.apiRequest("stripe", { method: "GET", path }), /path/u)
	}
})

void test("Stripe encodes its documented form bodies and Telegram exposes its path credential placement", async () => {
	const request = api.apiRequest("stripe", {
		method: "POST",
		path: "/v1/customers",
		body: { name: "Amelia & Co", metadata: { source: "test" } },
	})
	assert.match(request.headers.get("content-type"), /application\/x-www-form-urlencoded/u)
	assert.deepEqual(Object.fromEntries(new URLSearchParams(await request.text())), {
		name: "Amelia & Co",
		"metadata[source]": "test",
	})
	const telegram = services.find((entry) => entry.id === "telegram")
	assert.ok(telegram)
	for (const credential of telegram.reference.surfaces.api.accepts) {
		assert.deepEqual(api.credentialSend(telegram.id, credential.credential), credential.send)
	}
})

void test("the catalog describes Stripe key entry and produces bounded read tools", () => {
	const setup = api.apiSetup("stripe")
	assert.ok(setup.credentials.some(({ id, label }) => id === "api_key" && label.length > 0))
	assert.deepEqual(setup.settings, [])
	assert.equal(
		setup.documentUrl,
		"https://raw.githubusercontent.com/stripe/openapi/master/openapi/spec3.json",
	)
	const tools = api.actionDocument("stripe")
	assert.deepEqual(tools.servers, [{ url: "https://api.stripe.com/" }])
	assert.equal(tools.paths["/v1/customers"].get.operationId, "list_customers")
	assert.deepEqual(tools.paths["/v1/customers/{customer}"].get.parameters, [
		{ name: "customer", in: "path", required: true, schema: { type: "string" } },
	])
	assert.ok(
		Object.values(tools.paths).every(
			(path) => Object.keys(path).length === 1 && Object.hasOwn(path, "get"),
		),
	)
	assert.equal(api.actionDocument("unknown-catalog-source"), null)
})

void test("all written actions expose schemas and build valid requests", () => {
	let count = 0
	const samples = {
		string: "fixture",
		integer: 1,
		number: 1,
		boolean: true,
		array: ["fixture"],
		object: { label: "fixture" },
	}
	for (const definition of services) {
		const items = definition.reference.surfaces.api?.actions ?? []
		if (items.length === 0) {
			continue
		}
		const tools = api.actions(definition.id)
		assert.equal(tools.length, items.length, definition.id)
		for (const item of items) {
			const { name, request } = item
			const tool = tools.find((tool) => tool.name === name)
			assert.ok(tool)
			const schema = /** @type {{ properties: Record<string, any>, required: string[] }} */ (
				tool.inputSchema
			)
			const input = Object.fromEntries(
				Object.entries(schema.properties).map(([key, field]) => [
					key,
					field.enum?.[0] ?? samples[field.type],
				]),
			)
			const prepared = api.actionRequest(definition.id, name, input, settingsFor(definition))
			assert.equal(prepared.method, request.split(" ")[0], definition.id + "/" + name)
			assert.equal(tool.description, item.summary)
			assert.ok(
				Object.entries(item.input ?? {})
					.filter(([, field]) => field.required)
					.every(([key]) => schema.required.includes(key)),
			)
			assert.ok(!decodeURI(prepared.url).includes("{"), definition.id + "/" + name)
			count++
		}
	}
	assert.ok(count >= 86)
})

void test("all linked OpenAPI sources provide an import address and API behavior", () => {
	const definitions = services.filter(
		(definition) => definition.reference.surfaces.api?.type === "openapi",
	)
	assert.ok(definitions.length >= 55)
	for (const definition of definitions) {
		const surface = definition.reference.surfaces.api
		const importFacts = api.openApi(definition.id, settingsFor(definition))
		assert.ok(importFacts, definition.id)
		assert.equal(importFacts.documentUrl, new URL(surface.description).href, definition.id)
		assert.equal(importFacts.encoding, surface.body ?? "json", definition.id)
	}
})

void test("an HTML response does not confirm a credential even with status 200", async () => {
	assert.deepEqual(await api.readCheck("github", new Response("<h1>Sign in</h1>")), {
		ok: false,
		account: null,
	})
})

void test("credential checks require a declared account identifier in the vendor response", async () => {
	assert.deepEqual(await api.readCheck("stripe", Response.json({ object: "account" })), {
		ok: false,
		account: null,
	})
	assert.deepEqual(
		await api.readCheck("stripe", Response.json({ object: "list", id: "acct_example" })),
		{ ok: false, account: null },
	)
	assert.deepEqual(
		await api.readCheck("stripe", Response.json({ object: "account", id: "acct_example" })),
		{
			ok: true,
			account: "acct_example",
		},
	)
	assert.deepEqual(await api.readCheck("confluence", Response.json({ type: "anonymous" })), {
		ok: false,
		account: null,
	})
	assert.deepEqual(
		await api.readCheck("confluence", Response.json({ type: "known", accountId: "fixture" })),
		{
			ok: true,
			account: "fixture",
		},
	)
	assert.equal(
		api.checkRequest("confluence", "api_token", { site: "fixture" }).url,
		"https://fixture.atlassian.net/wiki/rest/api/user/current",
	)
	assert.equal(
		api.openApi("confluence", { site: "fixture" }).baseUrl,
		"https://fixture.atlassian.net/wiki/api/v2",
	)
})

void test("every listed API credential retains the documented placement", () => {
	for (const definition of services) {
		for (const accepted of definition.reference.surfaces.api?.accepts ?? []) {
			assert.deepEqual(
				api.credentialSend(definition, accepted.credential),
				accepted.send,
				definition.id,
			)
		}
	}
})

void test("a Basic credential can use the vendor's empty username", () => {
	const request = api.checkRequest("lemlist", "api_key")
	assert.equal(request.url, "https://api.lemlist.com/api/team/credits")
	const headers = api.credentialHeaders("lemlist", "api_key", { api_key: "catalog-fixture" })
	assert.equal(
		headers.get("authorization"),
		"Basic " + Buffer.from(":catalog-fixture").toString("base64"),
	)
})

void test("resource checks require their response fields without claiming account identity", async () => {
	assert.deepEqual(await api.readCheck("google-slides", Response.json({})), {
		ok: false,
		account: null,
	})
	assert.deepEqual(
		await api.readCheck("google-slides", Response.json({ presentationId: "example" })),
		{ ok: true, account: null },
	)
	const settings = { project_id: "example-project" }
	assert.equal(
		api
			.checkRequest("google-translate", "google_oauth", settings)
			.headers.get("x-goog-user-project"),
		"example-project",
	)
	assert.equal(
		api
			.actionRequest("google-translate", "list_supported_languages", {}, settings)
			.headers.get("x-goog-user-project"),
		"example-project",
	)
	assert.deepEqual(await api.readCheck("google-translate", Response.json({})), {
		ok: false,
		account: null,
	})
})

void test("an operation refusal from a custom definition is applied before a request is built", () => {
	const source = structuredClone(services.find((entry) => entry.id === "github"))
	source.reference.surfaces.api.refused = [{ method: "POST", path: "/write" }]
	assert.throws(() => api.apiRequest(source, { method: "POST", path: "/write" }), /refuses/u)
	assert.equal(api.apiRequest(source, { method: "GET", path: "/write" }).method, "GET")
})

void test("new ranked service checks distinguish the credential response from anonymous data", async () => {
	assert.deepEqual(await api.readCheck("hunter", Response.json({ data: { id: 48_494 } })), {
		ok: true,
		account: "48494",
	})
	assert.deepEqual(
		await api.readCheck("hugging-face", Response.json({ name: "smoke", type: "user" })),
		{
			ok: true,
			account: "smoke",
		},
	)
	assert.deepEqual(
		await api.readCheck("pinecone", Response.json({ name: "sample", host: "project.example" })),
		{
			ok: true,
			account: null,
		},
	)
	assert.deepEqual(
		await api.readCheck("google-ads", Response.json({ resourceNames: ["customers/1234567890"] })),
		{
			ok: true,
			account: null,
		},
	)
	for (const id of ["hunter", "hugging-face", "pinecone", "google-ads"]) {
		assert.deepEqual(await api.readCheck(id, Response.json({})), { ok: false, account: null }, id)
	}
})

void test("catalog checks preserve the account boundary of Graph, Qdrant, and WordPress", async () => {
	assert.deepEqual(
		await api.readCheck("microsoft-entra-id", Response.json({ id: "principal-fixture" })),
		{
			ok: true,
			account: "principal-fixture",
		},
	)
	assert.deepEqual(
		await api.readCheck("microsoft-sharepoint", Response.json({ id: "site-fixture" })),
		{
			ok: true,
			account: null,
		},
	)
	assert.deepEqual(
		await api.readCheck("qdrant", Response.json({ status: "ok", result: { exists: false } })),
		{
			ok: false,
			account: null,
		},
	)
	assert.deepEqual(
		await api.readCheck("qdrant", Response.json({ status: "ok", result: { exists: true } })),
		{
			ok: true,
			account: null,
		},
	)
	assert.deepEqual(
		await api.readCheck("gravity-forms", Response.json({ status: 401, body: { code: "invalid" } })),
		{
			ok: false,
			account: null,
		},
	)
	assert.deepEqual(
		await api.readCheck("gravity-forms", Response.json({ status: 200, body: { id: 1 } })),
		{
			ok: true,
			account: null,
		},
	)
})

void test("Jina's key check uses its authenticated bounded batch read", async () => {
	assert.equal(api.checkRequest("jina-ai", "api_key").url, "https://api.jina.ai/v1/batches?limit=1")
	assert.deepEqual(await api.readCheck("jina-ai", Response.json([])), { ok: true, account: null })
	assert.deepEqual(await api.readCheck("jina-ai", Response.json({})), { ok: false, account: null })
	assert.deepEqual(
		await api.readCheck(
			"jina-ai",
			Response.json({ code: "AUTH_MISSING_API_KEY" }, { status: 401 }),
		),
		{
			ok: false,
			account: null,
		},
	)
})

void test("Magento storefront view codes start with a letter", () => {
	const settings = { host: "store.example.org", store_code: "Shop_2" }
	assert.equal(
		api.checkRequest("magento", "customer_token", settings).url,
		"https://store.example.org/rest/Shop_2/V1/customers/me?fields=id",
	)
	for (const store_code of ["1shop", "_shop"]) {
		assert.throws(
			() => api.checkRequest("magento", "customer_token", { ...settings, store_code }),
			/Invalid/u,
		)
	}
})

void test("Podio sends the documented OAuth2 header and checks the user ID", async () => {
	assert.equal(
		api.credentialHeaders("podio", "access_token", { token: "fixture" }).get("authorization"),
		"OAuth2 fixture",
	)
	assert.equal(
		api.actionRequest("podio", "get_organization", { org_id: 42 }).url,
		"https://api.podio.com/org/42",
	)
	assert.deepEqual(
		await api.readCheck(
			"podio",
			Response.json({ user: { user_id: 42 }, calendar_code: "private" }),
		),
		{
			ok: true,
			account: "42",
		},
	)
	assert.deepEqual(await api.readCheck("podio", Response.json({ user: {} })), {
		ok: false,
		account: null,
	})
})

void test("Rocket.Chat sends its token and user ID together and requires a successful profile", async () => {
	const settings = { host: "chat.example.org" }
	const headers = api.credentialHeaders("rocket-chat", "personal_access_token", {
		token: "fixture",
		user_id: "u_fixture",
	})
	assert.equal(headers.get("x-auth-token"), "fixture")
	assert.equal(headers.get("x-user-id"), "u_fixture")
	assert.equal(
		api.checkRequest("rocket-chat", "personal_access_token", settings).url,
		"https://chat.example.org/api/v1/me",
	)
	assert.deepEqual(
		await api.readCheck("rocket-chat", Response.json({ success: true, _id: "u_fixture" })),
		{
			ok: true,
			account: "u_fixture",
		},
	)
	assert.deepEqual(
		await api.readCheck("rocket-chat", Response.json({ success: false, _id: "u_fixture" })),
		{
			ok: false,
			account: null,
		},
	)
})

void test("Baserow and NocoDB use bounded confirmed reads with separate REST and MCP credentials", async () => {
	/** @type {Array<[string, Record<string, string>, string, { header: string, value: string }, string, string, string, string]>} */
	const cases = [
		[
			"baserow",
			{ table_id: "42" },
			"https://api.baserow.io/api/database/rows/table/42/?size=1",
			{ header: "Authorization", value: "Token {key}" },
			"results",
			"https://api.baserow.io/api/schema.json",
			"https://api.baserow.io/mcp",
			"client_id_document",
		],
		[
			"nocodb",
			{ base_id: "pfixture", table_id: "mfixture" },
			"https://app.nocodb.com/api/v3/data/pfixture/mfixture/records?pageSize=1",
			{ header: "xc-token", value: "{key}" },
			"records",
			"https://nocodb.com/apis/v3/swagger-v3.json",
			"https://app.nocodb.com/mcp",
			"dynamic",
		],
	]
	for (const [service, settings, url, send, field, document, remote, registration] of cases) {
		const check = api.checkRequest(service, "api_key", settings)
		assert.equal(check.url, url, service)
		assert.equal(check.method, "GET", service)
		assert.equal(check.headers.has(send.header), false, service)
		assert.deepEqual(api.credentialSend(service, "api_key"), send, service)
		assert.equal(api.openApi(service, settings).documentUrl, document, service)
		assert.equal(mcp.mcpUrl(service), remote, service)
		assert.equal(mcp.connectors[service].mcp.registration, registration, service)
		assert.throws(() => mcp.credentialSend(service, "api_key"), /does not accept credential/u)
		assert.deepEqual(
			await api.readCheck(service, Response.json({ [field]: [] })),
			{ ok: true, account: null },
			service,
		)
		assert.deepEqual(
			await api.readCheck(service, Response.json({ wrong: [] })),
			{ ok: false, account: null },
			service,
		)
		assert.deepEqual(
			await api.readCheck(service, Response.json({ [field]: [] }, { status: 401 })),
			{
				ok: false,
				account: null,
			},
			service,
		)
	}
})

void test("NocoDB setup accepts the v3 OpenAPI base identifier format", () => {
	const setting = api.apiSetup("nocodb").settings.find(({ id }) => id === "base_id")
	assert.ok(setting?.pattern)
	const pattern = new RegExp(setting.pattern, "u")
	assert.equal(pattern.test("p_abc123def456"), true)
	assert.equal(pattern.test("piyxuny9lbd499b"), true)
	assert.equal(pattern.test("p_/other"), false)
})

void test("Facebook Pages checks the selected Page feed without claiming account identity", async () => {
	const page = { page_id: "123456789" }
	const check = api.checkRequest("facebook-pages", "page_token", page)
	assert.equal(check.url, "https://graph.facebook.com/v27.0/123456789/feed?fields=id&limit=1")
	assert.equal(check.headers.has("authorization"), false)
	assert.deepEqual(api.credentialSend("facebook-pages", "page_token"), {
		header: "Authorization",
		value: "Bearer {token}",
	})
	assert.deepEqual(await api.readCheck("facebook-pages", Response.json({ data: [] })), {
		ok: true,
		account: null,
	})
	assert.deepEqual(
		await api.readCheck("facebook-pages", Response.json({ id: "123456789", name: "A Page" })),
		{
			ok: false,
			account: null,
		},
	)
	const action = api.actionRequest("facebook-pages", "list_one_feed_post", {}, page)
	assert.equal(new URL(action.url).searchParams.get("fields"), "id,created_time")
	assert.equal(new URL(action.url).searchParams.get("limit"), "1")
})

void test("Spotify provides an app credential check and leaves agent tools unavailable", async () => {
	const entry = catalog.find(({ id }) => id === "spotify")
	assert.ok(entry)
	assert.equal(entry.apiTools, undefined)
	assert.equal(api.actionDocument("spotify"), null)
	assert.equal(api.openApi("spotify"), null)
	const request = api.checkRequest("spotify", "app", { artist_id: "artist" })
	assert.equal(request.url, "https://api.spotify.com/v1/artists/artist")
	assert.deepEqual(await api.readCheck("spotify", Response.json({ type: "artist" })), {
		ok: true,
		account: null,
	})
})

void test("Gotify checks a client through the configured owner's single-message read", async () => {
	const request = api.checkRequest("gotify", "client", { host: "gotify.example.test" })
	assert.equal(request.url, "https://gotify.example.test/message?limit=1")
	assert.deepEqual(api.credentialSend("gotify", "client"), {
		header: "X-Gotify-Key",
		value: "{token}",
	})
	assert.deepEqual(
		await api.readCheck("gotify", Response.json({ messages: [], paging: { size: 1 } })),
		{ ok: true, account: null },
	)
	assert.deepEqual(await api.readCheck("gotify", Response.json({ messages: [] })), {
		ok: false,
		account: null,
	})
})

void test("the directory leaves unsigned SNS transport reference-only", () => {
	const entry = catalog.find(({ id }) => id === "amazon-sns")
	assert.ok(entry)
	assert.equal(entry.apiTools, undefined)
	assert.deepEqual(entry.capabilities, [
		{ kind: "connector", surface: "api", supported: false, evidence: "none" },
	])
	assert.equal(api.apiSetup("amazon-sns"), null)
})

void test("Elasticsearch accepts one configured index and rejects index patterns in the action", () => {
	const settings = { deployment_host: "elastic.example.test", index_name: "sample-index" }
	const selected = api.actionRequest("elasticsearch", "read_index_field_limit", {}, settings)
	const url = new URL(selected.url)
	assert.equal(url.pathname, "/sample-index/_settings/index.mapping.total_fields.limit")
	assert.equal(url.searchParams.get("expand_wildcards"), "none")
	for (const index_name of ["first,second", "_all", "sample*", "UPPERCASE", "a b"]) {
		assert.throws(
			() =>
				api.actionRequest(
					"elasticsearch",
					"read_index_field_limit",
					{},
					{ ...settings, index_name },
				),
			/Invalid setting: index_name/u,
		)
	}
})

void test("Mailjet and APITemplate expose governed request builders without requiring a YAML importer", () => {
	for (const id of ["mailjet", "apitemplate-io"]) {
		assert.equal(api.openApi(id), null, id)
		assert.equal(catalog.find((entry) => entry.id === id)?.apiTools, undefined, id)
	}
})

void test("an API operation refusal applies to equivalent encodings of the documented route", () => {
	for (const path of [
		"/v2/delete-object",
		"/v2/%64elete-object",
		"/v2/delete%2Dobject",
		"/v%32/delete-object",
		"/v2/delete-object/",
	]) {
		assert.throws(
			() => api.apiRequest("apitemplate-io", { method: "GET", path }),
			/definition refuses/u,
		)
	}
})

void test("Mailjet contact list actions take the vendor's numeric list ID", () => {
	const settings = { region: "standard" }
	assert.throws(
		() => api.actionRequest("mailjet", "get_contact_list", { list_id: "invalid-id" }, settings),
		/Invalid API action input: list_id/u,
	)
	assert.equal(
		api.actionRequest("mailjet", "get_contact_list", { list_id: 123 }, settings).url,
		"https://api.mailjet.com/v3/REST/contactslist/123",
	)
})

void test("DynamoDB is listed without offering an unsigned transport", () => {
	const entry = catalog.find(({ id }) => id === "amazon-dynamodb")
	assert.ok(entry)
	assert.equal(entry.apiTools, undefined)
	assert.deepEqual(entry.capabilities, [
		{ kind: "connector", surface: "api", supported: false, evidence: "none" },
	])
	assert.equal(api.apiSetup("amazon-dynamodb"), null)
})

void test("PhantomBuster deploys the v2 workspace key separately from its MCP OAuth connection", async () => {
	assert.equal(mcp.connectors.phantombuster.mcp.registration, "client_id_document")
	assert.equal(
		api.checkRequest("phantombuster", "workspace_key").url,
		"https://api.phantombuster.com/api/v2/orgs/fetch-resources",
	)
	assert.deepEqual(api.credentialSend("phantombuster", "workspace_key"), {
		header: "X-Phantombuster-Key",
		value: "{token}",
	})
	assert.deepEqual(
		await api.readCheck(
			"phantombuster",
			Response.json({
				agentCount: 0,
				dailyExecutionTime: 0,
			}),
		),
		{ ok: true, account: null },
	)
	assert.deepEqual(
		await api.readCheck(
			"phantombuster",
			Response.json({
				message: "Invalid key",
			}),
		),
		{ ok: false, account: null },
	)
})

void test("DeepL sends usage checks only to the selected documented API endpoint", async () => {
	for (const [endpoint, host] of Object.entries({
		pro: "api.deepl.com",
		free: "api-free.deepl.com",
		united_states: "api-us.deepl.com",
		japan: "api-jp.deepl.com",
	})) {
		const request = api.checkRequest("deepl", "api_key", { endpoint })
		assert.equal(request.url, "https://" + host + "/v2/usage")
		assert.equal(request.headers.has("authorization"), false)
	}
	assert.deepEqual(api.credentialSend("deepl", "api_key"), {
		header: "Authorization",
		value: "DeepL-Auth-Key {token}",
	})
	assert.deepEqual(
		await api.readCheck("deepl", Response.json({ character_count: 0, character_limit: 500_000 })),
		{ ok: true, account: null },
	)
	assert.deepEqual(
		await api.readCheck("deepl", Response.json({ message: "Missing Authorization header" })),
		{ ok: false, account: null },
	)
	assert.equal(mcp.connectors.deepl.mcp.url, "https://mcp.deepl.com/v1/mcp")
})

void test("Dropcontact prepares independent REST and MCP authentication for the same key", async () => {
	const request = api.checkRequest("dropcontact", "api_key")
	assert.equal(request.url, "https://api.dropcontact.com/v1/account/credits")
	assert.equal(request.headers.has("x-access-token"), false)
	assert.deepEqual(api.credentialSend("dropcontact", "api_key"), {
		header: "X-Access-Token",
		value: "{token}",
	})
	assert.deepEqual(await api.readCheck("dropcontact", Response.json({ credits: 0 })), {
		ok: true,
		account: null,
	})
	assert.deepEqual(
		await api.readCheck("dropcontact", Response.json({ detail: "no-credentials" })),
		{ ok: false, account: null },
	)
	assert.deepEqual(mcp.credentialSend("dropcontact", "api_key"), {
		header: "Authorization",
		value: "Bearer {token}",
	})
})

void test("Grist profile checks reject the anonymous user even when the endpoint returns an ID", async () => {
	assert.deepEqual(await api.readCheck("grist", Response.json({ id: 42, anonymous: true })), {
		ok: false,
		account: null,
	})
	assert.deepEqual(
		await api.readCheck("grist", Response.json({ id: 101, name: "Helga Hufflepuff" })),
		{ ok: true, account: "101" },
	)
})

void test("Customer.io reads one configured automation in the designated credential region", async () => {
	assert.deepEqual(api.credentialSend("customer-io", "app_key"), {
		header: "Authorization",
		value: "Bearer {token}",
	})
	for (const [region, host] of [
		["us", "api.customer.io"],
		["eu", "api-eu.customer.io"],
	]) {
		const settings = { region, campaign_id: "42" }
		const request = api.checkRequest("customer-io", "app_key", settings)
		assert.equal(request.url, "https://" + host + "/v1/campaigns/42")
		assert.equal(request.headers.has("authorization"), false)
		assert.equal(api.actionRequest("customer-io", "get_automation", {}, settings).url, request.url)
		assert.throws(
			() => api.actionRequest("customer-io", "get_automation", { campaign_id: "77" }, settings),
			/Unexpected/u,
		)
	}
	assert.deepEqual(await api.readCheck("customer-io", Response.json({ campaign: { id: 42 } })), {
		ok: true,
		account: null,
	})
	assert.deepEqual(await api.readCheck("customer-io", Response.json({ error: "unauthorized" })), {
		ok: false,
		account: null,
	})
	assert.equal(mcp.mcpUrl("customer-io", { region: "eu" }), "https://mcp-eu.customer.io/mcp")
})

void test("action documents preserve JSON negotiation without dropping vendor-specific headers", () => {
	/** @type {ServiceDefinition} */
	const base = {
		format: 1,
		id: "fixture",
		name: "Fixture",
		reference: {
			domain: "example.test",
			categories: [],
			sources: {},
			credentials: {},
			surfaces: {
				api: {
					type: "actions",
					base_url: "https://api.example.test/v1",
					headers: { Accept: "application/json" },
					actions: [
						{
							name: "get_balance",
							request: "GET /balance",
							summary: "Read one balance.",
							response_media_type: "application/json",
						},
						{ name: "unqualified_read", request: "GET /other", summary: "An unrelated read." },
					],
				},
			},
		},
	}
	const document = api.actionDocument(base)
	assert.deepEqual(Object.keys(document.paths), ["/balance"])
	assert.deepEqual(document.paths["/balance"].get.responses["200"].content, {
		"application/json": {},
	})
	assert.equal(document.paths["/balance"].get.operationId, "get_balance")
	const needsVersion = /** @type {any} */ (structuredClone(base))
	needsVersion.reference.surfaces.api.headers["X-Api-Version"] = "2026-12-07"
	assert.equal(api.actionDocument(needsVersion), null)
	const needsOtherMedia = /** @type {any} */ (structuredClone(base))
	needsOtherMedia.reference.surfaces.api.headers.Accept = "text/csv"
	assert.equal(api.actionDocument(needsOtherMedia), null)
})

void test("a named write projects one documented JSON operation and prepares the same request", async () => {
	const issuePath = "/repos/{owner}/{repo}/issues"
	const issue = api.actionDocument("github", {}, { action: "create_issue" })
	assert.deepEqual(Object.keys(issue.paths), [issuePath])
	const create = issue.paths[issuePath].post
	assert.equal(create.operationId, "create_issue")
	assert.deepEqual(
		create.parameters.map(({ name, in: placement, required }) => [name, placement, required]),
		[
			["owner", "path", true],
			["repo", "path", true],
		],
	)
	const issueBody = create.requestBody.content["application/json"].schema
	assert.equal(create.requestBody.required, true)
	assert.equal(issueBody.additionalProperties, false)
	assert.deepEqual(Object.keys(issueBody.properties), ["title", "body"])
	assert.deepEqual(issueBody.required, ["title"])
	assert.deepEqual(create.responses["201"].content, { "application/vnd.github+json": {} })

	const issueRequest = api.actionRequest("github", "create_issue", {
		owner: "octocat",
		repo: "Hello-World",
		title: "Example issue",
	})
	assert.equal(issueRequest.url, "https://api.github.com/repos/octocat/Hello-World/issues")
	assert.equal(issueRequest.method, "POST")
	assert.equal(issueRequest.headers.get("accept"), "application/vnd.github+json")
	assert.equal(issueRequest.headers.get("content-type"), "application/json")
	assert.equal(issueRequest.headers.has("authorization"), false)
	assert.deepEqual(await issueRequest.json(), { title: "Example issue" })

	const slack = api.actionDocument("slack", {}, { action: "send_message" })
	assert.deepEqual(Object.keys(slack.paths), ["/api/chat.postMessage"])
	const send = slack.paths["/api/chat.postMessage"].post
	assert.deepEqual(send.requestBody.content["application/json"].schema.required, [
		"channel",
		"text",
	])
	assert.deepEqual(send.responses["200"].content, { "application/json": {} })
	const slackRequest = api.actionRequest("slack", "send_message", {
		channel: "C12345",
		text: "Example",
	})
	assert.equal(slackRequest.url, "https://slack.com/api/chat.postMessage")
	assert.equal(slackRequest.method, "POST")
	assert.equal(slackRequest.headers.get("content-type"), "application/json")
	assert.equal(slackRequest.redirect, "manual")
	assert.deepEqual(await slackRequest.json(), { channel: "C12345", text: "Example" })
	assert.match(
		api
			.apiRequest("slack", {
				method: "POST",
				path: "/api/chat.postMessage",
				body: { channel: "C12345", text: "Example" },
			})
			.headers.get("content-type"),
		/^application\/x-www-form-urlencoded/u,
	)

	assert.equal(api.actionDocument("github"), null)
	assert.equal(api.actionDocument("slack"), null)
	assert.equal(api.actionDocument("slack", {}, { action: "missing" }), null)
})

void test("explicit action selection preserves path, query and body placement and rejects unrepresentable writes", () => {
	/** @type {ServiceDefinition} */
	const source = {
		format: 1,
		id: "fixture",
		name: "Fixture",
		reference: {
			domain: "example.test",
			categories: [],
			sources: {},
			credentials: {},
			surfaces: {
				api: {
					type: "actions",
					base_url: "https://api.example.test/v1",
					actions: [
						{ name: "read", request: "GET /things", summary: "List things." },
						{
							name: "write",
							request: "POST /things/{id}",
							summary: "Create a record.",
							request_media_type: "application/json",
							response_media_type: "application/json",
							input: {
								verbose: { type: "boolean", in: "query" },
								text: { type: "string", in: "body", required: true },
							},
						},
					],
				},
			},
		},
	}
	const selected = { action: "write" }
	const operation = api.actionDocument(source, {}, selected).paths["/things/{id}"].post
	assert.deepEqual(
		operation.parameters.map(({ name, in: placement }) => [name, placement]),
		[
			["verbose", "query"],
			["id", "path"],
		],
	)
	assert.deepEqual(
		Object.keys(operation.requestBody.content["application/json"].schema.properties),
		["text"],
	)
	assert.deepEqual(Object.keys(api.actionDocument(source, {}, { action: "read" }).paths), [
		"/things",
	])
	for (const change of [
		(api) => {
			api.actions[1].request = "POST /things/{id}?fixed=1"
		},
		(api) => {
			api.actions[1].request = "POST /things/{id} extra"
		},
		(api) => {
			api.actions[1].request = "HEAD /things/{id}"
		},
		(api) => {
			delete api.actions[1].request_media_type
		},
		(api) => {
			api.actions[1].input.text.in = "header"
		},
		(api) => {
			api.actions[1].input.id = { type: "boolean" }
		},
		(api) => {
			api.actions[1].input.verbose = { type: "object", in: "query" }
		},
		(api) => {
			api.actions[1].success_status = 500
		},
		(api) => {
			api.actions.push({ ...api.actions[1] })
		},
		(api) => {
			api.headers = { Authorization: "Bearer leaked" }
		},
		(api) => {
			api.headers = { "Content-Type": "text/plain" }
		},
		(api) => {
			api.headers = { "X-Api-Version": "{region}" }
		},
		(api) => {
			api.headers = { Accept: "text/csv" }
		},
		(api) => {
			api.refused = [{ method: "POST", path: "/things/fixture" }]
		},
	]) {
		const unavailable = structuredClone(source)
		change(unavailable.reference.surfaces.api)
		assert.equal(api.actionDocument(unavailable, {}, selected), null)
	}
})

void test("selected writes project fixed non-credential headers, PUT/PATCH, bodyless POST, 202 and structured JSON bodies", async () => {
	/** @type {ServiceDefinition} */
	const source = {
		format: 1,
		id: "fixture-writes",
		name: "Fixture Writes",
		reference: {
			domain: "example.test",
			categories: [],
			sources: {},
			credentials: {
				key: {
					type: "secret",
					label: "Key",
					fields: [{ id: "token", label: "Token", secret: true }],
				},
			},
			surfaces: {
				api: {
					type: "actions",
					base_url: "https://api.example.test/v1",
					headers: { "X-Vendor-Version": "2026-01-01", Accept: "application/vnd.api+json" },
					accepts: [{ credential: "key", send: { header: "X-Vendor-Key", value: "{token}" } }],
					actions: [
						{
							name: "ping",
							request: "POST /ping",
							summary: "Check key with empty POST.",
							response_media_type: "application/vnd.api+json",
							success_status: 200,
							input: {},
						},
						{
							name: "update",
							request: "PATCH /items/{id}",
							summary: "Patch structured JSON item.",
							request_media_type: "application/vnd.api+json",
							response_media_type: "application/vnd.api+json",
							success_status: 200,
							input: {
								tags: { type: "array", required: true },
								meta: { type: "object" },
							},
						},
						{
							name: "replace",
							request: "PUT /items/{id}",
							summary: "Replace item.",
							request_media_type: "application/json",
							success_status: 202,
							input: { name: { type: "string", required: true } },
						},
					],
				},
			},
		},
	}
	assert.equal(api.actionDocument(source), null)
	const ping = api.actionDocument(source, {}, { action: "ping" })
	assert.deepEqual(ping?.paths["/ping"]?.post?.parameters, [
		{
			name: "X-Vendor-Version",
			in: "header",
			required: true,
			schema: { type: "string", const: "2026-01-01" },
		},
	])
	assert.equal(ping?.paths["/ping"]?.post?.requestBody, undefined)
	assert.deepEqual(ping?.paths["/ping"]?.post?.responses, {
		200: { description: "Successful response", content: { "application/vnd.api+json": {} } },
	})

	const patch = api.actionDocument(source, {}, { action: "update" })
	const patchOp = patch?.paths["/items/{id}"]?.patch
	assert.deepEqual(patchOp?.parameters, [
		{ name: "id", in: "path", required: true, schema: { type: "string" } },
		{
			name: "X-Vendor-Version",
			in: "header",
			required: true,
			schema: { type: "string", const: "2026-01-01" },
		},
	])
	assert.deepEqual(patchOp?.requestBody?.content?.["application/vnd.api+json"]?.schema, {
		type: "object",
		additionalProperties: false,
		properties: { tags: { type: "array" }, meta: { type: "object" } },
		required: ["tags"],
	})
	const patchReq = api.actionRequest(source, "update", {
		id: "42",
		tags: ["a"],
		meta: { ok: true },
	})
	assert.equal(patchReq.method, "PATCH")
	assert.equal(patchReq.headers.get("content-type"), "application/vnd.api+json")
	assert.equal(patchReq.headers.get("x-vendor-version"), "2026-01-01")
	assert.deepEqual(await patchReq.json(), { tags: ["a"], meta: { ok: true } })

	// 202 empty response refuses mismatched Accept header, succeeds without Accept header
	assert.equal(api.actionDocument(source, {}, { action: "replace" }), null)
	const noAccept = /** @type {any} */ (structuredClone(source))
	delete noAccept.reference.surfaces.api.headers.Accept
	const putOp = api.actionDocument(noAccept, {}, { action: "replace" })?.paths["/items/{id}"]?.put
	assert.deepEqual(putOp?.responses, { 202: { description: "Successful response" } })

	// Colliding fixed header with declared credential header is refused
	const collision = /** @type {any} */ (structuredClone(source))
	collision.reference.surfaces.api.headers["X-Vendor-Key"] = "fixed"
	assert.equal(api.actionDocument(collision, {}, { action: "ping" }), null)

	// Bodyless request with Content-Type header is refused
	const bodylessMedia = /** @type {any} */ (structuredClone(source))
	bodylessMedia.reference.surfaces.api.headers["Content-Type"] = "application/vnd.api+json"
	assert.equal(api.actionDocument(bodylessMedia, {}, { action: "ping" }), null)
	assert.ok(api.actionDocument(bodylessMedia, {}, { action: "update" }) !== null)
})

void test("selected reads project fixed query values without exposing them as free inputs", () => {
	/** @returns {ServiceDefinition} */
	const definition = (request) => ({
		format: 1,
		id: "fixture",
		name: "Fixture",
		reference: {
			domain: "example.test",
			categories: [],
			sources: {},
			credentials: {},
			surfaces: {
				api: {
					type: "actions",
					base_url: "https://api.example.test/v1",
					actions: [
						{
							name: "read",
							request,
							summary: "List things.",
							input: { page: { type: "integer", in: "query", required: true } },
						},
					],
				},
			},
		},
	})
	const source = definition("GET /things?limit=10&view=small%20set")
	const selection = { action: "read" }
	const document = api.actionDocument(source, {}, selection)
	assert.deepEqual(document?.paths["/things"]?.get?.parameters, [
		{ name: "page", in: "query", required: true, schema: { type: "integer" } },
		{ name: "limit", in: "query", required: true, schema: { type: "string", const: "10" } },
		{ name: "view", in: "query", required: true, schema: { type: "string", const: "small set" } },
	])
	const request = new URL(api.actionRequest(source, "read", { page: 2 }).url)
	assert.deepEqual(
		[...request.searchParams],
		[
			["limit", "10"],
			["view", "small set"],
			["page", "2"],
		],
	)
	assert.throws(() => api.actionRequest(source, "read", { page: 2, limit: "50" }), /Unexpected/u)
	assert.equal(api.actionDocument(source), null)
	const dynamic = definition("GET /things?start={start}&limit=10")
	assert.deepEqual(api.actionDocument(dynamic, {}, selection)?.paths["/things"]?.get?.parameters, [
		{ name: "page", in: "query", required: true, schema: { type: "integer" } },
		{ name: "start", in: "query", required: true, schema: { type: "string" } },
		{ name: "limit", in: "query", required: true, schema: { type: "string", const: "10" } },
	])
	const dated = new URL(
		api.actionRequest(dynamic, "read", { page: 2, start: "2026-12-10T00:00:00+01:00" }).url,
	)
	assert.deepEqual(
		[...dated.searchParams],
		[
			["start", "2026-12-10T00:00:00+01:00"],
			["limit", "10"],
			["page", "2"],
		],
	)
	for (const query of [
		"limit=10&limit=50",
		"limit=10&%6cimit=50",
		"limit=10&Limit=50",
		"PaGe=2",
		"limit={page}",
		"limit=%7Bpage%7D",
		"page=%7Bpage%7D",
		"limit=10?extra=1",
		"limit=%0A",
		"=10",
		"start={start}&Start=else",
		"start=prefix-{start}",
		"start={Start}",
	]) {
		assert.equal(api.actionDocument(definition("GET /things?" + query), {}, selection), null, query)
	}
})

void test("selected action documents bind only declared public path settings", () => {
	/** @type {ServiceDefinition} */
	const source = {
		format: 1,
		id: "fixture",
		name: "Fixture",
		reference: {
			domain: "example.test",
			categories: [],
			sources: {},
			credentials: {},
			settings: [{ id: "collection", label: "Collection", default: "a b" }],
			surfaces: {
				api: {
					type: "actions",
					base_url: "https://api.example.test",
					actions: [
						{ name: "read", request: "GET /{collection}/items/{id}", summary: "Read an item." },
					],
				},
			},
		},
	}
	const selected = { action: "read" }
	const document = api.actionDocument(source, {}, selected)
	assert.deepEqual(Object.keys(document?.paths ?? {}), ["/a%20b/items/{id}"])
	assert.deepEqual(document?.paths["/a%20b/items/{id}"]?.get?.parameters, [
		{ name: "id", in: "path", required: true, schema: { type: "string" } },
	])
	assert.equal(
		new URL(api.actionRequest(source, "read", { id: "entry" }).url).pathname,
		"/a%20b/items/entry",
	)
	assert.equal(api.actionDocument(source), null)
	for (const collection of [".", "..", "other/path", "%2E", "line\nbreak"]) {
		assert.equal(api.actionDocument(source, { collection }, selected), null, collection)
	}
	const secret = {
		...source,
		reference: {
			...source.reference,
			settings: [{ id: "collection", label: "Secret", secret: true }],
		},
	}
	assert.equal(api.actionDocument(secret, { collection: "example-secret" }, selected), null)
	const missing = {
		...source,
		reference: { ...source.reference, settings: [{ id: "collection", label: "Collection" }] },
	}
	assert.equal(api.actionDocument(missing, {}, selected), null)
})

void test("Hacker News prepares an anonymous read of one public Firebase item", () => {
	const request = api.actionRequest("hacker-news", "get_item", { item_id: 8863 })
	assert.equal(request.url, "https://hacker-news.firebaseio.com/v0/item/8863.json")
	assert.equal(request.method, "GET")
	assert.equal(request.headers.has("authorization"), false)
	assert.equal(request.redirect, "manual")
	assert.throws(
		() => api.actionRequest("hacker-news", "get_item", { item_id: "../maxitem" }),
		/Invalid/u,
	)
})

void test("seven advertises only the balance read with the JSON response it needs", () => {
	const document = api.actionDocument("seven")
	assert.deepEqual(Object.keys(document.paths), ["/balance"])
	const action = document.paths["/balance"].get
	assert.equal(action.operationId, "get_balance")
	assert.deepEqual(action.responses["200"].content, { "application/json": {} })
	assert.equal(
		api.actionRequest("seven", "get_balance", {}).headers.get("accept"),
		"application/json",
	)
})

void test("Onfleet checks the credential's organization with blank-password Basic placement", async () => {
	const check = api.checkRequest("onfleet", "organization_key")
	assert.equal(check.url, "https://onfleet.com/api/v2/organization")
	assert.equal(check.headers.has("authorization"), false)
	assert.deepEqual(api.credentialSend("onfleet", "organization_key"), {
		basic: { username: "{token}", password: "" },
	})
	assert.deepEqual(
		await api.readCheck("onfleet", Response.json({ id: "organization-id", name: "Fixture Fleet" })),
		{ ok: true, account: "organization-id" },
	)
	assert.deepEqual(await api.readCheck("onfleet", Response.json({ name: "Unrecognized reply" })), {
		ok: false,
		account: null,
	})
	assert.equal(api.actionRequest("onfleet", "get_organization", {}).url, check.url)
})

void test("Discourse keeps both API key headers and connects MCP on the selected forum", async () => {
	const settings = { host: "forum.example.com" }
	const check = api.checkRequest("discourse", "api_key", settings)
	assert.equal(check.url, "https://forum.example.com/session/current.json")
	assert.equal(check.headers.has("api-key"), false)
	assert.equal(check.headers.has("api-username"), false)
	assert.deepEqual(api.credentialSend("discourse", "api_key"), {
		header: "Api-Key",
		value: "{token}",
		headers: { "Api-Username": "{username}" },
	})
	assert.deepEqual(await api.readCheck("discourse", Response.json({ current_user: { id: 23 } })), {
		ok: true,
		account: "23",
	})
	assert.deepEqual(
		await api.readCheck("discourse", Response.json({ errors: ["not logged in"] }, { status: 404 })),
		{ ok: false, account: null },
	)
	assert.equal(
		api.actionRequest("discourse", "get_post", { id: 23 }, settings).url,
		"https://forum.example.com/posts/23.json",
	)
	assert.equal(mcp.mcpUrl("discourse", settings), "https://forum.example.com/mcp")
	assert.equal(mcp.connectors.discourse.mcp.registration, "client_id_document")
	assert.throws(() => mcp.mcpUrl("discourse", { host: "forum.example.com/redirect" }), /host/u)
})

void test("Grafana builds a bounded dashboard read without advertising the upstream write operations", () => {
	const settings = { stack_host: "fixture.grafana.net", namespace: "stacks-12345" }
	const request = api.actionRequest("grafana", "list_one_dashboard", {}, settings)
	assert.equal(
		request.url,
		"https://fixture.grafana.net/apis/dashboard.grafana.app/v1/namespaces/stacks-12345/dashboards?limit=1",
	)
	assert.equal(api.apiSetup("grafana").documentUrl, null)
	assert.equal(api.actionDocument("grafana", settings), null)
})

void test("Bannerbear uses the V5 quota read rather than the V2 project key check", async () => {
	const input = api.checkRequest("bannerbear", "v5_api_key")
	assert.equal(input.url, "https://api.bannerbear.com/v5/account")
	assert.deepEqual(api.credentialSend("bannerbear", "v5_api_key"), {
		header: "Authorization",
		value: "Bearer {token}",
	})
	assert.deepEqual(
		await api.readCheck("bannerbear", Response.json({ uid: "example-account", quota: {} })),
		{ ok: true, account: "example-account" },
	)
	assert.deepEqual(
		await api.readCheck("bannerbear", Response.json({ message: "Authorized", project: "V2" })),
		{ ok: false, account: null },
	)
	assert.equal(api.actionRequest("bannerbear", "get_account", {}).url, input.url)
	assert.equal(mcp.connectors.bannerbear.mcp.registration, "dynamic")
	assert.equal(mcp.connectors.bannerbear.mcp.url, "https://mcp.bannerbear.com/")
})

void test("Form.io uses a session JWT on the selected project and reads one form definition", async () => {
	const settings = { host: "tenant.form.io" }
	assert.equal(
		api.checkRequest("form-io", "user_session", settings).url,
		"https://tenant.form.io/current",
	)
	assert.deepEqual(api.credentialSend("form-io", "user_session"), {
		header: "x-jwt-token",
		value: "{token}",
	})
	assert.deepEqual(
		await api.readCheck("form-io", Response.json({ _id: "59514e10ef644f006d512db9" })),
		{ ok: true, account: "59514e10ef644f006d512db9" },
	)
	assert.deepEqual(
		await api.readCheck("form-io", Response.json({ message: "Unauthorized" }, { status: 401 })),
		{ ok: false, account: null },
	)
	assert.equal(
		api.actionRequest("form-io", "get_form", { id: "59514e10ef644f006d512db9" }, settings).url,
		"https://tenant.form.io/form/59514e10ef644f006d512db9",
	)
	assert.throws(
		() => api.actionRequest("form-io", "get_form", { id: "../current" }, settings),
		/[Ii]nput|[Pp]ath/u,
	)
	assert.throws(() => api.credentialSend("form-io", "project_api_key"), /credential/u)
})

void test("Google Cloud Storage does not present public bucket metadata as an OAuth credential check", async () => {
	const settings = { bucket: "gcp-public-data-landsat" }
	assert.deepEqual(api.apiSetup("google-cloud-storage").credentials, [])
	assert.deepEqual(
		await api.readCheck(
			"google-cloud-storage",
			Response.json({
				kind: "storage#bucket",
				name: settings.bucket,
				location: "US",
				storageClass: "STANDARD",
			}),
			200,
		),
		{ ok: false, account: null },
	)
	const action = new URL(
		api.actionRequest("google-cloud-storage", "get_bucket_metadata", {}, settings).url,
	)
	assert.equal(
		action.origin + action.pathname,
		"https://storage.googleapis.com/storage/v1/b/gcp-public-data-landsat",
	)
	assert.deepEqual(Object.fromEntries(action.searchParams), {
		projection: "noAcl",
		fields: "kind,name,location,storageClass",
	})
})

void test("Formstack uses the V2025 PAT and one documented list page to check access", async () => {
	assert.equal(
		api.checkRequest("formstack", "personal_token").url,
		"https://www.formstack.com/api/v2025/forms?pageNumber=1&pageSize=10",
	)
	assert.deepEqual(api.credentialSend("formstack", "personal_token"), {
		header: "Authorization",
		value: "Bearer {token}",
	})
	assert.deepEqual(
		await api.readCheck(
			"formstack",
			Response.json({
				pagination: { pageNumber: 1, pageSize: 10, totalElements: 0 },
				forms: [],
			}),
		),
		{ ok: true, account: null },
	)
	assert.deepEqual(await api.readCheck("formstack", Response.json({ forms: [] })), {
		ok: false,
		account: null,
	})
	assert.equal(
		api.actionRequest("formstack", "get_form", { id: 42 }).url,
		"https://www.formstack.com/api/v2025/forms/42",
	)
})

void test("Webex uses the signed-in user read and names the preregistered Messaging MCP", async () => {
	const request = api.checkRequest("webex", "access_token")
	assert.equal(request.url, "https://webexapis.com/v1/people/me")
	assert.deepEqual(api.credentialSend("webex", "access_token"), {
		header: "Authorization",
		value: "Bearer {token}",
	})
	assert.deepEqual(await api.readCheck("webex", Response.json({ id: "fixture-person" })), {
		ok: true,
		account: "fixture-person",
	})
	assert.deepEqual(
		await api.readCheck("webex", Response.json({ message: "unauthorized" }, { status: 401 })),
		{ ok: false, account: null },
	)
	assert.equal(api.actionRequest("webex", "get_my_profile", {}).url, request.url)
	assert.equal(mcp.connectors.webex.mcp.registration, "preregistered")
	assert.equal(mcp.connectors.webex.mcp.url, "https://mcp.webexapis.com/mcp/webex-messaging")
})

void test("Workable checks at most one published role and reads one job shortcode", async () => {
	const settings = { subdomain: "fixture" }
	const check = api.checkRequest("workable", "spi_token", settings)
	assert.equal(check.url, "https://fixture.workable.com/spi/v3/jobs?state=published&limit=1")
	assert.deepEqual(api.credentialSend("workable", "spi_token"), {
		header: "Authorization",
		value: "Bearer {token}",
	})
	assert.deepEqual(await api.readCheck("workable", Response.json({ jobs: [] })), {
		ok: true,
		account: null,
	})
	assert.deepEqual(await api.readCheck("workable", Response.json({ paging: {} })), {
		ok: false,
		account: null,
	})
	assert.equal(
		api.actionRequest("workable", "get_job", { shortcode: "AE84C38EE2" }, settings).url,
		"https://fixture.workable.com/spi/v3/jobs/AE84C38EE2",
	)
	assert.equal(mcp.connectors.workable.mcp.registration, "dynamic")
	assert.equal(mcp.connectors.workable.mcp.url, "https://mcp.workable.com/mcp")
})

void test("Wufoo uses one forms page and exposes no users read", async () => {
	const settings = { subdomain: "fixture" }
	const check = api.checkRequest("wufoo", "api_key", settings)
	assert.equal(check.url, "https://fixture.wufoo.com/api/v3/forms.json?limit=1&page=1")
	assert.deepEqual(api.credentialSend("wufoo", "api_key"), {
		basic: { username: "{token}", password: "wufoo" },
	})
	assert.deepEqual(await api.readCheck("wufoo", Response.json({ Forms: [] })), {
		ok: true,
		account: null,
	})
	assert.deepEqual(await api.readCheck("wufoo", Response.json({ Users: [] })), {
		ok: false,
		account: null,
	})
	assert.equal(
		api.actionRequest("wufoo", "get_form", { form_hash: "s1afea8b1vk0jf7" }, settings).url,
		"https://fixture.wufoo.com/api/v3/forms/s1afea8b1vk0jf7.json",
	)
	assert.throws(() => api.actionRequest("wufoo", "get_users", {}, settings), /Unknown API action/u)
})

void test("Freshservice and Freshsales use the documented host and key mechanism", async () => {
	const service = { subdomain: "fixture" }
	assert.equal(
		api.checkRequest("freshservice", "api_key", service).url,
		"https://fixture.freshservice.com/api/v2/tickets?per_page=1&page=1",
	)
	assert.deepEqual(api.credentialSend("freshservice", "api_key"), {
		basic: { username: "{key}", password: "X" },
	})
	assert.deepEqual(await api.readCheck("freshservice", Response.json({ tickets: [] })), {
		ok: true,
		account: null,
	})
	assert.equal(
		api.actionRequest("freshservice", "get_ticket", { ticket_id: 12 }, service).url,
		"https://fixture.freshservice.com/api/v2/tickets/12",
	)
	assert.equal(mcp.mcpUrl("freshservice", service), "https://fixture.freshservice.com/mcp")
	assert.equal(mcp.connectors.freshservice.mcp.registration, "dynamic")
	assert.equal(
		mcp
			.credentialHeaders("freshservice", "mcp_agent_key", { key: "fixture-agent-key" })
			.get("authorization"),
		"fixture-agent-key",
	)
	assert.throws(() => mcp.mcpUrl("freshservice", { subdomain: "outside.example" }), /subdomain/u)
	const sales = { crm_host: "fixture.myfreshworks.com" }
	assert.equal(
		api.checkRequest("freshsales", "user_key", sales).url,
		"https://fixture.myfreshworks.com/crm/sales/api/deals/filters",
	)
	assert.deepEqual(api.credentialSend("freshsales", "user_key"), {
		header: "Authorization",
		value: "Token token={token}",
	})
	assert.deepEqual(
		await api.readCheck(
			"freshsales",
			Response.json({
				filters: [{ id: 32, model_class_name: "Deal" }],
			}),
		),
		{ ok: true, account: null },
	)
	assert.deepEqual(
		await api.readCheck(
			"freshsales",
			Response.json({
				filters: [{ id: 32, model_class_name: "Contact" }],
			}),
		),
		{ ok: false, account: null },
	)
	assert.equal(
		api.actionRequest("freshsales", "get_deal", { deal_id: 71 }, sales).url,
		"https://fixture.myfreshworks.com/crm/sales/api/deals/71",
	)
})

void test("Quickbase binds the chosen region, realm, application and table for both reads", async () => {
	const settings = { region: "eu", realm: "fixture", table_id: "btesttable", app_id: "btestapp" }
	const check = api.checkRequest("quickbase", "user_token", settings)
	assert.equal(check.url, "https://api.quickbase.eu/v1/tables/btesttable?appId=btestapp")
	assert.equal(check.headers.get("qb-realm-hostname"), "fixture.quickbase.eu")
	assert.deepEqual(api.credentialSend("quickbase", "user_token"), {
		header: "Authorization",
		value: "QB-USER-TOKEN {token}",
	})
	assert.deepEqual(
		await api.readCheck("quickbase", Response.json({ id: "btesttable", name: "Work queue" })),
		{ ok: true, account: null },
	)
	assert.deepEqual(await api.readCheck("quickbase", Response.json({ name: "Work queue" })), {
		ok: false,
		account: null,
	})
	const action = api.actionRequest(
		"quickbase",
		"get_table_metadata",
		{},
		{ ...settings, region: "com" },
	)
	assert.equal(action.url, "https://api.quickbase.com/v1/tables/btesttable?appId=btestapp")
	assert.equal(action.headers.get("qb-realm-hostname"), "fixture.quickbase.com")
	assert.throws(
		() => api.checkRequest("quickbase", "user_token", { ...settings, realm: "outside.test" }),
		/realm/u,
	)
})

void test("Affinity checks the API-key grant and returns the checked tenant identity", async () => {
	const request = api.checkRequest("affinity", "api_key")
	assert.equal(request.url, "https://api.affinity.co/v2/auth/whoami")
	assert.equal(request.headers.get("x-affinity-api-version"), "2026-09-17")
	const receipt = { grant: { type: "api-key" }, tenant: { id: "fixture" }, user: { id: 24 } }
	assert.deepEqual(await api.readCheck("affinity", Response.json(receipt)), {
		ok: true,
		account: "fixture",
	})
	assert.deepEqual(
		await api.readCheck(
			"affinity",
			Response.json({
				...receipt,
				grant: { type: "oauth" },
			}),
		),
		{ ok: false, account: null },
	)
	assert.equal(
		api.actionRequest("affinity", "get_list_metadata", { list_id: 42 }).url,
		"https://api.affinity.co/v2/lists/42",
	)
	assert.equal(mcp.connectors.affinity.mcp.registration, "client_id_document")
})

void test("GetResponse checks account access and limits the named list read", async () => {
	assert.equal(
		api.checkRequest("getresponse", "api_key").url,
		"https://api.getresponse.com/v3/accounts?fields=accountId",
	)
	assert.deepEqual(await api.readCheck("getresponse", Response.json({ accountId: "fixture" })), {
		ok: true,
		account: "fixture",
	})
	assert.equal(
		api.actionRequest("getresponse", "list_one_contact_list", {}).url,
		"https://api.getresponse.com/v3/campaigns?perPage=1&fields=campaignId%2Cname",
	)
	assert.throws(
		() => api.actionRequest("getresponse", "list_one_contact_list", { perPage: 25 }),
		/Unexpected/u,
	)
	assert.equal(mcp.connectors.getresponse.mcp.registration, "dynamic")
})

void test("Google Books checks an authenticated predefined shelf and reads one volume", async () => {
	const check = api.checkRequest("google-books", "google_oauth")
	assert.equal(check.url, "https://www.googleapis.com/books/v1/mylibrary/bookshelves/0")
	assert.deepEqual(
		await api.readCheck("google-books", Response.json({ kind: "books#bookshelf", id: 0 })),
		{ ok: true, account: null },
	)
	assert.deepEqual(
		await api.readCheck("google-books", Response.json({ kind: "books#volume", id: 0 })),
		{ ok: false, account: null },
	)
	const volume = new URL(
		api.actionRequest("google-books", "get_volume", { volume_id: "zyTCAlFPjgYC" }).url,
	)
	assert.equal(
		volume.origin + volume.pathname,
		"https://www.googleapis.com/books/v1/volumes/zyTCAlFPjgYC",
	)
	assert.deepEqual(Object.fromEntries(volume.searchParams), {
		fields: "kind,id,volumeInfo(title,subtitle,authors,publisher,publishedDate,infoLink)",
	})
	assert.throws(
		() =>
			api.actionRequest("google-books", "get_volume", { volume_id: "fixture", fields: "userInfo" }),
		/Unexpected/u,
	)
})

void test("Copper scopes the credential check to the account and retains the key-owner read", async () => {
	const settings = { user_email: "owner@example.test" }
	const request = api.checkRequest("copper", "api_key", settings)
	assert.equal(request.url, "https://api.copper.com/developer_api/v1/account")
	assert.equal(request.headers.get("x-pw-application"), "developer_api")
	assert.equal(request.headers.get("x-pw-useremail"), settings.user_email)
	assert.deepEqual(api.credentialSend("copper", "api_key"), {
		header: "X-PW-AccessToken",
		value: "{token}",
	})
	assert.throws(() => api.checkRequest("copper", "api_key", { user_email: "owner" }), /user_email/u)
	assert.deepEqual(
		await api.readCheck(
			"copper",
			Response.json({
				id: 42,
				name: "Fixture Co",
				primary_timezone: "America/New_York",
			}),
		),
		{ ok: true, account: "42" },
	)
	assert.deepEqual(
		await api.readCheck("copper", Response.json({ id: 24, email: settings.user_email })),
		{ ok: false, account: null },
	)
	assert.equal(
		api.actionRequest("copper", "get_current_api_user", {}, settings).url,
		"https://api.copper.com/developer_api/v1/users/me",
	)
})

void test("Tapfiliate checks only the configured program without returning an account identity", async () => {
	const settings = { program_id: "fixture-program" }
	const request = api.checkRequest("tapfiliate", "advertiser_key", settings)
	assert.equal(request.url, "https://api.tapfiliate.com/1.6/programs/fixture-program/")
	assert.deepEqual(
		await api.readCheck(
			"tapfiliate",
			Response.json({ id: settings.program_id, status: "archived" }),
		),
		{ ok: true, account: null },
	)
	assert.deepEqual(
		await api.readCheck("tapfiliate", Response.json({ code: 401 }, { status: 401 })),
		{ ok: false, account: null },
	)
	assert.equal(api.actionRequest("tapfiliate", "get_program", {}, settings).url, request.url)
})

void test("Google Business Profile checks the first unfiltered personal account", async () => {
	const source = services.find(({ id }) => id === "google-business-profile")
	const request = api.checkRequest(source, "google_oauth")
	const endpoint = new URL(request.url)
	assert.equal(
		endpoint.origin + endpoint.pathname,
		"https://mybusinessaccountmanagement.googleapis.com/v1/accounts",
	)
	assert.deepEqual(Object.fromEntries(endpoint.searchParams), {
		pageSize: "1",
		fields: "accounts(name,type)",
	})
	assert.equal(api.actionRequest(source, "get_personal_account", {}).url, request.url)
	assert.throws(
		() => api.actionRequest(source, "get_personal_account", { filter: "type=USER_GROUP" }),
		/Unexpected/u,
	)
	const receipt = (name, type) => Response.json({ accounts: [{ name, type }] })
	assert.deepEqual(await api.readCheck(source, receipt("accounts/123", "PERSONAL")), {
		ok: true,
		account: "accounts/123",
	})
	assert.deepEqual(await api.readCheck(source, receipt("accounts/123", "USER_GROUP")), {
		ok: false,
		account: null,
	})
	assert.deepEqual(await api.readCheck(source, receipt(undefined, "PERSONAL")), {
		ok: false,
		account: null,
	})
})

void test("Google catalog reads keep selected resources and request headers fixed", async () => {
	const pubsub = { project: "fixture-project", topic: "sample-topic" }
	const topic = api.checkRequest("google-cloud-pubsub", "api_token", pubsub)
	assert.equal(
		topic.url,
		"https://pubsub.googleapis.com/v1/projects/fixture-project/topics/sample-topic",
	)
	assert.equal(topic.headers.get("x-goog-user-project"), pubsub.project)
	assert.equal(api.actionRequest("google-cloud-pubsub", "get_topic", {}, pubsub).url, topic.url)
	assert.throws(
		() =>
			api.checkRequest("google-cloud-pubsub", "api_token", { ...pubsub, topic: "googInternal" }),
		/topic/u,
	)
	assert.throws(
		() =>
			api.actionRequest(
				"google-cloud-pubsub",
				"get_topic",
				{},
				{ ...pubsub, topic: "topics/other" },
			),
		/topic/u,
	)

	const maps = { place_id: "ChIJj61dQgK6j4AR4GeTYWZsKWw" }
	const place = api.checkRequest("google-maps", "api_key", maps)
	assert.equal(place.url, "https://places.googleapis.com/v1/places/" + maps.place_id)
	assert.equal(place.headers.get("x-goog-fieldmask"), "id")
	assert.equal(place.headers.has("x-goog-api-key"), false)
	assert.equal(
		api.credentialHeaders("google-maps", "api_key", { key: "fixture-key" }).get("x-goog-api-key"),
		"fixture-key",
	)
	assert.deepEqual(
		api.actionDocument("google-maps", maps, { action: "get_place_id" })?.paths[
			"/v1/places/" + maps.place_id
		]?.get?.parameters,
		[
			{
				name: "X-Goog-FieldMask",
				in: "header",
				required: true,
				schema: { type: "string", const: "id" },
			},
		],
	)
	assert.throws(
		() => api.actionRequest("google-maps", "get_place_id", {}, { place_id: "places/other" }),
		/place_id/u,
	)
	assert.deepEqual(await api.readCheck("google-maps", Response.json({ id: maps.place_id })), {
		ok: true,
		account: null,
	})
	assert.deepEqual(await api.readCheck("google-maps", Response.json({ id: "" })), {
		ok: false,
		account: null,
	})

	assert.throws(
		() => api.checkRequest("google-groups", "api_token", { group_id: "alias@example.test" }),
		/group_id/u,
	)
	assert.throws(
		() => api.checkRequest("google-meet", "api_token", { space_id: "abc-mnop-xyz" }),
		/space_id/u,
	)
	assert.deepEqual(await api.readCheck("google-search-console", Response.json({})), {
		ok: true,
		account: null,
	})
})

void test("scoped account reads match their documented hosts and response identities", async () => {
	const helpdesk = { host: "fixture.gorgias.com" }
	assert.equal(
		api.checkRequest("gorgias", "access_token", helpdesk).url,
		"https://fixture.gorgias.com/api/account",
	)
	assert.throws(
		() => api.checkRequest("gorgias", "access_token", { host: "gorgias.com.example.test" }),
		/host/u,
	)
	assert.throws(() => api.checkRequest("gorgias", "access_token", { host: "gorgias.com" }), /host/u)
	assert.deepEqual(
		await api.readCheck(
			"gorgias",
			Response.json({ domain: "fixture", status: { status: "active" } }),
		),
		{
			ok: true,
			account: "fixture",
		},
	)

	const webinar = { organizer: "710161738256079372", webinar: "5620084814059709442" }
	assert.equal(
		api.checkRequest("goto-webinar", "api_token", webinar).url,
		"https://api.getgo.com/G2W/rest/v2/organizers/710161738256079372/webinars/5620084814059709442",
	)
	assert.throws(
		() => api.actionRequest("goto-webinar", "get_webinar", {}, { ...webinar, webinar: "../other" }),
		/webinar/u,
	)

	const demo = api.checkRequest("gusto", "access_token", { deployment: "demo" })
	assert.equal(demo.url, "https://api.gusto-demo.com/v1/token_info")
	assert.equal(demo.headers.get("x-gusto-api-version"), "2026-06-15")
	assert.deepEqual(
		await api.readCheck(
			"gusto",
			Response.json({ scope: "companies:read public", resource_owner: null }),
		),
		{
			ok: true,
			account: null,
		},
	)

	const terraform = api.checkRequest("hcp-terraform", "api_token")
	assert.equal(terraform.url, "https://app.terraform.io/api/v2/account/details")
	assert.equal(terraform.headers.get("content-type"), "application/vnd.api+json")
	assert.deepEqual(
		await api.readCheck(
			"hcp-terraform",
			Response.json({
				data: {
					id: "synthetic-user",
					type: "users",
					relationships: {
						"authenticated-resource": { data: { id: "team-fixture", type: "teams" } },
					},
				},
			}),
		),
		{ ok: true, account: "team-fixture" },
	)
	assert.deepEqual(
		await api.readCheck(
			"hcp-terraform",
			Response.json({
				data: { id: "synthetic-user", type: "users" },
			}),
		),
		{ ok: false, account: null },
	)
})

void test("scoped metadata reads only address the configured resource or the held key", async () => {
	const key = api.checkRequest("heygen", "api_key")
	assert.equal(key.url, "https://api.heygen.com/v3/api_keys/self")
	assert.equal(key.headers.has("x-api-key"), false)
	assert.equal(
		api.credentialHeaders("heygen", "api_key", { key: "fixture-key" }).get("x-api-key"),
		"fixture-key",
	)
	for (const [status, ok] of [
		["active", true],
		["revoked", false],
	]) {
		assert.deepEqual(
			await api.readCheck(
				"heygen",
				Response.json({
					data: { key_id: null, status, scope_mode: "read_only" },
				}),
			),
			{ ok, account: null },
		)
	}

	const list = { list_name: "department" }
	assert.equal(
		api.checkRequest("hibob", "service_user", list).url,
		"https://api.hibob.com/v1/company/named-lists/department?includeArchived=false",
	)
	assert.equal(
		api.actionRequest("hibob", "get_company_list", {}, list).url,
		api.checkRequest("hibob", "service_user", list).url,
	)
	const bob = api.credentialHeaders("hibob", "service_user", {
		user_id: "fixture-id",
		token: "fixture-token",
	})
	assert.equal(
		bob.get("authorization"),
		"Basic " + Buffer.from("fixture-id:fixture-token").toString("base64"),
	)
	assert.throws(
		() =>
			api.checkRequest("hibob", "service_user", { list_name: "department?includeArchived=true" }),
		/list_name/u,
	)

	const sync = { sync_id: "42" }
	const read = api.checkRequest("hightouch", "api_key", sync)
	assert.equal(read.url, "https://api.hightouch.com/api/v1/syncs/42")
	assert.equal(api.actionRequest("hightouch", "get_sync", {}, sync).url, read.url)
	assert.throws(() => api.actionRequest("hightouch", "get_sync", {}, { sync_id: "0" }), /sync_id/u)
	assert.deepEqual(await api.readCheck("hightouch", Response.json({ id: 42, workspaceId: 7 })), {
		ok: true,
		account: null,
	})
	assert.deepEqual(await api.readCheck("hightouch", Response.json({ id: 42 })), {
		ok: false,
		account: null,
	})
})

void test("bounded employee and host checks use only the declared resource and regional credentials", async () => {
	const employee = { employee_id: "00000000-0000-4000-8000-000000000000" }
	const employeeRead = api.checkRequest("culture-amp", "access_token", employee)
	assert.equal(employeeRead.url, "https://api.cultureamp.com/v1/employees/" + employee.employee_id)
	assert.equal(api.actionRequest("culture-amp", "get_employee", {}, employee).url, employeeRead.url)
	assert.throws(
		() => api.checkRequest("culture-amp", "access_token", { employee_id: "../employees" }),
		/employee_id/u,
	)
	assert.deepEqual(
		await api.readCheck("culture-amp", Response.json({ data: { id: employee.employee_id } })),
		{ ok: true, account: null },
	)
	assert.deepEqual(await api.readCheck("culture-amp", Response.json({ data: {} })), {
		ok: false,
		account: null,
	})

	for (const host of [
		"api.crowdstrike.com",
		"api.us-2.crowdstrike.com",
		"api.eu-1.crowdstrike.com",
	]) {
		const settings = { host }
		assert.equal(
			api.checkRequest("crowdstrike", "client", settings).url,
			"https://" + host + "/devices/queries/devices/v1?limit=1",
		)
		assert.equal(
			api.actionRequest("crowdstrike", "list_host_ids", {}, settings).url,
			"https://" + host + "/devices/queries/devices/v1?limit=20",
		)
	}
	const headers = api.credentialHeaders("crowdstrike", "client", { access_token: "fixture-token" })
	assert.equal(headers.get("Authorization"), "Bearer fixture-token")
	assert.throws(
		() => api.checkRequest("crowdstrike", "client", { host: "api.attacker.crowdstrike.com" }),
		/host/u,
	)
	assert.throws(
		() =>
			api.actionRequest(
				"crowdstrike",
				"list_host_ids",
				{ limit: 0 },
				{ host: "api.crowdstrike.com" },
			),
		/Unexpected API action input/u,
	)

	const repository = { namespace: "library", repository: "alpine" }
	assert.equal(
		api.actionRequest("docker-hub", "get_repository", {}, repository).url,
		"https://hub.docker.com/v2/namespaces/library/repositories/alpine",
	)
	assert.equal(
		api.actionRequest(
			"docker-hub",
			"get_repository",
			{},
			{ ...repository, repository: "a".repeat(255) },
		).url,
		"https://hub.docker.com/v2/namespaces/library/repositories/" + "a".repeat(255),
	)
	for (const name of ["..", "a", "a.b", "a".repeat(256)]) {
		assert.throws(
			() =>
				api.actionRequest("docker-hub", "get_repository", {}, { ...repository, repository: name }),
			/repository/u,
		)
	}
})

void test("administration and localization credential checks use bounded reads and verify the principal", async () => {
	const vault = api.checkRequest("hashicorp-vault", "service_token", { host: "vault.vendor.com" })
	assert.equal(vault.url, "https://vault.vendor.com/v1/auth/token/lookup-self")
	assert.equal(vault.headers.has("X-Vault-Token"), false)
	assert.equal(
		api
			.credentialHeaders("hashicorp-vault", "service_token", { token: "fixture" })
			.get("X-Vault-Token"),
		"fixture",
	)
	assert.deepEqual(
		await api.readCheck(
			"hashicorp-vault",
			Response.json({
				data: {
					id: "fixture-held-token",
					policies: ["default"],
				},
			}),
		),
		{ ok: true, account: null },
	)
	assert.equal(api.actionDocument("hashicorp-vault"), null)

	const jenkins = api.checkRequest("jenkins", "api_token", { host: "ci.vendor.com" })
	assert.equal(new URL(jenkins.url).pathname, "/whoAmI/api/json")
	assert.equal(new URL(jenkins.url).searchParams.get("tree"), "name,authenticated,anonymous")
	for (const [anonymous, expected] of [
		[false, "fixture-user"],
		[true, null],
	]) {
		assert.deepEqual(
			await api.readCheck(
				"jenkins",
				Response.json({ name: "fixture-user", authenticated: true, anonymous }),
			),
			{ ok: !anonymous, account: expected },
		)
	}
	assert.throws(
		() => api.checkRequest("jenkins", "api_token", { host: "ci.vendor.com/jobs" }),
		/host/u,
	)

	const hotjar = api.checkRequest("hotjar", "client", { site_id: "12345" })
	assert.equal(
		hotjar.url,
		"https://api.hotjar.io/v1/sites/12345/surveys?limit=1&with_questions=false",
	)
	assert.deepEqual(await api.readCheck("hotjar", Response.json({ results: [] })), {
		ok: true,
		account: null,
	})
	assert.throws(() => api.checkRequest("hotjar", "client", { site_id: "all" }), /site_id/u)

	const project = "1234567890.12345678"
	const lokalise = api.checkRequest("lokalise", "api_token", { project_id: project })
	assert.equal(lokalise.url, `https://api.lokalise.com/api2/projects/${project}`)
	assert.deepEqual(
		await api.readCheck("lokalise", Response.json({ project_id: project, team_id: 7 })),
		{ ok: true, account: null },
	)
	assert.deepEqual(await api.readCheck("lokalise", Response.json({ id: project })), {
		ok: false,
		account: null,
	})
	assert.throws(
		() => api.checkRequest("lokalise", "api_token", { project_id: `${project}:branch` }),
		/project_id/u,
	)
})

void test("tenant credential checks read only one selected record on the configured origin", async () => {
	const jamf = { tenant: "test-tenant", building_id: "42" }
	assert.equal(
		api.checkRequest("jamf", "client", jamf).url,
		"https://test-tenant.jamfcloud.com/api/v1/buildings/42",
	)
	assert.throws(
		() => api.checkRequest("jamf", "client", { ...jamf, tenant: "different.example" }),
		/tenant/u,
	)
	assert.deepEqual(await api.readCheck("jamf", Response.json({ name: "Building" })), {
		ok: true,
		account: null,
	})

	const group = { region: "in", group_id: "507f1f77bcf86cd799439011" }
	assert.equal(
		api.checkRequest("jumpcloud", "api_key", group).url,
		`https://console.in.jumpcloud.com/api/v2/usergroups/${group.group_id}`,
	)
	assert.equal(
		api.credentialHeaders("jumpcloud", "api_key", { token: "fixture" }).get("X-Api-Key"),
		"fixture",
	)
	assert.deepEqual(await api.readCheck("jumpcloud", Response.json({ id: group.group_id })), {
		ok: true,
		account: null,
	})
	assert.deepEqual(await api.readCheck("jumpcloud", Response.json({ name: "Fixture" })), {
		ok: false,
		account: null,
	})

	const workspace = "00000000-0000-4000-8000-000000000001"
	const project = {
		region: "eu",
		project_id: "00000000-0000-4000-8000-000000000000",
		workspace_id: workspace,
	}
	const langsmith = api.checkRequest("langsmith", "workspace_key", project)
	assert.equal(
		langsmith.url,
		`https://eu.api.smith.langchain.com/api/v2/sessions/${project.project_id}?include_stats=false`,
	)
	assert.equal(langsmith.headers.get("X-Tenant-Id"), workspace)
	assert.equal(
		api.actionRequest("langsmith", "get_tracing_project", {}, project).headers.get("X-Tenant-Id"),
		workspace,
	)
	assert.equal(
		api.credentialHeaders("langsmith", "workspace_key", { token: "fixture" }).get("X-API-Key"),
		"fixture",
	)
	assert.throws(
		() => api.checkRequest("langsmith", "workspace_key", { ...project, workspace_id: "invalid" }),
		/workspace_id/u,
	)
	assert.deepEqual(
		await api.readCheck(
			"langsmith",
			Response.json({ id: project.project_id, tenant_id: workspace, type: "PROJECT" }),
		),
		{ ok: true, account: null },
	)

	assert.equal(
		api.checkRequest("lattice", "api_key", { department_id: "fixture-department" }).url,
		"https://api.latticehq.com/v1/department/fixture-department",
	)
	assert.deepEqual(
		await api.readCheck("lattice", Response.json({ id: "fixture-department", name: "Fixture" })),
		{ ok: true, account: null },
	)
})

void test("member and merchant checks read only the authorized profile, site, or order", async () => {
	assert.equal(
		api.checkRequest("hootsuite", "access_token").url,
		"https://platform.hootsuite.com/v1/me",
	)
	assert.deepEqual(
		await api.readCheck("hootsuite", Response.json({ data: { fullName: "Fixture Member" } })),
		{ ok: true, account: null },
	)
	assert.deepEqual(
		await api.readCheck("hootsuite", Response.json({ fullName: "Unexpected envelope" })),
		{ ok: false, account: null },
	)

	const site = { site_id: "123" }
	const kajabi = api.checkRequest("kajabi", "client", site)
	assert.equal(kajabi.url, "https://api.kajabi.com/v1/sites/123?fields%5Bsites%5D=title")
	assert.equal(kajabi.headers.get("accept"), "application/vnd.api+json")
	assert.deepEqual(
		await api.readCheck(
			"kajabi",
			new Response(
				JSON.stringify({
					data: { id: "123", type: "sites", attributes: { title: "Fixture Training" } },
				}),
				{ headers: { "content-type": "application/vnd.api+json" } },
			),
		),
		{ ok: true, account: null },
	)

	assert.equal(
		api.checkRequest("keap", "access_token").url,
		"https://api.keap.com/crm/rest/v2/businessProfile",
	)
	assert.equal(
		api.credentialHeaders("keap", "access_token", { token: "fixture" }).get("Authorization"),
		"Bearer fixture",
	)
	assert.deepEqual(await api.readCheck("keap", Response.json({ name: "Fixture Shop" })), {
		ok: true,
		account: null,
	})

	const order = { region: "oceania_playground", order_id: "00000000-0000-4000-8000-000000000000" }
	const klarna = api.checkRequest("klarna", "api_key", order)
	assert.equal(
		klarna.url,
		`https://api-oc.playground.klarna.com/ordermanagement/v1/orders/${order.order_id}`,
	)
	assert.equal(klarna.redirect, "manual")
	assert.equal(
		api.credentialHeaders("klarna", "api_key", { token: "fixture" }).get("Authorization"),
		"Basic fixture",
	)
	assert.throws(
		() => api.checkRequest("klarna", "api_key", { ...order, region: "other" }),
		/region/u,
	)
	assert.throws(
		() => api.checkRequest("klarna", "api_key", { ...order, order_id: "../orders" }),
		/order_id/u,
	)
	assert.deepEqual(
		await api.readCheck("klarna", Response.json({ order_id: order.order_id, status: "CAPTURED" })),
		{ ok: true, account: null },
	)
	assert.deepEqual(await api.readCheck("klarna", Response.json({ status: "CAPTURED" })), {
		ok: false,
		account: null,
	})
})

void test("account and profile checks verify their receipts and index stats stay scoped", async () => {
	const lucid = api.checkRequest("lucid", "api_key")
	assert.equal(lucid.url, "https://api.lucid.co/v1/accounts/me")
	assert.equal(lucid.headers.get("Lucid-Api-Version"), "1")
	assert.deepEqual(await api.readCheck("lucid", Response.json({ id: 42, name: null })), {
		ok: true,
		account: null,
	})

	const profile = { profile_id: "pfl_fixture" }
	const mollie = api.checkRequest("mollie", "sign_in", profile)
	assert.equal(mollie.url, "https://api.mollie.com/v2/profiles/pfl_fixture")
	assert.equal(api.actionRequest("mollie", "get_profile", {}, profile).url, mollie.url)
	assert.throws(() => api.checkRequest("mollie", "sign_in", { profile_id: "me" }), /profile_id/u)
	assert.throws(
		() => api.checkRequest("mollie", "sign_in", { profile_id: `pfl_${"a".repeat(29)}` }),
		/profile_id/u,
	)
	assert.deepEqual(
		await api.readCheck(
			"mollie",
			Response.json({ resource: "profile", id: "pfl_fixture", name: "Fixture" }),
		),
		{ ok: true, account: null },
	)
	assert.deepEqual(
		await api.readCheck(
			"mollie",
			Response.json({ resource: "payment", id: "tr_fixture", name: "Fixture" }),
		),
		{ ok: false, account: null },
	)

	const settings = { host: "search.example.com", index_uid: "fixture_index" }
	assert.equal(
		api.actionRequest("meilisearch", "get_index_stats", {}, settings).url,
		"https://search.example.com/indexes/fixture_index/stats",
	)
	assert.equal(
		api.credentialHeaders("meilisearch", "api_key", { token: "fixture" }).get("authorization"),
		"Bearer fixture",
	)
	assert.throws(
		() =>
			api.actionRequest("meilisearch", "get_index_stats", {}, { ...settings, host: "127.0.0.1" }),
		/host/u,
	)
	assert.throws(
		() =>
			api.actionRequest(
				"meilisearch",
				"get_index_stats",
				{},
				{ ...settings, index_uid: "../other" },
			),
		/index_uid/u,
	)
})

void test("documented read bodies use validated catalog settings and preserve literal JSON", async () => {
	const draft = structuredClone(services.find((service) => service.id === "livechat"))
	draft.reference.settings = [
		{ id: "agent_id", label: "Agent ID", pattern: String.raw`^[a-z]+@example\.com$` },
	]
	draft.reference.surfaces.api.check = {
		request: "POST /get_agent",
		body: { literal: "{agent_id}" },
		body_settings: { id: "agent_id" },
	}
	const source = defineService(draft)
	const request = api.checkRequest(source, "agent_pat", { agent_id: "smith@example.com" })
	assert.equal(request.headers.get("content-type"), "application/json")
	assert.deepEqual(await request.json(), { literal: "{agent_id}", id: "smith@example.com" })
	assert.throws(() => api.checkRequest(source, "agent_pat", {}), /Missing setting: agent_id/u)
	assert.throws(
		() => api.checkRequest(source, "agent_pat", { agent_id: "wrong" }),
		/Invalid setting: agent_id/u,
	)
	for (const invalid of [
		{ body_settings: {} },
		{ body_settings: { id: "unknown" } },
		{ body_settings: { constructor: "agent_id" } },
		{ body_settings: { literal: "agent_id" } },
		{ body_credential: { field: "id", credential: "agent_pat" } },
		{ request: "GET /get_agent", body: undefined },
	]) {
		const invalidDraft = structuredClone(draft)
		Object.assign(invalidDraft.reference.surfaces.api.check, invalid)
		assert.throws(() => defineService(invalidDraft), /check\.body_settings/u)
	}
	const secretDraft = structuredClone(draft)
	secretDraft.reference.settings[0].secret = true
	assert.throws(() => defineService(secretDraft), /non-secret setting/u)
	assert.throws(
		() => api.checkRequest(secretDraft, "agent_pat", { agent_id: "smith@example.com" }),
		/Invalid API credential check body setting/u,
	)
})

void test("compound credentials keep their documented Basic attachment", () => {
	assert.equal(
		api
			.credentialHeaders("livechat", "agent_pat", { account_id: "account", token: "fixture" })
			.get("Authorization"),
		"Basic YWNjb3VudDpmaXh0dXJl",
	)
})

void test("the catalog advertises standalone credential setup when no tool setup exposes it", () => {
	const eligible = catalog.filter(({ id, apiTools, namedApiActions, configuredApiActions }) => {
		if (apiTools === true || namedApiActions === true || configuredApiActions !== undefined) {
			return false
		}
		const setup = api.apiSetup(id)
		return (
			setup?.credentials.some(
				({ id: credential }) => api.bodyCredentialCheckField(id, credential) === null,
			) === true
		)
	})
	assert.ok(eligible.length > 0)
	assert.deepEqual(
		catalog.filter((entry) => entry.standaloneApiCheck === true).map((entry) => entry.id),
		eligible.map((entry) => entry.id),
	)
})

void test("an anonymous denial requirement is fail closed and limited to credential-free GETs", async () => {
	const fixture = services.find(
		(service) =>
			service.reference.surfaces.api?.check?.examples?.some(
				(example) => example.request.method === "GET" && example.request.headers === undefined,
			) && service.reference.surfaces.api.headers === undefined,
	)
	assert.ok(fixture)
	const draft = structuredClone(fixture)
	const check = draft.reference.surfaces.api.check
	const sample = check.examples.find((example) => example.request.method === "GET")
	const protectedDefinition = defineService({
		...draft,
		reference: {
			...draft.reference,
			surfaces: {
				...draft.reference.surfaces,
				api: {
					...draft.reference.surfaces.api,
					check: { ...check, require_anonymous_denial: true },
				},
			},
		},
	})
	assert.deepEqual(api.anonymousCheckDenialStatuses(protectedDefinition), [401, 403])
	assert.equal(api.anonymousCheckDenialStatuses(fixture), null)
	for (const status of [undefined, 200, 204, 302, 404, 429, 500]) {
		assert.deepEqual(
			await api.readCheck(protectedDefinition, Response.json(sample.response.body), status),
			{ ok: false, account: null },
		)
	}
	for (const status of [401, 403]) {
		assert.deepEqual(
			await api.readCheck(protectedDefinition, Response.json(sample.response.body), status),
			{ ok: true, account: sample.response.account },
		)
		assert.deepEqual(await api.readCheck(protectedDefinition, Response.json({}), status), {
			ok: false,
			account: null,
		})
	}
	for (const invalid of [
		{ headers: { Authorization: "fixture" } },
		{ accepts: [{ credential: sample.credential, send: { path: "/token{token}" } }] },
		{ check: { ...check, request: "POST /identity", require_anonymous_denial: true } },
		{ check: { ...check, require_anonymous_denial: "true" } },
	]) {
		const invalidDraft = structuredClone(protectedDefinition)
		Object.assign(invalidDraft.reference.surfaces.api, invalid)
		assert.throws(() => defineService(invalidDraft), /check\.require_anonymous_denial/u)
	}
})

void test("masked resources require an explicit 404 policy and a matching protected receipt", async () => {
	const draft = structuredClone(services.find((service) => service.id === "meilisearch"))
	const check = draft.reference.surfaces.api.check
	check.require_anonymous_denial = "include_not_found"
	assert.throws(() => defineService(draft), /require_anonymous_denial/u)
	check.expect = { visibility: "private" }
	const definition = defineService(draft)
	assert.deepEqual(api.anonymousCheckDenialStatuses(definition), [401, 403, 404])

	const ordinary = { numberOfDocuments: 0, isIndexing: false, fieldDistribution: {} }
	assert.deepEqual(await api.readCheck(definition, Response.json(ordinary), 404), {
		ok: false,
		account: null,
	})
	for (const status of [undefined, 200, 302, 429, 500]) {
		assert.deepEqual(
			await api.readCheck(
				definition,
				Response.json({ ...ordinary, visibility: "private" }),
				status,
			),
			{ ok: false, account: null },
		)
	}
	assert.deepEqual(
		await api.readCheck(definition, Response.json({ ...ordinary, visibility: "private" }), 404),
		{ ok: true, account: null },
	)
	for (const expect of [{}, { visibility: {} }, { visibility: [] }]) {
		assert.throws(
			() =>
				defineService({
					...draft,
					reference: {
						...draft.reference,
						surfaces: { api: { ...draft.reference.surfaces.api, check: { ...check, expect } } },
					},
				}),
			/require_anonymous_denial/u,
		)
	}
})

void test("API credential checks follow their YAML examples", async () => {
	const examples = services.flatMap((definition) =>
		(definition.reference.surfaces.api?.check?.examples ?? []).map((example) => ({
			definition,
			example,
		})),
	)
	assert.ok(examples.length > 0, "No API credential check examples were loaded")
	for (const { definition, example } of examples) {
		const {
			credential,
			settings,
			credential_values,
			request,
			auth_headers,
			setup_credentials,
			response,
			action,
			denied_status = 401,
			refused_responses = [],
			rejected_settings = [],
		} = example
		const { id } = definition
		assert.equal(Object.hasOwn(apiPlans[id].api.check, "examples"), false, id)
		for (const source of [id, definition]) {
			const anonymousStatuses = api.anonymousCheckDenialStatuses(source)
			assert.deepEqual(
				api.apiSetup(source).credentials.map(({ id: option }) => option),
				setup_credentials ?? [credential],
				id,
			)
			for (const { setting, value } of rejected_settings) {
				assert.throws(
					() => api.checkRequest(source, credential, { ...settings, [setting]: value }),
					(error) => error instanceof Error && error.message.includes(setting),
					`${id}.${setting}: expected to reject ${value}`,
				)
			}
			const bodyField = api.bodyCredentialCheckField(source, credential)
			if (bodyField !== null) {
				assert.throws(
					() => api.checkRequest(source, credential, settings),
					/body credential check/u,
					id,
				)
			}
			const check = api.checkRequest(
				source,
				credential,
				settings,
				bodyField === null ? undefined : Object.values(credential_values)[0],
			)
			assert.equal(check.url, request.url, id)
			assert.equal(check.method, request.method, id)
			assert.equal(check.redirect, "manual", id)
			const expectedAuthHeaders = new Headers(auth_headers)
			assert.deepEqual(
				[...api.credentialHeaders(source, credential, credential_values)],
				[...expectedAuthHeaders],
				id,
			)
			assert.equal(check.headers.has("Authorization"), false, id)
			for (const header of expectedAuthHeaders.keys()) {
				assert.equal(check.headers.has(header), false, id)
			}
			for (const [header, value] of Object.entries(request.headers ?? {})) {
				assert.equal(check.headers.get(header), value, id)
			}
			if (request.body === undefined) {
				assert.equal(check.body, null, id)
			} else {
				assert.deepEqual(await check.json(), request.body, id)
			}

			if (action !== undefined) {
				const named = api.actionRequest(source, action, {}, settings)
				assert.equal(named.url, request.url, id)
				assert.equal(named.method, request.method, id)
				assert.equal(named.redirect, "manual", id)
				for (const header of expectedAuthHeaders.keys()) {
					assert.equal(named.headers.has(header), false, id)
				}
				assert.throws(
					() => api.actionRequest(source, action, { url: "https://other.example/" }, settings),
					/Unexpected API action input/u,
					id,
				)
			}
			for (const anonymousStatus of anonymousStatuses ?? [undefined]) {
				assert.deepEqual(
					await api.readCheck(source, Response.json(response.body), anonymousStatus),
					{
						ok: true,
						account: response.account,
					},
					id,
				)
				for (const body of [
					Response.json({}),
					Response.json(response.body, { status: denied_status }),
					...refused_responses.map((payload) => Response.json(payload)),
				]) {
					assert.deepEqual(
						await api.readCheck(source, body, anonymousStatus),
						{ ok: false, account: null },
						id,
					)
				}
			}
		}
	}
})

void test("bodyless DELETE actions require explicit selection, documented responses and path or query inputs", () => {
	/** @type {ServiceDefinition} */
	const source = {
		format: 1,
		id: "fixture",
		name: "Fixture",
		reference: {
			domain: "example.test",
			categories: [],
			sources: {},
			credentials: {},
			surfaces: {
				api: {
					type: "actions",
					base_url: "https://api.example.test",
					actions: [
						{
							name: "erase",
							request: "DELETE /entries/{id}",
							success_status: 204,
							summary: "Remove an entry.",
							input: { confirmation: { type: "string", in: "query", required: true } },
						},
					],
				},
			},
		},
	}
	const selection = { action: "erase" }
	assert.equal(api.actionDocument(source), null)
	const selected = api.actionDocument(source, {}, selection)
	assert.deepEqual(selected?.paths["/entries/{id}"]?.delete?.responses, {
		204: { description: "Successful response" },
	})
	assert.equal(selected?.paths["/entries/{id}"]?.delete?.requestBody, undefined)
	const request = api.actionRequest(source, "erase", { id: "fixture", confirmation: "yes" })
	assert.equal(request.url, "https://api.example.test/entries/fixture?confirmation=yes")
	assert.equal(request.body, null)

	const surface = source.reference.surfaces.api
	assert.ok(surface?.actions?.[0])
	const [action] = surface.actions
	/** @type {NonNullable<typeof surface.actions>} */
	const variants = [
		{ ...action, success_status: undefined },
		{ ...action, response_media_type: "application/json" },
		{ ...action, request_media_type: "application/json" },
		{ ...action, input: { confirmation: { type: "string" } } },
		{ ...action, input: { confirmation: { type: "string", in: "body" } } },
	]
	for (const changed of variants) {
		assert.equal(
			api.actionDocument(
				{
					...source,
					reference: { ...source.reference, surfaces: { api: { ...surface, actions: [changed] } } },
				},
				{},
				selection,
			),
			null,
		)
	}
})

void test("named API actions follow their YAML examples", async () => {
	const examples = services.flatMap((definition) =>
		(definition.reference.surfaces.api?.actions ?? []).flatMap((action) =>
			(action.examples ?? []).map((example) => ({ definition, action, example })),
		),
	)
	assert.ok(examples.length > 0, "No named API action examples were loaded")
	for (const {
		definition,
		action: { name },
		example,
	} of examples) {
		const { input, settings, request, rejected_inputs = [], operation } = example
		const { id } = definition
		const label = `${id}.${name}`
		const compiled = apiPlans[id].api.actions.find((action) => action.name === name)
		assert.equal(Object.hasOwn(compiled, "examples"), false, label)
		for (const source of [id, definition]) {
			const actual = api.actionRequest(source, name, input, settings)
			assert.equal(actual.url, request.url, label)
			assert.equal(actual.method, request.method, label)
			assert.equal(actual.redirect, "manual", label)
			assert.deepEqual([...actual.headers], [...new Headers(request.headers)], label)
			if (request.body === undefined) {
				assert.equal(actual.body, null, label)
			} else if (typeof request.body === "string") {
				assert.equal(await actual.text(), request.body, label)
			} else {
				assert.deepEqual(await actual.json(), request.body, label)
			}
			for (const denied of [{ ...input, fixture_undeclared: "unexpected" }, ...rejected_inputs]) {
				assert.throws(
					() => api.actionRequest(source, name, denied, settings),
					/API (?:action|path) input/u,
					label,
				)
			}
			if (operation !== undefined) {
				const selected = api.actionDocument(source, settings, { action: name })
				assert.ok(selected, label)
				assert.deepEqual(Object.keys(selected.paths), [operation.path], label)
				const projected = selected.paths[operation.path][request.method.toLowerCase()]
				assert.equal(projected.operationId, name, label)
				assert.deepEqual(
					projected.responses[operation.status].content,
					operation.status === 202 || operation.status === 204
						? undefined
						: { [operation.media_type]: {} },
					label,
				)
				if (request.method === "DELETE" && request.body === undefined) {
					assert.equal(projected.requestBody, undefined, label)
				}
			}
		}
	}
})

void test("the YAML schema rejects misconfigured API check evidence", () => {
	const fixture = services.find(
		(service) => service.reference.surfaces.api?.check?.examples?.length,
	)
	assert.ok(fixture)
	for (const [edit, expected] of [
		/** @type {const} */ ([
			(example) => {
				example.credential = "fixture-unknown"
			},
			/examples\.0\.credential/u,
		]),
		/** @type {const} */ ([
			(example) => {
				example.request.url = "https://user:password@example.com/"
			},
			/examples\.0\.request/u,
		]),
		/** @type {const} */ ([
			(example) => {
				delete example.response.account
			},
			/examples\.0\.response/u,
		]),
		/** @type {const} */ ([
			(example) => {
				example.denied_status = 200
			},
			/examples\.0\.response/u,
		]),
		/** @type {const} */ ([
			(example) => {
				example.action = "missing-action"
			},
			/examples\.0\.action/u,
		]),
		/** @type {const} */ ([
			(example) => {
				example.rejected_settings = [{ setting: "host" }]
			},
			/examples\.0\.rejected_settings/u,
		]),
	]) {
		const draft = structuredClone(fixture)
		edit(draft.reference.surfaces.api.check.examples[0])
		assert.throws(() => defineService(draft), expected)
	}
})

void test("a linked document can declare the default operations used for import", () => {
	const definition = {
		format: /** @type {const} */ (1),
		id: "fixture-documents",
		name: "Fixture documents",
		reference: {
			domain: "example.com",
			categories: ["documents"],
			sources: {},
			credentials: {},
			surfaces: {
				api: {
					type: /** @type {const} */ ("openapi"),
					base_url: "https://api.example.com",
					description: "https://api.example.com/openapi.json",
					document_operations: ["list_items", "_2_get_item"],
				},
			},
		},
	}
	const spec = definition.reference.surfaces.api
	const grant = defineService(definition)
	assert.deepEqual(api.apiSetup(grant)?.documentOperations, spec.document_operations)
	assert.equal(api.apiSetup(grant)?.documentResponseSchemas, undefined)
	const withoutResponses = structuredClone(definition)
	Object.assign(withoutResponses.reference.surfaces.api, { document_response_schemas: false })
	assert.equal(api.apiSetup(defineService(withoutResponses))?.documentResponseSchemas, false)
	const pathItem = { path: "/items", openapi: "3.1.1" }
	const declared = structuredClone(definition)
	Object.assign(declared.reference.surfaces.api, {
		document_path_item: pathItem,
		document_omit_query_parameters: ["legacy"],
	})
	const setup = api.apiSetup(defineService(declared))
	assert.deepEqual(setup?.documentPathItem, pathItem)
	assert.deepEqual(setup?.documentOmitQueryParameters, ["legacy"])
	for (const options of [
		{ document_path_item: { path: "/items?bad", openapi: "3.1.1" } },
		{ document_path_item: { path: "/items", openapi: "2.0" } },
		{ document_path_item: pathItem, document_operations: undefined },
		{ document_omit_query_parameters: ["legacy", "legacy"] },
		{ document_omit_query_parameters: ["legacy"], document_operations: undefined },
	]) {
		const copy = structuredClone(definition)
		Object.assign(copy.reference.surfaces.api, options)
		assert.throws(() => defineService(copy), /document_(path_item|omit_query_parameters)/u)
	}
	for (const options of [
		{ document_response_schemas: true },
		{ document_response_schemas: false, document_operations: undefined },
	]) {
		const copy = structuredClone(definition)
		Object.assign(copy.reference.surfaces.api, options)
		assert.throws(() => defineService(copy), /document_response_schemas/u)
	}
	for (const options of [
		{ document_operations: [] },
		{ document_operations: ["list_items", "list_items"] },
		{ document_operations: ["invalid/id"] },
		{ document_operations: ["a".repeat(65)] },
		{ document_operations: Array.from({ length: 257 }, (_, i) => "item_" + i) },
		{ description: undefined },
		{ description: "https://api.example.com/openapi.json?expanded" },
		{ type: "actions" },
	]) {
		const copy = structuredClone(definition)
		Object.assign(copy.reference.surfaces.api, options)
		assert.throws(() => defineService(copy), /document_operations/u)
	}
})
