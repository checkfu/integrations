import assert from "node:assert/strict"
import { createHmac } from "node:crypto"
import { test } from "node:test"
import fc from "fast-check"
import github from "@checkfu/integrations/services/github"
import { actionRequest, checkRequest, credentialHeaders } from "@checkfu/integrations/api"
import { verifyWebhook } from "@checkfu/integrations/webhooks"
import { validateDefinition } from "@checkfu/integrations/validate"

const label = fc.stringMatching(/^[a-z][a-z0-9]{2,11}$/u)
const segment = fc.stringMatching(/^[a-z][a-z0-9_-]{0,11}$/u)
const secret = fc.stringMatching(/^[A-Za-z0-9_]{12,40}$/u)

const hostile = fc.oneof(
	fc.string(),
	fc.constantFrom(
		"../x",
		"/../../etc",
		"a/b",
		"a?b=c",
		"a#b",
		"@evil.example",
		"https://evil.example/",
		"%2e%2e%2f",
		"a\r\nX-Injected: 1",
	),
)

const send = fc.oneof(
	fc.record({
		header: fc.constantFrom("Authorization", "X-Api-Key", "X-Auth-Token"),
		value: fc.constantFrom("Bearer {token}", "{token}", "Token {token}"),
	}),
	fc.constant({ basic: { username: "{token}", password: "x" } }),
)

const action = fc.record({
	verb: fc.constantFrom("GET", "POST", "DELETE"),
	collection: segment,
	queried: fc.boolean(),
})

// A small service definition, filtered by the real validator so only accepted ones are used.
const definition = fc
	.record({
		id: fc.stringMatching(/^[a-z][a-z0-9-]{2,15}$/u),
		domain: label.map((name) => `${name}.com`),
		apiHost: fc.boolean(),
		version: fc.integer({ min: 1, max: 3 }),
		send,
		check: fc.array(segment, { minLength: 1, maxLength: 3 }),
		actions: fc.uniqueArray(action, {
			minLength: 1,
			maxLength: 2,
			selector: (item) => item.collection,
		}),
	})
	.map(
		({ id, domain, apiHost, version, send: rule, check, actions }) =>
			/** @type {any} */ ({
				format: 1,
				id,
				name: "Generated",
				reference: {
					domain,
					categories: ["payments"],
					credentials: {
						key: {
							type: "secret",
							label: "Key",
							permissions: "Reads items.",
							fields: [{ id: "token", label: "Key", secret: true }],
						},
					},
					sources: { api: { read: "2026-12-10", from: [`https://${domain}/docs`] } },
					surfaces: {
						api: {
							type: "actions",
							base_url: apiHost ? `https://api.${domain}` : `https://${domain}/api/v${version}`,
							accepts: [{ credential: "key", send: rule }],
							check: { request: `GET /${check.join("/")}` },
							actions: actions.map(({ verb, collection, queried }, index) => ({
								name: `act_${index}`,
								request: `${verb} /${collection}/{item}`,
								summary: "Act on one item.",
								input: queried ? { q: { type: "string", in: "query" } } : {},
							})),
						},
					},
				},
			}),
	)
	.filter((candidate) => validateDefinition(candidate, { issues: true }).ok)

const pathSegments = (url) => new URL(url).pathname.split("/").filter((part) => part !== "")
const api = (candidate) => candidate.reference.surfaces.api

// Builds a request, or returns the documented refusal: a plain Error. Anything else fails the property.
function attempt(build) {
	try {
		return build()
	} catch (error) {
		assert.ok(error instanceof Error && error.constructor === Error, `threw ${String(error)}`)
		return null
	}
}

const runs = { numRuns: 300 }

void test("a built request keeps the definition's host and the template's segments", () => {
	fc.assert(
		fc.property(definition, hostile, hostile, (candidate, item, q) => {
			const base = new URL(api(candidate).base_url)
			const check = checkRequest(candidate, "key")
			assert.equal(new URL(check.url).host, base.host)
			for (const { name, request } of api(candidate).actions) {
				const built = attempt(() =>
					actionRequest(candidate, name, {
						item,
						...(api(candidate).actions.find((a) => a.name === name).input.q ? { q } : {}),
					}),
				)
				if (built === null) {
					continue
				}
				assert.equal(new URL(built.url).host, base.host)
				assert.equal(
					pathSegments(built.url).length,
					pathSegments(base).length + request.split(" ")[1].split("/").filter(Boolean).length,
				)
			}
		}),
		runs,
	)
})

