import assert from "node:assert/strict"
import { createHash } from "node:crypto"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { parse } from "yaml"
import { apiOAuth, checkRequest, readCheck } from "@checkfu/integrations/api"
import { mcpSetup } from "@checkfu/integrations/mcp-setup"
import { fakeService } from "@checkfu/integrations/testing"
import { allowedHosts, validateDefinition } from "@checkfu/integrations/validate"
import { api } from "../dist/generated/api.js"

/** @type {Record<string, any>} */
const plans = api
const load = (id) =>
	parse(readFileSync(new URL(`../catalog/services/${id}.yaml`, import.meta.url), "utf8"))
const oauthIds = Object.keys(plans).filter(
	(id) => Object.keys(plans[id].oauthCredentials ?? {}).length > 0,
)

/** A valid value for each setting: its first choice, or the vendor's own placeholder. */
const sampleSettings = (id) =>
	Object.fromEntries(
		(plans[id].settings ?? []).flatMap((field) => {
			const value = field.default ?? field.choices?.[0]?.value ?? field.placeholder
			return value === undefined ? [] : [[field.id, value]]
		}),
	)

void test("every OAuth credential an API accepts yields a complete option", () => {
	let count = 0
	const unstated = []
	for (const id of oauthIds) {
		const expected = (plans[id].api.accepts ?? []).filter(({ credential }) =>
			Object.hasOwn(plans[id].oauthCredentials, credential),
		)
		const options = apiOAuth(id, sampleSettings(id))
		assert.deepEqual(
			options.map((option) => option.id),
			expected.map(({ credential }) => credential),
			id,
		)
		for (const option of options) {
			count++
			assert.equal(option.kind, "oauth", id)
			assert.ok(option.ready, `${id} needs ${"needs" in option ? option.needs : ""}`)
			assert.ok(option.label.length > 0, id)
			for (const address of [option.authorizationUrl, option.tokenUrl, option.refresh?.url]) {
				if (address !== undefined) {
					const url = new URL(address)
					assert.equal(url.protocol, "https:", id)
					assert.equal(/[{}]/u.test(address), false, id)
					assert.equal(url.search + url.hash + url.username + url.password, "", id)
				}
			}
			assert.ok(
				[null, "client_secret_post", "client_secret_basic", "none"].includes(option.clientAuth),
				id,
			)
			if (option.clientAuth === null) {
				unstated.push(id)
			}
			assert.ok(option.scopeSeparator.length > 0, id)
			assert.ok(
				option.scopes.every((scope) => typeof scope === "string" && scope !== ""),
				id,
			)
			assert.equal(option.send.value.split("{access_token}").length, 2, id)
			assert.equal(/\{(?!access_token\})/u.test(option.send.value), false, id)
			assert.ok(option.clientSetup.length > 0, id)
			assert.ok(
				option.clientSetup.every((step) => typeof step === "string"),
				id,
			)
		}
	}
	// One per curated service on 2026-12-12. A new one is expected to raise this.
	assert.equal(count, 73)
	// These definitions do not state how the client authenticates; their vendor pages show a
	// JSON body, query parameters or no request at all.
	assert.deepEqual(unstated, ["basecamp", "digitalocean", "servicenow", "square", "webflow"])
})

void test("the token header is Bearer unless the accepted credential states another", () => {
	const [asana] = apiOAuth("asana")
	assert.deepEqual(asana.ready && asana.send, {
		header: "Authorization",
		value: "Bearer {access_token}",
	})
	const [zoho] = apiOAuth("zoho-crm", { accounts_host: "accounts.zoho.eu" })
	assert.deepEqual(zoho.ready && zoho.send, {
		header: "Authorization",
		value: "Zoho-oauthtoken {access_token}",
	})
	const exceptions = oauthIds.flatMap((id) =>
		apiOAuth(id, sampleSettings(id)).flatMap((option) =>
			option.ready && option.send.value !== "Bearer {access_token}" ? [id] : [],
		),
	)
	assert.deepEqual(exceptions, ["zoho-crm"])
})

