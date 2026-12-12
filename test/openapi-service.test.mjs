import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import {
	apiRequest,
	checkRequest,
	credentialHeaders,
	credentialQuery,
	fromOpenApi,
	openApi,
} from "@checkfu/integrations/api"
import { allowedHosts, validateDefinition } from "@checkfu/integrations/validate"
import { integrationUrl } from "../dist/templates.js"

const fixture = (name) =>
	JSON.parse(readFileSync(new URL(`./fixtures/openapi/${name}.json`, import.meta.url), "utf8"))

const document = (securitySchemes, extra = {}) => ({
	openapi: "3.1.0",
	info: { title: "Sample API" },
	servers: [{ url: "https://api.sample-vendor.com/v1" }],
	components: { securitySchemes },
	...extra,
})

const read = (securitySchemes, extra) => {
	const result = fromOpenApi(document(securitySchemes, extra))
	assert.notEqual(result, null)
	return result
}

/** @returns {any} */
const mutable = (value) => structuredClone(value)

const apiOf = (result) => result.definition.reference.surfaces.api
const secretKey = {
	type: "secret",
	label: "API key",
	fields: [{ id: "token", label: "API key", secret: true }],
}

// https://spec.openapis.org/oas/v3.1.0#security-scheme-object-examples
void test("the security scheme examples of the OpenAPI 3.1 specification become sign-ins", () => {
	const result = read({
		basic: { type: "http", scheme: "basic" },
		key: { type: "apiKey", name: "api-key", in: "header" },
		jwt: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
		implicit: {
			type: "oauth2",
			flows: {
				implicit: {
					authorizationUrl: "https://example.com/api/oauth/dialog",
					scopes: { "write:pets": "modify pets in your account", "read:pets": "read your pets" },
				},
			},
		},
	})
	assert.deepEqual(result.definition.reference.credentials, {
		basic: {
			type: "secret",
			label: "User name and password",
			fields: [
				{ id: "username", label: "User name", secret: false },
				{ id: "password", label: "Password", secret: true },
			],
		},
		key: secretKey,
		jwt: {
			type: "secret",
			label: "Bearer token",
			fields: [{ id: "token", label: "Token", secret: true }],
		},
	})
	assert.deepEqual(apiOf(result).accepts, [
		{ credential: "basic", send: { basic: { username: "{username}", password: "{password}" } } },
		{ credential: "key", send: { header: "api-key", value: "{token}" } },
		{ credential: "jwt", send: { header: "Authorization", value: "Bearer {token}" } },
	])
	assert.deepEqual(result.unsupported, [
		{ scheme: "implicit", reason: "OAuth with only the implicit flow" },
	])
})

// https://swagger.io/specification/v2/#security-definitions-object-example
void test("the Swagger 2 security definitions example keeps the key and reports the implicit flow", () => {
	const result = fromOpenApi({
		swagger: "2.0",
		info: { title: "Swagger Petstore" },
		host: "petstore.swagger.io",
		basePath: "/v2",
		schemes: ["https"],
		securityDefinitions: {
			api_key: { type: "apiKey", name: "api_key", in: "header" },
			petstore_auth: {
				type: "oauth2",
				authorizationUrl: "http://swagger.io/api/oauth/dialog",
				flow: "implicit",
				scopes: { "write:pets": "modify pets in your account", "read:pets": "read your pets" },
			},
		},
	})
	assert.equal(apiOf(result).base_url, "https://petstore.swagger.io/v2")
	assert.equal(result.definition.id, "petstore-swagger-io")
	assert.deepEqual(apiOf(result).accepts, [
		{ credential: "api_key", send: { header: "api_key", value: "{token}" } },
	])
	assert.deepEqual(result.unsupported, [
		{ scheme: "petstore_auth", reason: "OAuth with only the implicit flow" },
	])
})

void test("an API key in a query parameter uses the query placement", () => {
	const result = read({ ApiKeyAuth: { type: "apiKey", in: "query", name: "api_key" } })
	assert.deepEqual(result.definition.reference.credentials, { api_key_auth: secretKey })
	assert.deepEqual(apiOf(result).accepts, [
		{ credential: "api_key_auth", send: { query: "api_key" } },
	])
	assert.deepEqual(credentialQuery(result.definition, "api_key_auth", { token: "sample-key" }), [
		"api_key",
		"sample-key",
	])
	assert.deepEqual(
		[...credentialHeaders(result.definition, "api_key_auth", { token: "sample-key" })],
		[],
	)
})

