import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { test } from "node:test"
import { readDefinition, validateReference } from "../scripts/catalog-yaml.mjs"

const catalogUrl = new URL("../catalog/", import.meta.url)
const catalog = ["providers", "services"].flatMap((folder) => {
	const directory = new URL(`${folder}/`, catalogUrl)
	return readdirSync(directory)
		.filter((file) => file.endsWith(".yaml"))
		.map((file) => ({
			folder,
			file,
			.../** @type {any} */ (readDefinition(file, readFileSync(new URL(file, directory), "utf8"))),
		}))
})

void test("all reference YAML satisfies the generator's structural checks", () => {
	for (const { folder, file, reference } of catalog) {
		assert.doesNotThrow(() => validateReference(reference, folder), `${folder}/${file}`)
	}
})

const definition = "format: 1\nid: example\nname: Example\n"

void test("reading YAML with a parser warning preserves the parsed value", () => {
	const parsed = readDefinition("example.yaml", definition + "notes: !unresolved fixture-value\n")
	assert.equal(parsed.notes, "fixture-value")
})

void test("a signed delivery example requires an executable webhook declaration", () => {
	const signedDelivery = `
reference:
  surfaces:
    events:
      examples:
        - name: Signed delivery
`
	assert.doesNotThrow(() => readDefinition("example.yaml", definition))
	assert.doesNotThrow(() =>
		readDefinition(
			"example.yaml",
			definition + "surfaces: { webhook: { setup: import } }\n" + signedDelivery,
		),
	)
	assert.throws(
		() => readDefinition("example.yaml", definition + signedDelivery),
		/reference\.surfaces\.events\.examples requires surfaces\.webhook/u,
	)
})

for (const [invalidDocument, invalidSuffix] of [
	["invalid syntax", "notes: [\n"],
	["duplicate keys", "name: Duplicate\n"],
	["multiple documents", "---\nname: Second document\n"],
]) {
	void test(`reading YAML rejects ${invalidDocument}`, () => {
		assert.throws(() => readDefinition("example.yaml", definition + invalidSuffix))
	})
}

function referenceFixture() {
	return {
		domain: "example.com",
		categories: ["communications"],
		sources: { api: { read: "2026-11-30", from: ["https://docs.example.com"] } },
		credentials: {
			secret: { type: "secret", label: "Signing token", fields: [{ id: "token", label: "Token" }] },
			oauth: {
				type: "oauth",
				label: "OAuth",
				authorization_url: "https://auth.example.com/start",
				token_url: "https://auth.example.com/token",
			},
			dynamic: {
				type: "oauth_discovered",
				label: "Discovery",
				discover: "https://example.com/mcp",
			},
			client: {
				type: "client_credentials",
				label: "Service account",
				token_url: "https://auth.example.com/token",
			},
		},
		surfaces: {
			mcp: { url: "https://example.com/mcp", accepts: [{ credential: "secret" }] },
			api: {
				base_url: "https://example.com",
				accepts: [
					{ credential: "oauth", send: { header: "Authorization", value: "Bearer {token}" } },
				],
			},
			events: {
				verify: {
					type: "hmac_sha256",
					encoding: "hex",
					signed_content: "{body}",
					header: "x-signature",
					header_format: "{signature}",
					timestamp: { unit: "ms", tolerance_seconds: "host" },
				},
			},
		},
	}
}

void test("credential checks reject malformed YAML and spell receipt paths as dotted JSON keys", () => {
	const reference = /** @type {any} */ (referenceFixture())
	const api = reference.surfaces.api
	api.check = {
		request: "GET /identity?include=account",
		account: "Workspace {data.0.id}: {data.0.name}",
	}
	validateReference(reference, "services")
	for (const { check, error } of [
		{ check: true, error: /api\.check:/u },
		{ check: { request: "GET /identity", reponse_fields: ["id"] }, error: /api\.check:/u },
		{ check: { request: "GET https://other.example/identity" }, error: /check\.request:/u },
		{ check: { request: "GET //other.example/identity" }, error: /check\.request:/u },
		{ check: { request: "DELETE /identity" }, error: /check\.request:/u },
		{ check: { request: "GET /identity", account: "{data[0].id}" }, error: /check\.account:/u },
		{ check: { request: "GET /identity", account: "{data..id}" }, error: /check\.account:/u },
		{ check: { request: "GET /identity", name: "{data.0.name" }, error: /check\.name:/u },
		{ check: { request: "GET /identity", expect: true }, error: /check\.expect:/u },
	]) {
		api.check = check
		assert.throws(() => validateReference(reference, "services"), error)
	}
})

void test("credential check response paths accept literal JSON keys and reject expressions", () => {
	const reference = /** @type {any} */ (referenceFixture())
	reference.surfaces.api.check = {
		request: "GET /identity",
		response_fields: ["$rows", "ns::receipt.code"],
	}
	validateReference(reference, "services")
	for (const field of ["$rows[0]", "ns::receipt..code"]) {
		reference.surfaces.api.check.response_fields = [field]
		assert.throws(
			() => validateReference(reference, "services"),
			/check\.response_fields: expected JSON field paths/u,
		)
	}
})