void test("an option reports the facts of its definition", () => {
	const [gitlab] = apiOAuth("gitlab")
	assert.ok(gitlab.ready)
	assert.equal(gitlab.authorizationUrl, "https://gitlab.com/oauth/authorize")
	assert.equal(gitlab.tokenUrl, "https://gitlab.com/oauth/token")
	assert.equal(gitlab.clientAuth, "client_secret_post")
	assert.deepEqual(gitlab.refresh, {
		rotates: true,
		includeRedirectUri: true,
		defaultLifetimeSeconds: 7200,
	})
	assert.equal(gitlab.scopeSeparator, " ")
	const [zoho] = apiOAuth("zoho-crm", { accounts_host: "accounts.zoho.eu" })
	assert.ok(zoho.ready)
	assert.equal(zoho.scopeSeparator, ",")
	assert.deepEqual(zoho.authorizationParams, { access_type: "offline" })
	const [square] = apiOAuth("square")
	assert.ok(square.ready)
	assert.equal(square.refresh, null)
	assert.equal(square.clientAuth, null)
	const [parallel] = apiOAuth("parallel")
	assert.ok(parallel.ready)
	assert.equal(parallel.refresh?.url, "https://platform.parallel.ai/getServiceKeys/token")
	assert.equal(parallel.clientAuth, "none")
	// The setup steps keep the placeholder for the host's callback, as mcpSetup's do.
	const [github] = apiOAuth("github")
	const mcp = mcpSetup("github")?.authentication.find(
		(entry) => entry.kind === "oauth" && entry.label === github.label,
	)
	assert.deepEqual(mcp?.kind === "oauth" && mcp.clientSetup, github.clientSetup)
	assert.ok(github.clientSetup.some((step) => step.includes("{redirect_url}")))
	assert.deepEqual(apiOAuth("stripe"), [])
	assert.deepEqual(apiOAuth("no-such-service"), [])
	// A definition object reads the same as its catalog id.
	assert.deepEqual(apiOAuth(load("gitlab")), apiOAuth("gitlab"))
})

void test("templated addresses resolve through settings under the base address rule", () => {
	const pending = oauthIds.flatMap((id) =>
		apiOAuth(id).flatMap((option) => ("needs" in option ? [[id, option.needs]] : [])),
	)
	assert.deepEqual(pending, [
		["docusign", ["environment"]],
		["figma", ["version"]],
		["mattermost", ["host"]],
		["netsuite", ["account"]],
		["okta", ["host"]],
		["servicenow", ["host"]],
		["zendesk", ["subdomain"]],
		["zoho-crm", ["accounts_host"]],
	])
	const [zendesk] = apiOAuth("zendesk", { subdomain: "acme" })
	assert.equal(zendesk.ready && zendesk.tokenUrl, "https://acme.zendesk.com/oauth/tokens")
	const [okta] = apiOAuth("okta", { host: "acme.okta.com" })
	assert.equal(okta.ready && okta.authorizationUrl, "https://acme.okta.com/oauth2/v1/authorize")
	const [figma] = apiOAuth("figma", { version: "common" })
	assert.ok(figma.ready && new URL(figma.refresh?.url ?? "").hostname.length > 0)
	/** @type {ReadonlyArray<readonly [string, Record<string, string>]>} */
	const refused = [
		["okta", { host: "acme.okta.com.attacker.example" }],
		["okta", { host: "attacker.example/x" }],
		["okta", { host: "acme.okta.com@attacker.example" }],
		["zoho-crm", { accounts_host: "accounts.attacker.example" }],
		["zendesk", { subdomain: "acme.attacker.example/x" }],
		["gitlab", { host: "gitlab.example/path" }],
		["docusign", { environment: "attacker.example" }],
	]
	for (const [id, settings] of refused) {
		const [option] = apiOAuth(id, settings)
		assert.equal(option.ready, false, `${id} ${JSON.stringify(settings)}`)
		assert.equal("tokenUrl" in option, false)
		assert.ok(option.label.length > 0 && option.clientSetup.length > 0)
	}
})

void test("every option's addresses are among the definition's allowed hosts", async () => {
	for (const id of oauthIds) {
		const { default: definition } = await import(`@checkfu/integrations/services/${id}`)
		const settings = sampleSettings(id)
		const hosts = new Set(
			allowedHosts(definition, settings).flatMap((entry) =>
				entry.kind === "host" ? [entry.host] : [],
			),
		)
		for (const option of apiOAuth(definition, settings)) {
			assert.ok(option.ready, id)
			for (const address of [option.authorizationUrl, option.tokenUrl, option.refresh?.url]) {
				assert.ok(address === undefined || hosts.has(new URL(address).host), `${id} ${address}`)
			}
		}
	}
})