void test("unsafe API key locations are listed, not expressed", () => {
	const result = read({
		cookie: { type: "apiKey", in: "cookie", name: "session" },
		host: { type: "apiKey", in: "header", name: "Host" },
		length: { type: "apiKey", in: "header", name: "Content-Length" },
		encoding: { type: "apiKey", in: "header", name: "transfer-encoding" },
		connection: { type: "apiKey", in: "header", name: "Connection" },
		cookieHeader: { type: "apiKey", in: "header", name: "Cookie" },
		spaced: { type: "apiKey", in: "header", name: "X Key" },
		split: { type: "apiKey", in: "header", name: "X-Key\r\nX-Other" },
		query: { type: "apiKey", in: "query", name: "key&admin=1" },
		nowhere: { type: "apiKey", name: "key" },
		digest: { type: "http", scheme: "digest" },
		tls: { type: "mutualTLS" },
		other: { type: "saml" },
	})
	assert.deepEqual(result.definition.reference.credentials, {})
	assert.deepEqual(apiOf(result).accepts, [])
	assert.equal(result.unsupported.length, 13)
	assert.equal(result.unsupported[0].reason, "an API key in a cookie")
})

void test("an authorization code flow becomes an OAuth credential", () => {
	/** @type {any} */
	const flows = {
		implicit: { authorizationUrl: "https://example.com/api/oauth/dialog", scopes: {} },
		authorizationCode: {
			authorizationUrl: "https://example.com/api/oauth/dialog",
			tokenUrl: "https://example.com/api/oauth/token",
			refreshUrl: "https://example.com/api/oauth/refresh",
			scopes: { "write:pets": "modify pets in your account", "read:pets": "read your pets" },
		},
	}
	const result = read({ petstore: { type: "oauth2", flows } })
	assert.deepEqual(result.definition.reference.credentials, {
		petstore: {
			type: "oauth",
			label: "OAuth",
			authorization_url: "https://example.com/api/oauth/dialog",
			token_url: "https://example.com/api/oauth/token",
			scopes: ["write:pets", "read:pets"],
			refresh: { url: "https://example.com/api/oauth/refresh" },
		},
	})
	assert.deepEqual(apiOf(result).accepts, [{ credential: "petstore" }])
	assert.deepEqual(result.unsupported, [])

	flows.authorizationCode.refreshUrl = flows.authorizationCode.tokenUrl
	assert.equal(
		"refresh" in
			read({ petstore: { type: "oauth2", flows } }).definition.reference.credentials.petstore,
		false,
	)

	const scopes = Object.fromEntries(
		Array.from({ length: 500 }, (_, index) => [`scope:${index}`, ""]),
	)
	scopes["x".repeat(257)] = ""
	scopes["two words"] = ""
	flows.authorizationCode.scopes = { ["y".repeat(257)]: "", "two words": "", ...scopes }
	const kept = mutable(read({ petstore: { type: "oauth2", flows } }).definition).reference
		.credentials.petstore
	assert.equal(kept.scopes.length, 200)
	assert.equal(kept.scopes[0], "scope:0")

	for (const [field, value] of [
		["authorizationUrl", "http://example.com/dialog"],
		["tokenUrl", "https://127.0.0.1/token"],
		["tokenUrl", "https://user:pass@example.com/token"],
		["tokenUrl", "https://example.com/token#fragment"],
		["tokenUrl", "/oauth/token"],
		["refreshUrl", "https://auth.internal/refresh"],
	]) {
		const broken = { authorizationCode: { ...flows.authorizationCode, [field]: value } }
		const refused = read({ petstore: { type: "oauth2", flows: broken } })
		assert.deepEqual(refused.definition.reference.credentials, {}, `${field} ${value}`)
		assert.equal(refused.unsupported.length, 1)
	}
})

void test("other OAuth flows: client credentials are kept, implicit and password are named", () => {
	const result = read({
		machine: {
			type: "oauth2",
			flows: {
				clientCredentials: {
					tokenUrl: "https://example.com/token?audience=api",
					scopes: { read: "" },
				},
			},
		},
		legacy: {
			type: "oauth2",
			flows: {
				implicit: { authorizationUrl: "https://example.com/dialog", scopes: {} },
				password: { tokenUrl: "https://example.com/token", scopes: {} },
			},
		},
		password: { type: "oauth2", flows: { password: { tokenUrl: "https://example.com/token" } } },
		empty: { type: "oauth2", flows: {} },
	})
	assert.deepEqual(result.definition.reference.credentials, {
		machine: {
			type: "client_credentials",
			label: "OAuth client credentials",
			token_url: "https://example.com/token?audience=api",
			scopes: ["read"],
		},
	})
	assert.deepEqual(result.unsupported, [
		{ scheme: "legacy", reason: "OAuth with only the implicit and password flows" },
		{ scheme: "password", reason: "OAuth with only the password flow" },
		{ scheme: "empty", reason: "OAuth with no recognized flow" },
	])
})