void test("a credential check body must be a fixed JSON object on POST", () => {
	const reference = /** @type {any} */ (referenceFixture())
	const check = { request: "POST /identity", body: { query: "{ actor { id } }" } }
	reference.surfaces.api.check = check
	validateReference(reference, "services")
	for (const invalid of [
		{ ...check, request: "GET /identity" },
		{ ...check, body: ["query"] },
	]) {
		reference.surfaces.api.check = invalid
		assert.throws(
			() => validateReference(reference, "services"),
			/check\.body: expected a JSON object on a POST request/u,
		)
	}
})

void test("a body credential cannot collide with fixed JSON or another attachment", () => {
	const reference = /** @type {any} */ (referenceFixture())
	const api = reference.surfaces.api
	const check = {
		request: "POST /identity",
		body_credential: { credential: "secret", field: "key" },
	}
	api.accepts = [{ credential: "secret" }]
	api.check = check
	validateReference(reference, "services")
	for (const invalid of [
		{ ...check, request: "GET /identity" },
		{ ...check, body: { key: "already present" } },
		{ ...check, body_credential: { credential: "secret", field: "__proto__" } },
	]) {
		api.check = invalid
		assert.throws(() => validateReference(reference, "services"), /check\.body_credential/u)
	}
	api.check = check
	api.accepts[0].send = { header: "Authorization", value: "Bearer {token}" }
	assert.throws(() => validateReference(reference, "services"), /check\.body_credential/u)
})

/** @type {Array<[string, unknown]>} */
const wrongFields = [
	["credentials.oauth.label", ""],
	["credentials.oauth.authorization_url", undefined],
	["credentials.oauth.token_url", undefined],
	["credentials.oauth.scopes", "read"],
	["credentials.dynamic.discover", undefined],
	["credentials.client.token_url", "http://example.com"],
	["credentials.client.scopes", [42]],
	["credentials.secret.fields", []],
	["credentials.secret.fields.0", "token"],
	["credentials.secret.fields.0.id", ""],
	["credentials.secret.fields.0.label", ""],
	["credentials.secret.fields.0.secret", "yes"],
	["credentials.secret.fields.1", { id: "token", label: "Duplicate" }],
	["surfaces.mcp.url", "https://"],
	["surfaces.mcp.url", "https://{tenant/mcp"],
	["surfaces.mcp.url", "https://{invalid placeholder}/mcp"],
	["surfaces.api.base_url", "http://example.com"],
	["surfaces.api.accepts", { credential: "oauth" }],
	["surfaces.api.accepts.0", "oauth"],
	["surfaces.api.accepts.0.credential", "unknown"],
	["surfaces.api.accepts.0.send.header", ""],
	["surfaces.api.accepts.0.send.value", 42],
	["surfaces.events.verify", undefined],
	["surfaces.events.verify", {}],
	["surfaces.events.verify.type", "unknown"],
	["surfaces.events.verify.encoding", ""],
	["surfaces.events.verify.signed_content", false],
	["surfaces.events.verify.header_format", undefined],
	["surfaces.events.verify.timestamp.unit", "minutes"],
	["surfaces.events.verify.timestamp.tolerance_seconds", -1],
	["surfaces.events.verify.timestamp.tolerance_seconds", Infinity],
	["surfaces.events.verify.timestamp.value", {}],
]

void test("required credential, endpoint, and verifier fields identify their path on failure", async (t) => {
	const valid = referenceFixture()
	validateReference(valid, "services")
	for (const [path, replacement] of wrongFields) {
		await t.test(`invalid ${path} ${String(replacement)}`, () => {
			const malformed = structuredClone(valid)
			const segments = path.split(".")
			const key = segments.pop()
			const parent = segments.reduce((value, segment) => value[segment], malformed)
			if (replacement === undefined) {
				delete parent[key]
			} else {
				parent[key] = replacement
			}
			assert.throws(
				() => validateReference(malformed, "services"),
				(/** @type {Error} */ error) => {
					const expectedPath = `reference.${path}`
					assert.ok(error.message.includes(expectedPath), error.message)
					return true
				},
			)
		})
	}
})

void test("provider protocol bases are URLs and preserve valid address placeholders", () => {
	const reference = {
		domain: "example.com",
		kind: "direct",
		credentials: {},
		speaks: [
			{
				format: "openai-completions",
				base_url: "https://example.com/{account_id}/v1",
				send: { header: "Authorization", value: "Bearer {key}" },
			},
		],
		settings: [{ id: "account_id", label: "Account ID" }],
		sources: { api: { read: "2026-11-30", from: ["https://docs.example.com"] } },
	}
	validateReference(reference, "providers")
	reference.speaks[0].base_url = "https://example.com/{account_id}}/v1"
	assert.throws(() => validateReference(reference, "providers"), /reference\.speaks\.0\.base_url/u)
})