void test("the validator refuses an OAuth credential a host could not use", () => {
	/** @type {ReadonlyArray<{ change: (definition: any) => void, expected: RegExp }>} */
	const cases = [
		{
			change: ({ reference }) =>
				(reference.credentials.app.authorization_url = "http://gitlab.com/a"),
			expected: /authorization_url: expected an HTTPS URL/u,
		},
		{
			change: ({ reference }) => (reference.credentials.app.token_url = "http://gitlab.com/t"),
			expected: /token_url: expected an HTTPS URL/u,
		},
		{
			change: ({ reference }) => (reference.credentials.app.client_auth = "private_key_jwt"),
			expected: /client_auth: expected client_secret_post, client_secret_basic, none/u,
		},
		{
			change: ({ reference }) => (reference.credentials.app.refresh.url = "http://gitlab.com/r"),
			expected: /refresh\.url: expected an HTTPS URL/u,
		},
		{
			change: ({ reference }) => {
				const row = reference.surfaces.api.accepts.find(({ credential }) => credential === "app")
				row.send = { basic: { username: "{token}", password: "" } }
			},
			expected: /send: expected one header with one placeholder for an OAuth access token/u,
		},
		{
			change: ({ reference }) => {
				const row = reference.surfaces.api.accepts.find(({ credential }) => credential === "app")
				row.send = { header: "Authorization", value: "Bearer {id} {token}" }
			},
			expected: /send: expected one header with one placeholder for an OAuth access token/u,
		},
	]
	validateDefinition(load("gitlab"))
	for (const { change, expected } of cases) {
		const definition = load("gitlab")
		change(definition)
		assert.throws(() => validateDefinition(definition), expected)
	}
})

const form = (fields) => ({
	method: "POST",
	headers: { "content-type": "application/x-www-form-urlencoded" },
	body: new URLSearchParams(fields).toString(),
})

void test("the fake vendor answers a code sign-in, a refresh and a check with the issued token", async () => {
	const definition = load("gitlab")
	const client = { clientId: "client-1", clientSecret: "secret-1" }
	const fake = fakeService(definition, { credentials: {}, oauth: { app: client } })
	const [option] = apiOAuth(definition)
	assert.ok(option.ready)
	const verifier = "verifier-0123456789-0123456789-0123456789-01"
	const challenge = createHash("sha256").update(verifier).digest("base64url")
	const redirect = "https://host.example/callback"
	const authorization = {
		response_type: "code",
		client_id: "client-1",
		redirect_uri: redirect,
		state: "state-1",
		code_challenge: challenge,
		code_challenge_method: "S256",
	}
	assert.throws(() => fake.authorize("app", { ...authorization, client_id: "other" }), /client_id/u)
	assert.throws(() => fake.authorize("app", { ...authorization, response_type: "token" }), /code/u)
	assert.throws(() => fake.authorize("nope", authorization), /no OAuth client/u)
	const { code, redirectUrl } = fake.authorize("app", authorization)
	assert.equal(redirectUrl, `${redirect}?code=${code}&state=state-1`)

	const exchange = (changes = {}, id = code) =>
		fake(
			option.tokenUrl,
			form({
				grant_type: "authorization_code",
				code: id,
				redirect_uri: redirect,
				code_verifier: verifier,
				client_id: "client-1",
				client_secret: "secret-1",
				...changes,
			}),
		)
	const wrongClient = await exchange({ client_secret: "other" })
	assert.equal(wrongClient.status, 401)
	assert.deepEqual(await wrongClient.json(), { error: "invalid_client" })
	const wrongCode = await exchange({}, "code_other")
	assert.equal(wrongCode.status, 400)
	assert.deepEqual(await wrongCode.json(), { error: "invalid_grant" })
	for (const changes of [{ redirect_uri: "https://host.example/other" }, { code_verifier: "x" }]) {
		const fresh = fake.authorize("app", authorization)
		assert.deepEqual(await (await exchange(changes, fresh.code)).json(), { error: "invalid_grant" })
		// A failed exchange spends the code.
		assert.equal((await exchange({}, fresh.code)).status, 400)
	}
	const granted = await exchange()
	assert.equal(granted.status, 200)
	/** @type {any} */
	const tokens = await granted.json()
	assert.equal(tokens.token_type, "Bearer")
	assert.equal(tokens.expires_in, 3600)
	assert.equal((await exchange()).status, 400, "a code works once")

	const check = checkRequest(definition, "app")
	assert.equal((await fake(check.clone())).status, 401)
	const headers = new Headers(check.headers)
	headers.set(option.send.header, option.send.value.replace("{access_token}", tokens.access_token))
	const checked = await readCheck(definition, await fake(new Request(check.url, { headers })))
	assert.equal(checked.ok, true)
	assert.equal(fake.calls.at(-1)?.credential, "app")

	const refresh = (token) =>
		fake(
			option.tokenUrl,
			form({
				grant_type: "refresh_token",
				refresh_token: token,
				client_id: "client-1",
				client_secret: "secret-1",
			}),
		)
	/** @type {any} */
	const renewed = await (await refresh(tokens.refresh_token)).json()
	assert.notEqual(renewed.access_token, tokens.access_token)
	// This definition says refresh tokens rotate, so the old one is spent.
	assert.notEqual(renewed.refresh_token, tokens.refresh_token)
	assert.deepEqual(await (await refresh(tokens.refresh_token)).json(), { error: "invalid_grant" })
	fake.revoke(renewed.refresh_token)
	const revoked = await refresh(renewed.refresh_token)
	assert.equal(revoked.status, 400)
	assert.deepEqual(await revoked.json(), { error: "invalid_grant" })
	fake.revoke(renewed.access_token)
	headers.set(option.send.header, option.send.value.replace("{access_token}", renewed.access_token))
	assert.equal((await fake(new Request(check.url, { headers }))).status, 401)
})