void test("Swagger 2 flows map to the same credentials", () => {
	const result = fromOpenApi({
		swagger: "2.0",
		host: "api.sample-vendor.com",
		schemes: ["https"],
		securityDefinitions: {
			basic: { type: "basic" },
			code: {
				type: "oauth2",
				flow: "accessCode",
				authorizationUrl: "https://sample-vendor.com/oauth/authorize",
				tokenUrl: "https://sample-vendor.com/oauth/token",
				scopes: { read: "Read" },
			},
			app: {
				type: "oauth2",
				flow: "application",
				tokenUrl: "https://sample-vendor.com/oauth/token",
			},
			password: {
				type: "oauth2",
				flow: "password",
				tokenUrl: "https://sample-vendor.com/oauth/token",
			},
			key: { type: "apiKey", in: "query", name: "key" },
			reference: { $ref: "#/securityDefinitions/key" },
		},
	})
	const { credentials } = result.definition.reference
	assert.deepEqual(Object.keys(credentials), ["basic", "code", "app", "key"])
	assert.equal(credentials.basic.type, "secret")
	assert.deepEqual(credentials.code, {
		type: "oauth",
		label: "OAuth",
		authorization_url: "https://sample-vendor.com/oauth/authorize",
		token_url: "https://sample-vendor.com/oauth/token",
		scopes: ["read"],
	})
	assert.equal(credentials.app.type, "client_credentials")
	assert.deepEqual(apiOf(result).accepts.at(-1), { credential: "key", send: { query: "key" } })
	assert.deepEqual(
		result.unsupported.map(({ scheme }) => scheme),
		["password", "reference"],
	)
	assert.equal(apiOf(result).base_url, "https://api.sample-vendor.com")
})

void test("OpenID Connect records the provider metadata address", () => {
	const result = read({
		sso: {
			type: "openIdConnect",
			openIdConnectUrl: "https://login.sample-vendor.com/.well-known/openid-configuration",
		},
		insecure: { type: "openIdConnect", openIdConnectUrl: "http://login.sample-vendor.com/x" },
	})
	assert.deepEqual(result.definition.reference.credentials, {
		sso: {
			type: "openid_connect",
			label: "OpenID Connect",
			metadata_url: "https://login.sample-vendor.com/.well-known/openid-configuration",
		},
	})
	assert.deepEqual(allowedHosts(result.definition), [
		{ kind: "host", host: "api.sample-vendor.com" },
		{ kind: "host", host: "login.sample-vendor.com" },
		{
			kind: "discovery",
			address: "https://login.sample-vendor.com/.well-known/openid-configuration",
		},
	])
	assert.equal(result.unsupported.length, 1)
	const changed = mutable(result.definition)
	changed.reference.credentials.sso.metadata_url = "http://login.sample-vendor.com/x"
	assert.throws(() => validateDefinition(changed), /credentials\.sso\.metadata_url/u)
})

void test("top-level security picks and orders the accepted credentials", () => {
	const schemes = {
		key: { type: "apiKey", in: "header", name: "X-Api-Key" },
		app: { type: "apiKey", in: "header", name: "X-App-Id" },
		token: { type: "http", scheme: "bearer" },
		session: { type: "apiKey", in: "cookie", name: "sid" },
	}
	const result = read(schemes, {
		security: [
			{},
			{ token: [] },
			{ key: [], app: [] },
			{ token: [] },
			{ session: [] },
			{ missing: [] },
			7,
		],
	})
	assert.deepEqual(
		apiOf(result).accepts.map(({ credential }) => credential),
		["token"],
	)
	assert.deepEqual(Object.keys(result.definition.reference.credentials), ["key", "app", "token"])
	assert.deepEqual(result.unsupported, [
		{ scheme: "session", reason: "an API key in a cookie" },
		{ scheme: "key + app", reason: "a requirement that combines security schemes" },
		{ scheme: "missing", reason: "a requirement naming an undeclared scheme" },
	])
	assert.deepEqual(
		apiOf(read(schemes)).accepts.map(({ credential }) => credential),
		["key", "app", "token"],
	)
	assert.deepEqual(apiOf(read(schemes, { security: [] })).accepts, [])
})

void test("scheme names become distinct credential ids", () => {
	const result = read(
		JSON.parse(`{
			"Api-Key": { "type": "http", "scheme": "bearer" },
			"api_key": { "type": "http", "scheme": "bearer" },
			"apiKey": { "type": "http", "scheme": "bearer" },
			"2legged": { "type": "http", "scheme": "bearer" },
			"__proto__": { "type": "http", "scheme": "bearer" },
			"constructor": { "type": "http", "scheme": "bearer" },
			"!!!": { "type": "http", "scheme": "bearer" }
		}`),
	)
	assert.deepEqual(
		apiOf(result).accepts.map(({ credential }) => credential),
		[
			"api_key",
			"api_key_2",
			"api_key_3",
			"scheme_2legged",
			"proto",
			"scheme_constructor",
			"scheme",
		],
	)
	assert.equal(Object.getPrototypeOf(result.definition.reference.credentials), Object.prototype)
})