void test("no built header holds a line break", () => {
	fc.assert(
		fc.property(definition, hostile, hostile, (candidate, item, value) => {
			for (const { name } of api(candidate).actions) {
				const built = attempt(() => actionRequest(candidate, name, { item }))
				if (built !== null) {
					for (const [, header] of built.headers) {
						assert.doesNotMatch(header, /[\r\n]/u)
					}
				}
			}
			const headers = attempt(() => credentialHeaders(candidate, "key", { token: value }))
			if (headers !== null) {
				for (const [, header] of headers) {
					assert.doesNotMatch(header, /[\r\n]/u)
				}
			}
		}),
		runs,
	)
})

void test("the credential goes only where its send rule says", () => {
	fc.assert(
		fc.property(definition, secret, (candidate, token) => {
			const rule = api(candidate).accepts[0].send
			const headers = credentialHeaders(candidate, "key", { token })
			const named = "basic" in rule ? "authorization" : rule.header.toLowerCase()
			assert.deepEqual([...headers.keys()], [named])
			const value = headers.get(named)
			assert.ok("basic" in rule ? value.startsWith("Basic ") : value.includes(token))
			const check = checkRequest(candidate, "key")
			assert.ok(!check.url.includes(token))
			for (const [, header] of check.headers) {
				assert.ok(!header.includes(token))
			}
		}),
		runs,
	)
})

void test("an accepted definition builds its credential check", () => {
	fc.assert(
		fc.property(definition, (candidate) => {
			assert.equal(new URL(checkRequest(candidate, "key").url).protocol, "https:")
		}),
		runs,
	)
})

// A base_url on another host than reference.domain stays valid: Basecamp's API is 3.basecampapi.com.
void test("a definition the validator rejects is refused by the builders", () => {
	const broken = fc.constantFrom(
		(base) => base.replace("https://", "http://"),
		(base) => base.replace("https://", "https://user:secret@"),
		(base) => `${base}?key=value`,
		(base) => `${base}#fragment`,
	)
	fc.assert(
		fc.property(definition, broken, (candidate, mutate) => {
			const mutated = /** @type {any} */ (structuredClone(candidate))
			api(mutated).base_url = mutate(api(candidate).base_url)
			assert.equal(validateDefinition(mutated, { issues: true }).ok, false)
			assert.throws(() => checkRequest(mutated, "key"))
		}),
		runs,
	)
})

// A generated HMAC rule, signed here with node:crypto rather than the library, then verified by it.
const hmacRule = fc.record({
	algorithm: fc.constantFrom("sha1", "sha256", "sha512"),
	encoding: fc.constantFrom("hex", "base64"),
	header: fc.stringMatching(/^X-[A-Z][a-z]{2,10}-Signature$/u),
	prefix: fc.constantFrom("", "v1=", "sha256="),
})
const webhookSecret = fc.stringMatching(/^[A-Za-z0-9_]{16,40}$/u)
const payload = fc.record({ id: fc.stringMatching(/^evt_[a-z0-9]{4,12}$/u), value: fc.jsonValue() })

void test("a generated HMAC rule verifies what it signs and refuses a changed body", async () => {
	await fc.assert(
		fc.asyncProperty(
			hmacRule,
			webhookSecret,
			payload,
			async ({ algorithm, encoding, header, prefix }, secret, event) => {
				const custom = /** @type {any} */ ({
					...github,
					id: "generated-service",
					name: "Generated",
					reference: {
						...github.reference,
						surfaces: {
							events: {
								verify: {
									type: `hmac_${algorithm}`,
									encoding,
									header,
									header_format: `${prefix}{signature}`,
									signed_content: "{body}",
								},
								event_id: "{body.id}",
							},
						},
					},
				})
				assert.equal(validateDefinition(custom, { issues: true }).ok, true)
				const body = Buffer.from(JSON.stringify(event))
				const signature = createHmac(algorithm, secret).update(body).digest(encoding)
				const headers = new Headers({ [header]: `${prefix}${signature}` })
				const verified = await verifyWebhook(custom, { body, headers }, secret)
				assert.equal(verified.ok, true)
				assert.equal(verified.id, event.id)
				const changed = Buffer.concat([body, Buffer.from(" ")])
				assert.deepEqual(await verifyWebhook(custom, { body: changed, headers }, secret), {
					ok: false,
					reason: "signature",
				})
			},
		),
		{ numRuns: 100 },
	)
})