void test("preserves source variants for compound signatures, body tokens, and token claims", () => {
	for (const [id, type] of [
		["mailgun", "hmac_sha256"],
		["persona", "hmac_sha256"],
		["zoho-crm", "token"],
		["render", "standard_webhooks"],
		["gmail", "jwt"],
		["netlify", "jws"],
		["discord", "ed25519"],
	]) {
		const { reference, folder } = catalog.find((entry) => entry.id === id)
		assert.equal(reference.surfaces.events.verify.type, type)
		validateReference(reference, folder)
	}
	const teams = catalog.find((entry) => entry.id === "microsoft-teams")
	assert.equal(teams.reference.surfaces.channel.base, "{body.serviceUrl}")
	validateReference(teams.reference, teams.folder)
})

void test("verification variants require their own fields", async (t) => {
	for (const [id, path, value] of /** @type {Array<[string, string, unknown]>} */ ([
		["mailgun", "body_field", undefined],
		["zoho-crm", "body_field", ""],
		["render", "tolerance_seconds", "unknown"],
		["gmail", "keys", ""],
		["gmail", "claims", []],
		["netlify", "algorithm", ""],
		["netlify", "issuer", undefined],
	])) {
		await t.test(`${id} ${path}`, () => {
			const { reference, folder } = catalog.find((entry) => entry.id === id)
			const malformed = structuredClone(reference)
			malformed.surfaces.events.verify[path] = value
			assert.throws(
				() => validateReference(malformed, folder),
				(/** @type {Error} */ error) =>
					error.message.includes(`reference.surfaces.events.verify.${path}`),
			)
		})
	}
})

void test("preserves the upstream Basic and path credential send forms", () => {
	for (const [id, variant, malformed] of /** @type {Array<[string, string, unknown]>} */ ([
		["mailgun", "basic", { username: "example", password: false }],
		["telegram", "path", "/multiple/segments/{token}"],
	])) {
		const { reference, folder } = catalog.find((entry) => entry.id === id)
		const entry = structuredClone(reference)
		const send = entry.surfaces.api.accepts.find(
			(acceptance) => acceptance.send?.[variant] !== undefined,
		).send
		validateReference(entry, folder)
		send[variant] = malformed
		assert.throws(
			() => validateReference(entry, folder),
			(/** @type {Error} */ error) => error.message.includes(`send.${variant}`),
		)
	}
})

// A host returns these steps from its API, prints them in a terminal and shows them in a UI, so
// a step says what to do at the vendor, never where something goes in one host's screens.
const hostPhrasing =
	/\bbox(?:es)?\s+below\b|\bbelow(?:[.,]|$)|\band\s+connect\b|\bhere\b|\bthis\s+(?:page|form|screen)\b/iu

void test("no setup step or credential help points at one host's screens", () => {
	for (const { folder, file, reference } of catalog) {
		const texts = [
			...(reference?.surfaces?.events?.setup ?? []).map((step) =>
				typeof step === "string" ? step : step.text,
			),
			...Object.values(reference?.credentials ?? {}).flatMap((credential) => [
				...(credential?.client?.setup ?? []),
				...(credential?.fields ?? []).flatMap((field) => field.help ?? []),
			]),
		]
		for (const text of texts) {
			assert.doesNotMatch(text, hostPhrasing, `${folder}/${file}`)
		}
	}
})

void test("a setup step marked always needs a registration and cannot name the events address", () => {
	const reference = referenceFixture()
	const events = /** @type {any} */ (reference.surfaces.events)
	const registers = {
		credential: "oauth",
		request: "POST /hooks",
		body: { url: "{events_url}" },
		secret: { held: true },
	}
	events.setup = ["Copy the signing secret.", { text: "Install the app.", when: "always" }]
	assert.throws(
		() => validateReference(reference, "services"),
		/reference\.surfaces\.events\.setup\.1\.when: always needs a subscribe request/u,
	)
	events.subscribe = registers
	assert.doesNotThrow(() => validateReference(reference, "services"))
	for (const [step, message] of /** @type {Array<[unknown, RegExp]>} */ ([
		[{ text: "Install the app.", when: "manual" }, /setup\.1\.when: expected always/u],
		[{ text: "Install the app." }, /setup\.1\.when: expected always/u],
		[{ text: " ", when: "always" }, /setup\.1: expected a step's text/u],
		[{ text: "Install the app.", when: "always", note: "x" }, /setup\.1: expected a step's text/u],
		[{ text: "Enter {events_url}.", when: "always" }, /setup\.1: a step naming \{events_url\}/u],
		["", /setup\.1: expected a step's text/u],
	])) {
		events.setup = ["Copy the signing secret.", step]
		assert.throws(() => validateReference(reference, "services"), message)
	}
	events.setup = []
	assert.throws(() => validateReference(reference, "services"), /setup: expected a list of steps/u)
})