void test("a local reference is followed once", () => {
	const result = read({
		alias: { $ref: "#/components/securitySchemes/token" },
		token: { type: "http", scheme: "bearer" },
		chained: { $ref: "#/components/securitySchemes/alias" },
		remote: { $ref: "https://example.com/schemes.json#/token" },
		elsewhere: { $ref: "#/components/schemas/token" },
		absent: { $ref: "#/components/securitySchemes/none" },
		inherited: { $ref: "#/components/securitySchemes/constructor" },
	})
	assert.deepEqual(Object.keys(result.definition.reference.credentials), ["alias", "token"])
	assert.deepEqual(
		result.unsupported.map(({ scheme }) => scheme),
		["chained", "remote", "elsewhere", "absent", "inherited"],
	)
})

void test("server variables become settings", () => {
	const result = fromOpenApi(fixture("regional-saas"), {
		url: "https://developers.workspace-platform.com/openapi.json",
	})
	const { definition } = result
	assert.equal(definition.id, "api-us-workspace-platform-com")
	assert.equal(definition.name, "Workspace Platform API")
	assert.equal(definition.reference.domain, "api.us.workspace-platform.com")
	assert.equal(apiOf(result).base_url, "https://api.{region}.workspace-platform.com/{version}")
	assert.deepEqual(definition.reference.settings, [
		{
			id: "region",
			label: "region",
			choices: [
				{ value: "us", label: "us", hosts: {} },
				{ value: "eu", label: "eu", hosts: {} },
				{ value: "au", label: "au", hosts: {} },
			],
			default: "us",
		},
		{ id: "version", label: "version", default: "v2" },
	])
	assert.equal(
		apiRequest(definition, { method: "GET", path: "/records" }).url,
		"https://api.us.workspace-platform.com/v2/records",
	)
	assert.equal(
		apiRequest(
			definition,
			{ method: "GET", path: "/records" },
			{ region: "eu", version: "v3 beta" },
		).url,
		"https://api.eu.workspace-platform.com/v3%20beta/records",
	)
	assert.throws(
		() =>
			apiRequest(definition, { method: "GET", path: "/records" }, { region: "evil.example.org/" }),
		/Invalid choice/u,
	)
	assert.deepEqual(
		apiOf(result).accepts.map(({ credential }) => credential),
		["bearer_auth", "oauth2"],
	)
	assert.equal("refresh" in definition.reference.credentials.oauth2, false)
	assert.deepEqual(allowedHosts(definition), [
		{ kind: "host", host: "api.us.workspace-platform.com" },
		{ kind: "host", host: "app.workspace-platform.com" },
		{ kind: "host", host: "developers.workspace-platform.com" },
	])
	assert.equal(
		openApi(definition).documentUrl,
		"https://developers.workspace-platform.com/openapi.json",
	)
})

void test("free text in a hostname stays under the fixed part of the name", () => {
	const result = fromOpenApi(fixture("tenant-helpdesk"))
	const { definition } = result
	assert.equal(definition.id, "helpdesk-cloud-com")
	assert.equal(definition.reference.domain, "helpdesk-cloud.com")
	assert.equal(apiOf(result).base_url, "https://{subdomain}/api/v2")
	assert.deepEqual(definition.reference.settings, [
		{
			id: "subdomain",
			label: "subdomain",
			help: "A hostname under helpdesk-cloud.com.",
			placeholder: "name.helpdesk-cloud.com",
			host: { suffixes: ["helpdesk-cloud.com"] },
			default: "yourcompany.helpdesk-cloud.com",
		},
	])
	const { settings } = definition.reference
	assert.equal(
		integrationUrl(apiOf(result).base_url, settings, { subdomain: "acme.helpdesk-cloud.com" }).href,
		"https://acme.helpdesk-cloud.com/api/v2",
	)
	for (const subdomain of [
		"evil.example.org",
		"helpdesk-cloud.com.evil.org",
		"evilhelpdesk-cloud.com",
		"acme.helpdesk-cloud.com@evil.org",
		"acme.helpdesk-cloud.com/x",
		"acme",
	]) {
		assert.throws(() => integrationUrl(apiOf(result).base_url, settings, { subdomain }), subdomain)
		assert.throws(() => apiRequest(definition, { method: "GET", path: "/x" }, { subdomain }))
	}
	assert.deepEqual(allowedHosts(definition), [
		{ kind: "host", host: "yourcompany.helpdesk-cloud.com" },
	])
	assert.deepEqual(
		apiOf(result).accepts.map(({ credential }) => credential),
		["basic_auth", "key_in_query"],
	)
	assert.deepEqual(result.unsupported, [
		{ scheme: "appId + appKey", reason: "a requirement that combines security schemes" },
	])
})