void test("the fake vendor takes client credentials the way the definition states", async () => {
	const basic = `Basic ${Buffer.from("client-1:secret-1").toString("base64")}`
	const grant = (fake, id, option, parts) => {
		const [extra, headers] = parts
		const { code } = fake.authorize(id, { response_type: "code", client_id: "client-1" })
		const request = form({ grant_type: "authorization_code", code, ...extra })
		return fake(option.tokenUrl, { ...request, headers: { ...request.headers, ...headers } })
	}
	const inBody = { client_id: "client-1", client_secret: "secret-1" }
	/** @type {ReadonlyArray<readonly [string, Record<string, string>, string | undefined, ReadonlyArray<Record<string, string>>, ReadonlyArray<Record<string, string>>]>} */
	const cases = [
		// [service, settings, client secret, accepted, refused]
		["okta", { host: "acme.okta.com" }, "secret-1", [{}, { authorization: basic }], [inBody, {}]],
		["asana", {}, "secret-1", [inBody, {}], [{}, { authorization: basic }]],
		["firecrawl", {}, undefined, [{ client_id: "client-1" }, {}], [inBody, {}]],
		// A definition that states no method takes either standard one.
		["square", {}, "secret-1", [inBody, {}], [{}, {}]],
		["square", {}, "secret-1", [{}, { authorization: basic }], [inBody, { authorization: basic }]],
	]
	for (const [id, settings, clientSecret, accepted, refused] of cases) {
		const definition = load(id)
		const [option] = apiOAuth(definition, settings)
		assert.ok(option.ready, id)
		const fake = fakeService(definition, {
			credentials: {},
			settings,
			oauth: {
				[option.id]: {
					clientId: "client-1",
					...(clientSecret === undefined ? {} : { clientSecret }),
				},
			},
		})
		assert.equal((await grant(fake, option.id, option, accepted)).status, 200, id)
		const denied = await grant(fake, option.id, option, refused)
		assert.equal(denied.status, 401, id)
		assert.deepEqual(await denied.json(), { error: "invalid_client" }, id)
	}
	// Without a registered client the token address is not served.
	const plain = fakeService(load("asana"), { credentials: {} })
	assert.equal((await plain("https://app.asana.com/-/oauth_token", form({}))).status, 404)
	assert.throws(() => plain.authorize("api_app", {}), /no OAuth client/u)
})