void test("a hostname variable needs a fixed public parent", () => {
	/** @param {string} url @param {any} [variables] */
	const server = (url, variables = { tenant: { default: "acme" } }) =>
		fromOpenApi({ openapi: "3.0.0", servers: [{ url, variables }] })
	for (const url of [
		"https://{tenant}.com/v1",
		"https://{tenant}/v1",
		"https://api.{tenant}/v1",
		"https://api.{tenant}.sample-vendor.com",
		"https://{tenant}-api.sample-vendor.com",
		"https://{tenant}.{tenant}.sample-vendor.com",
		"https://{tenant}.sample-vendor.com:8443",
		"https://{tenant}.vendor.internal",
		"https://{tenant}.sample-vendor.com/{tenant}",
		"https://{tenant}.sample-vendor.com/{other}",
		"https://{tenant.sample-vendor.com",
		"https://tenant}.sample-vendor.com",
	]) {
		assert.equal(server(url), null, url)
	}
	assert.equal(
		server("https://{tenant}.API.Sample-Vendor.com").definition.reference.settings[0].host
			.suffixes[0],
		"api.sample-vendor.com",
	)
	// A list of choices can sit anywhere in the name, and every choice must be public.
	const regions = (values) => ({ tenant: { enum: values, default: values[0] } })
	assert.equal(
		apiOf(server("https://api-{tenant}.sample-vendor.com", regions(["us", "eu"]))).base_url,
		"https://api-{tenant}.sample-vendor.com",
	)
	assert.equal(server("https://{tenant}/v1", regions(["api.sample-vendor.com", "localhost"])), null)
	assert.equal(server("https://{tenant}/v1", regions(["api.sample-vendor.com", "10.0.0.1"])), null)
	assert.equal(
		server("https://api.{tenant}", regions(["sample-vendor.com", "vendor.internal"])),
		null,
	)
	assert.equal(server("https://{tenant}.sample-vendor.com", regions(["a", "b@evil.org"])), null)
	assert.equal(server("https://sample-vendor.com/{tenant}", regions(["v1", "../admin"])), null)
	assert.equal(server("https://sample-vendor.com/{tenant}", regions(["v1", 2])), null)
	assert.equal(server("https://sample-vendor.com/{tenant}", { tenant: { default: "/v1" } }), null)
	assert.deepEqual(
		server("https://sample-vendor.com/{tenant}", { tenant: {} }).definition.reference.settings,
		[{ id: "tenant", label: "tenant" }],
	)
})

void test("the first usable server is the base and relative servers need the document address", () => {
	const servers = [
		{ url: "http://api.sample-vendor.com" },
		{ url: "https://localhost:3000" },
		{ url: "/api/{version}", variables: { version: { default: "v1", enum: ["v1", "v2"] } } },
		{ url: "https://api.sample-vendor.com/v1/" },
	]
	const input = { openapi: "3.0.1", servers }
	assert.equal(apiOf(fromOpenApi(input)).base_url, "https://api.sample-vendor.com/v1/")
	assert.equal(apiOf(fromOpenApi(input)).description, undefined)
	const linked = fromOpenApi(input, {
		url: "https://docs.sample-vendor.com/reference/openapi.json?v=3",
	})
	assert.equal(apiOf(linked).base_url, "https://docs.sample-vendor.com/api/{version}")
	assert.equal(
		apiOf(linked).description,
		"https://docs.sample-vendor.com/reference/openapi.json?v=3",
	)
	assert.equal(
		apiRequest(linked.definition, { method: "GET", path: "/x" }, { version: "v2" }).url,
		"https://docs.sample-vendor.com/api/v2/x",
	)

	const relative = (url, options) => fromOpenApi({ openapi: "3.0.1", servers: [{ url }] }, options)
	const at = { url: "https://docs.sample-vendor.com/reference/openapi.json" }
	assert.equal(relative("/v1"), null)
	assert.equal(apiOf(relative("/v1", at)).base_url, "https://docs.sample-vendor.com/v1")
	assert.equal(apiOf(relative("v1", at)).base_url, "https://docs.sample-vendor.com/reference/v1")
	assert.equal(apiOf(relative("../v1", at)).base_url, "https://docs.sample-vendor.com/v1")
	for (const url of [
		"//evil.example.org/v1",
		"/v1?key=1",
		"/v1#x",
		"{scheme}://x",
		String.raw`\\evil.org`,
		"",
	]) {
		assert.equal(relative(url, at), null, url)
	}
	for (const url of [
		"http://x.sample-vendor.com/a.json",
		"https://localhost/a.json",
		"https://10.0.0.1/a",
		7,
	]) {
		assert.equal(relative("https://api.sample-vendor.com", { url }), null, String(url))
	}
	assert.equal(fromOpenApi({ openapi: "3.0.1" }, at), null)
	assert.equal(fromOpenApi({ openapi: "3.0.1", servers: [] }, at), null)
})

void test("Swagger 2 reads the host, base path and schemes", () => {
	const swagger = (extra, options) =>
		fromOpenApi({ swagger: "2.0", host: "api.sample-vendor.com", ...extra }, options)
	const at = { url: "https://docs.sample-vendor.com/swagger.json" }
	assert.equal(
		apiOf(swagger({ basePath: "/v2", schemes: ["http", "https"] })).base_url,
		"https://api.sample-vendor.com/v2",
	)
	assert.equal(swagger({ schemes: ["http"] }, at), null)
	assert.equal(swagger({}), null)
	assert.equal(apiOf(swagger({}, at)).base_url, "https://api.sample-vendor.com")
	assert.equal(swagger({ schemes: ["https"], host: "api.sample-vendor.com:8443" }), null)
	assert.equal(swagger({ schemes: ["https"], host: "user@evil.example.org" }), null)
	assert.equal(swagger({ schemes: ["https"], host: undefined }, at), null)
	assert.equal(swagger({ schemes: ["https"], basePath: "v2" }), null)
	assert.equal(swagger({ schemes: ["https"], basePath: "/v2?x=1" }), null)
	assert.equal(swagger({ schemes: ["https"], host: "{tenant}.sample-vendor.com" }), null)
	assert.equal(
		fromOpenApi({ swagger: "1.2", host: "api.sample-vendor.com", schemes: ["https"] }),
		null,
	)
})

void test("the id and name come from the caller, the title, or the host", () => {
	const input = {
		openapi: "3.0.0",
		info: { title: `  ${"T".repeat(200)}  ` },
		servers: [{ url: "https://api.sample-vendor.com" }],
	}
	assert.equal(fromOpenApi(input).definition.name, "T".repeat(128))
	assert.equal(fromOpenApi(input).definition.id, "api-sample-vendor-com")
	assert.equal(fromOpenApi(input, { id: "sample", name: " Sample " }).definition.name, "Sample")
	assert.equal(fromOpenApi(input, { id: "sample" }).definition.id, "sample")
	assert.equal(fromOpenApi(input, { id: "Sample" }), null)
	assert.equal(fromOpenApi(input, /** @type {any} */ ({ id: 7 })), null)
	assert.equal(
		fromOpenApi({ ...input, info: { title: "a\u0000b" } }).definition.name,
		"api.sample-vendor.com",
	)
	assert.equal(
		fromOpenApi({ ...input, info: 7 }, { name: "   " }).definition.name,
		"api.sample-vendor.com",
	)
	assert.equal(fromOpenApi({ ...input, servers: [{ url: "https://3d.sample-vendor.com" }] }), null)
	assert.equal(
		fromOpenApi({ ...input, servers: [{ url: "https://3d.sample-vendor.com" }] }, { id: "three-d" })
			.definition.reference.domain,
		"3d.sample-vendor.com",
	)
})

void test("an imported definition works with the host-facing functions", () => {
	const result = read({
		basic: { type: "http", scheme: "basic" },
		header: { type: "apiKey", in: "header", name: "X-Api-Key" },
		bearer: { type: "http", scheme: "bearer" },
		query: { type: "apiKey", in: "query", name: "api_key" },
		oauth: {
			type: "oauth2",
			flows: {
				authorizationCode: {
					authorizationUrl: "https://login.sample-vendor.com/authorize",
					tokenUrl: "https://token.sample-vendor.com/token",
					refreshUrl: "https://refresh.sample-vendor.com/token",
					scopes: {},
				},
			},
		},
	})
	const { definition } = result
	assert.doesNotThrow(() => validateDefinition(definition))
	const request = apiRequest(definition, { method: "GET", path: "/x" }, {})
	assert.equal(request.url, "https://api.sample-vendor.com/v1/x")
	assert.equal(request.redirect, "manual")
	assert.deepEqual(
		[
			...credentialHeaders(definition, "basic", {
				username: "sample-user",
				password: "sample-pass",
			}),
		],
		[["authorization", "Basic " + btoa("sample-user:sample-pass")]],
	)
	assert.deepEqual(
		[...credentialHeaders(definition, "header", { token: "sample-key" })],
		[["x-api-key", "sample-key"]],
	)
	assert.deepEqual(
		[...credentialHeaders(definition, "bearer", { token: "sample-key" })],
		[["authorization", "Bearer sample-key"]],
	)
	assert.deepEqual([...credentialHeaders(definition, "query", { token: "sample-key" })], [])
	assert.deepEqual(credentialQuery(definition, "query", { token: "sample-key" }), [
		"api_key",
		"sample-key",
	])
	assert.equal(credentialQuery(definition, "bearer", { token: "sample-key" }), null)
	assert.equal(credentialQuery(definition, "oauth", {}), null)
	assert.deepEqual(allowedHosts(definition), [
		{ kind: "host", host: "api.sample-vendor.com" },
		{ kind: "host", host: "login.sample-vendor.com" },
		{ kind: "host", host: "refresh.sample-vendor.com" },
		{ kind: "host", host: "token.sample-vendor.com" },
	])
})

void test("a credential check places a query credential and keeps it out of headers", () => {
	const { definition } = read({ query: { type: "apiKey", in: "query", name: "api_key" } })
	const checked = mutable(definition)
	checked.reference.surfaces.api.check = { request: "GET /me?expand=team" }
	validateDefinition(checked)
	assert.equal(
		checkRequest(checked, "query").url,
		"https://api.sample-vendor.com/v1/me?expand=team",
	)
	const request = checkRequest(checked, "query", {}, "sample key")
	assert.equal(request.url, "https://api.sample-vendor.com/v1/me?expand=team&api_key=sample+key")
	assert.deepEqual([...request.headers], [])
	checked.reference.surfaces.api.check = { request: "GET /me?api_key=fixed" }
	assert.throws(() => checkRequest(checked, "query", {}, "sample-key"), /cannot replace/u)
	assert.throws(() => credentialQuery(definition, "query", {}), /Missing credential field/u)
	assert.throws(
		() => credentialQuery(definition, "query", { token: "" }),
		/Missing credential field/u,
	)
	assert.deepEqual(credentialQuery(definition, "query", { key: "sample-key" }), [
		"api_key",
		"sample-key",
	])
	assert.throws(
		() => credentialQuery(definition, "query", { a: "1", b: "2" }),
		/Missing credential field/u,
	)
})

void test("the validator bounds the query placement", () => {
	const { definition } = read({ query: { type: "apiKey", in: "query", name: "api_key" } })
	for (const send of [
		{ query: "" },
		{ query: "a&b" },
		{ query: "a=b" },
		{ query: "a b" },
		{ query: "k".repeat(65) },
		{ query: 7 },
		{ query: "api_key", header: "X-Key", value: "{token}" },
	]) {
		const changed = mutable(definition)
		changed.reference.surfaces.api.accepts[0].send = send
		assert.throws(() => validateDefinition(changed), /send\.query/u, JSON.stringify(send))
	}
	const provider = {
		format: 1,
		id: "sample-provider",
		name: "Sample provider",
		reference: {
			domain: "sample-vendor.com",
			kind: "direct",
			credentials: {},
			sources: {},
			speaks: [
				{
					format: "openai-completions",
					base_url: "https://api.sample-vendor.com/v1",
					send: { query: "key" },
				},
			],
		},
	}
	assert.throws(() => validateDefinition(provider), /inference routes use header credentials/u)
})

void test("hostile documents give null or a bounded definition, and never throw", () => {
	const cyclic = { openapi: "3.0.0", servers: [{ url: "https://api.sample-vendor.com" }] }
	cyclic.components = { securitySchemes: { self: cyclic } }
	const throwing = new Proxy(
		{},
		{
			get: () => {
				throw new Error("trap")
			},
			has: () => {
				throw new Error("trap")
			},
		},
	)
	for (const input of [
		undefined,
		null,
		7,
		"openapi: 3.0.0",
		[],
		{},
		{ openapi: 3 },
		{ openapi: "4.0.0", servers: [{ url: "https://api.sample-vendor.com" }] },
		{ openapi: "3.0.0", servers: "https://api.sample-vendor.com" },
		{ openapi: "3.0.0", servers: [null, 7, [], {}, { url: 7 }, { url: {} }] },
		{ openapi: "3.0.0", servers: [{ url: "https://user:pass@api.sample-vendor.com" }] },
		{ openapi: "3.0.0", servers: [{ url: "https://api.sample-vendor.com/v1#frag" }] },
		{ openapi: "3.0.0", servers: [{ url: "https://api.sample-vendor.com/v1?x=1" }] },
		{ openapi: "3.0.0", servers: [{ url: "https://api.sample-vendor.com/\u0000" }] },
		{ openapi: "3.0.0", servers: [{ url: "https://api.sample-vendor.com/a b" }] },
		{ openapi: "3.0.0", servers: [{ url: String.raw`https://api.sample-vendor.com\@evil.org` }] },
		{ openapi: "3.0.0", servers: [{ url: "https://[::1]/v1" }] },
		{ openapi: "3.0.0", servers: [{ url: "https://169.254.169.254/latest" }] },
		{ openapi: "3.0.0", servers: [{ url: "https://metadata.google.internal" }] },
		{ openapi: "3.0.0", servers: [{ url: "https://" + "a".repeat(5000) + ".com" }] },
		{ openapi: "3.0.0", servers: [{ url: "javascript:alert(1)" }] },
		{ openapi: "3.0.0", servers: [{ url: "https://{__proto__}.sample-vendor.com" }] },
		{
			openapi: "3.0.0",
			servers: [{ url: "https://{constructor}.sample-vendor.com", variables: {} }],
		},
		{ openapi: "3.0.0", servers: [{ url: "https://{toString}.sample-vendor.com", variables: [] }] },
		throwing,
	]) {
		assert.equal(fromOpenApi(input), null)
		assert.equal(fromOpenApi(input, { url: "https://docs.sample-vendor.com/openapi.json" }), null)
	}
	assert.equal(fromOpenApi(document({}), null), null)
	assert.equal(fromOpenApi(document({}), throwing), null)

	const base = { openapi: "3.0.0", servers: [{ url: "https://api.sample-vendor.com" }] }
	for (const components of [
		null,
		7,
		[],
		{ securitySchemes: [] },
		{ securitySchemes: "x" },
		{ securitySchemes: { a: null, b: 7, c: [], d: "x" } },
	]) {
		const result = fromOpenApi({ ...base, components, security: "all" })
		assert.deepEqual(result.definition.reference.credentials, {})
		assert.doesNotThrow(() => validateDefinition(result.definition))
	}
	assert.equal(fromOpenApi(cyclic).unsupported.length, 1)

	const many = Object.fromEntries(
		Array.from({ length: 10_000 }, (_, index) => [
			`scheme${index}`,
			{ type: "http", scheme: "bearer" },
		]),
	)
	const capped = fromOpenApi({
		...base,
		components: { securitySchemes: many },
		security: Array.from({ length: 10_000 }, (_, index) => ({ [`scheme${index}`]: [] })),
	})
	assert.equal(Object.keys(capped.definition.reference.credentials).length, 32)
	assert.ok(capped.unsupported.length <= 64)

	const long = "n".repeat(100_000)
	const noisy = fromOpenApi({
		...base,
		info: { title: long },
		components: {
			securitySchemes: {
				[long]: { type: "http", scheme: "bearer" },
				["bad\u0000name" + long]: { type: "saml" },
				key: { type: "apiKey", in: "header", name: long },
			},
		},
		security: [{ [long]: [], other: [] }],
	})
	assert.equal(noisy.definition.name.length, 128)
	assert.ok(Object.keys(noisy.definition.reference.credentials).every((id) => id.length <= 64))
	assert.ok(
		noisy.unsupported.every(({ scheme }) => scheme.length <= 128 && !scheme.includes("\u0000")),
	)

	const variables = Object.fromEntries(
		Array.from({ length: 40 }, (_, index) => [`v${index}`, { default: "x" }]),
	)
	const path = (count) => Array.from({ length: count }, (_, index) => `/{v${index}}`).join("")
	const wide = (count) =>
		fromOpenApi({
			openapi: "3.0.0",
			servers: [{ url: "https://api.sample-vendor.com" + path(count), variables }],
		})
	assert.equal(wide(16).definition.reference.settings.length, 16)
	assert.equal(wide(17), null)
	assert.equal(
		fromOpenApi({
			openapi: "3.0.0",
			servers: [
				{
					url: "https://api.sample-vendor.com/{region}",
					variables: { region: { enum: Array.from({ length: 65 }, (_, index) => `r${index}`) } },
				},
			],
		}),
		null,
	)
	assert.equal(
		fromOpenApi({
			openapi: "3.0.0",
			servers: [
				{
					url: "https://api.sample-vendor.com/{a-b}/{a_b}",
					variables: { "a-b": { default: "x" }, a_b: { default: "y" } },
				},
			],
		}),
		null,
	)
})

void test("hand-written documents modelled on published ones all validate", () => {
	const expected = {
		"regional-saas": [["bearer_auth", "oauth2"], []],
		"pet-store-swagger2": [["api_key"], ["petstore_auth"]],
		"tenant-helpdesk": [["basic_auth", "key_in_query"], ["appId + appKey"]],
	}
	for (const [name, [accepted, refused]] of Object.entries(expected)) {
		const result = fromOpenApi(fixture(name), {
			url: `https://docs.sample-vendor.com/${name}.json`,
		})
		assert.doesNotThrow(() => validateDefinition(result.definition), name)
		assert.deepEqual(
			apiOf(result).accepts.map(({ credential }) => credential),
			accepted,
			name,
		)
		assert.deepEqual(
			result.unsupported.map(({ scheme }) => scheme),
			refused,
			name,
		)
		const settings = Object.fromEntries(
			(result.definition.reference.settings ?? []).map(({ id, default: value }) => [id, value]),
		)
		assert.match(
			apiRequest(result.definition, { method: "GET", path: "/x" }, settings).url,
			/^https:\/\//u,
		)
	}
})
