import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { parse } from "yaml"
import { validateReference } from "../scripts/catalog-yaml.mjs"
import {
	channelReplyRequest,
	receiveChannelDeliveries,
} from "@checkfu/integrations/channel-messages"
import { channelSigningKeys, signedChannelDelivery } from "@checkfu/integrations/testing"

const id = "microsoft-teams"
const nowMs = Date.parse("2026-12-12T00:00:00Z")
const audience = "0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
const keys = await channelSigningKeys(id, { nowMs })
assert.ok(keys)
const jwt = { audience, keySet: keys.keySet }
const encoder = new TextEncoder()
const decoder = new TextDecoder()
const base64Url = (value) => Buffer.from(value).toString("base64url")

/** Build a delivery, optionally changing the body the token does not sign. */
async function delivery(input = {}, change = (body) => body) {
	const built = await signedChannelDelivery(id, { text: "Hello", ...input }, "", {
		nowMs,
		jwt: { keys, audience },
	})
	assert.equal(built.ok, true)
	const body = change(JSON.parse(decoder.decode(await built.request.arrayBuffer())))
	return {
		message: built.message,
		request: { body: encoder.encode(JSON.stringify(body)), headers: built.request.headers },
	}
}

/**
 * Replace the token of a built delivery with one whose header or claims are changed.
 * @param {{ request: { body: Uint8Array, headers: Headers } }} built
 * @param {{ header?: (value: any) => any, claims?: (value: any) => any, sign?: (signed: string) => any }} change
 */
async function retoken(
	{ request },
	{ header = (value) => value, claims = (value) => value, sign },
) {
	const [head, payload] = request.headers.get("authorization").slice(7).split(".")
	const read = (part) => JSON.parse(Buffer.from(part, "base64url").toString())
	const signed = `${base64Url(JSON.stringify(header(read(head))))}.${base64Url(
		JSON.stringify(claims(read(payload))),
	)}`
	const signature =
		sign === undefined
			? new Uint8Array(
					await crypto.subtle.sign("RSASSA-PKCS1-v1_5", keys.privateKey, encoder.encode(signed)),
				)
			: await sign(signed)
	const headers = new Headers(request.headers)
	headers.set("authorization", `Bearer ${signed}.${base64Url(signature)}`)
	return { body: request.body, headers }
}

const receive = (request, /** @type {any} */ options = { nowMs, jwt }) =>
	receiveChannelDeliveries(id, request, [], options)
const messagesOf = (deliveries) => deliveries?.flatMap((entry) => entry.messages)

void test("a one-to-one message proven by the vendor's token is read with its reply address", async () => {
	const built = await delivery({ kind: "direct" })
	const deliveries = await receive(built.request)
	assert.equal(deliveries?.length, 1)
	assert.equal(deliveries[0].proof, "jwt")
	assert.equal("account" in deliveries[0], false, "a token does not sign the body")
	assert.deepEqual(deliveries[0].messages, [built.message])
	assert.equal(built.message.kind, "direct")
	assert.equal(built.message.base, "https://smba.trafficmanager.net/fixture")
	assert.equal(built.message.route, "account_fixture_1")
})

void test("no token, no keys or no audience is never a delivery", async () => {
	const built = await delivery()
	assert.equal(await receive(built.request, { nowMs }), null)
	const bare = new Headers(built.request.headers)
	bare.delete("authorization")
	assert.equal(await receive({ body: built.request.body, headers: bare }), null)
	const other = await channelSigningKeys(id, { nowMs })
	assert.equal(
		await receive(built.request, { nowMs, jwt: { audience, keySet: other.keySet } }),
		null,
		"a token signed by another key",
	)
})

void test("a token from another issuer is refused", async () => {
	const request = await retoken(await delivery(), {
		claims: (claims) => ({ ...claims, iss: "https://issuer.example" }),
	})
	assert.equal(await receive(request), null)
})

void test("a token addressed to another bot is refused", async () => {
	const built = await delivery()
	assert.equal(
		await receive(built.request, {
			nowMs,
			jwt: { audience: "11111111-2222-4333-8444-555555555555", keySet: keys.keySet },
		}),
		null,
	)
	const request = await retoken(built, {
		claims: (claims) => ({ ...claims, aud: "11111111-2222-4333-8444-555555555555" }),
	})
	assert.equal(await receive(request), null)
})

void test("an expired token and a token not yet valid are refused past the five-minute tolerance", async () => {
	const built = await delivery()
	const hour = 3_600_000
	const fetched = { audience, keySet: { ...keys.keySet, fetchedAtMs: nowMs - hour } }
	const at = (time) => receive(built.request, { nowMs: time, jwt: fetched })
	assert.notEqual(await at(nowMs + hour + 299_000), null)
	assert.equal(await at(nowMs + hour + 301_000), null)
	assert.notEqual(await at(nowMs - 299_000), null)
	assert.equal(await at(nowMs - 301_000), null)
	assert.equal(
		await receive(built.request, { nowMs: nowMs + 25 * hour, jwt: fetched }),
		null,
		"keys fetched more than a day ago",
	)
})

void test("an unsigned token is refused", async () => {
	const request = await retoken(await delivery(), {
		header: (header) => ({ ...header, alg: "none" }),
		sign: () => new Uint8Array(),
	})
	assert.equal(await receive(request), null)
})

void test("a token signed with the public key as an HMAC secret is refused", async () => {
	const [publicKey] = /** @type {ReadonlyArray<any>} */ (keys.keySet.keys)
	for (const secret of [JSON.stringify(publicKey), publicKey.n]) {
		const key = await crypto.subtle.importKey(
			"raw",
			encoder.encode(secret),
			{ name: "HMAC", hash: "SHA-256" },
			false,
			["sign"],
		)
		const sign = async (signed) =>
			new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(signed)))
		const built = await delivery()
		const hmac = await retoken(built, { header: (header) => ({ ...header, alg: "HS256" }), sign })
		assert.equal(await receive(hmac), null)
		// The same bytes under the expected algorithm name are not a valid signature either.
		assert.equal(await receive(await retoken(built, { sign })), null)
	}
})

void test("the service address must be the one the token names", async () => {
	const moved = await delivery({}, (body) => ({
		...body,
		serviceUrl: "https://smba.infra.gcc.teams.microsoft.com/fixture/",
	}))
	assert.equal(await receive(moved.request), null, "an allowed host the token does not name")
	const missing = await retoken(await delivery(), {
		claims: ({ serviceurl: _, ...claims }) => claims,
	})
	assert.equal(await receive(missing), null, "a token without the claim")
	const respelled = await delivery({}, (body) => ({
		...body,
		serviceUrl: "https://SMBA.trafficmanager.net/fixture",
	}))
	assert.equal(
		messagesOf(await receive(respelled.request))?.[0]?.base,
		"https://smba.trafficmanager.net/fixture",
		"letter case and a trailing slash do not distinguish two addresses",
	)
})

void test("a service address off the listed hosts yields no message, even when the token names it", async () => {
	for (const base of [
		"https://attacker.example/teams/",
		"https://smba.trafficmanager.net.attacker.example/teams/",
		"http://smba.trafficmanager.net/teams/",
		"https://user:pass@smba.trafficmanager.net/teams/",
		"https://smba.trafficmanager.net:8443/teams/",
		"https://smba.trafficmanager.net/teams/?next=1",
		"https://smba.trafficmanager.net/teams/#part",
	]) {
		const built = await delivery({ base })
		const deliveries = await receive(built.request)
		assert.deepEqual(messagesOf(deliveries), [], base)
	}
})

void test("a group or channel message is admitted only when it mentions the bot", async () => {
	const mentioned = await delivery({ kind: "shared" })
	assert.deepEqual(messagesOf(await receive(mentioned.request)), [mentioned.message])
	assert.equal(mentioned.message.kind, "shared")
	const cases = {
		"no mention": (body) => ({ ...body, entities: [] }),
		"no entity list": ({ entities: _, ...body }) => body,
		"a mention of someone else": (body) => ({
			...body,
			entities: [{ type: "mention", mentioned: { id: "29:someone-else" } }],
		}),
		"another kind of entity naming the bot": (body) => ({
			...body,
			entities: [{ type: "clientInfo", mentioned: { id: body.recipient.id } }],
		}),
		"an unknown conversation type": (body) => ({
			...body,
			conversation: { ...body.conversation, conversationType: "unknown" },
		}),
	}
	for (const [name, change] of Object.entries(cases)) {
		const built = await delivery({ kind: "shared" }, change)
		assert.deepEqual(messagesOf(await receive(built.request)), [], name)
	}
})

void test("messages from a bot and from the app itself are dropped", async () => {
	const fromBot = await delivery({}, (body) => ({ ...body, from: { ...body.from, role: "bot" } }))
	assert.deepEqual(messagesOf(await receive(fromBot.request)), [])
	const echo = await delivery({}, (body) => ({ ...body, recipient: { id: body.from.id } }))
	assert.deepEqual(messagesOf(await receive(echo.request)), [])
})

void test("a reply goes to the verified service address and nowhere else", async () => {
	const built = await delivery({ space: "19:meeting_fixture@thread.v2", kind: "shared" })
	const [message] = messagesOf(await receive(built.request))
	const reply = channelReplyRequest(id, message, "Hi")
	assert.equal(reply.credential, "bot")
	assert.equal(reply.request.method, "POST")
	assert.equal(
		reply.request.url,
		"https://smba.trafficmanager.net/fixture/v3/conversations/19%3Ameeting_fixture%40thread.v2/activities",
	)
	assert.deepEqual(await reply.request.json(), { type: "message", text: "Hi" })
	assert.equal(reply.request.headers.has("authorization"), false, "the host supplies the bearer")
	for (const base of [
		undefined,
		"https://attacker.example/teams",
		"https://smba.trafficmanager.net@attacker.example/teams",
		"https://smba.trafficmanager.net/teams?x=1",
		"http://smba.trafficmanager.net/teams",
	]) {
		assert.throws(
			() => channelReplyRequest(id, { ...message, base }, "Hi"),
			/Invalid channel service address/u,
			String(base),
		)
	}
})

void test("the hosts a reply may go to are listed for the host's own allow-list", async () => {
	const { allowedHosts } = await import("@checkfu/integrations/validate")
	const { default: teams } = await import("@checkfu/integrations/services/microsoft-teams")
	const hosts = allowedHosts(teams, { tenant: "0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d" })
	assert.equal(
		hosts.some((entry) => entry.kind === "delivery"),
		false,
	)
	for (const host of [
		"smba.trafficmanager.net",
		"smba.infra.gcc.teams.microsoft.com",
		"smba.infra.gov.teams.microsoft.us",
		"smba.infra.dod.teams.microsoft.us",
	]) {
		assert.ok(
			hosts.some((entry) => entry.kind === "host" && entry.host === host),
			host,
		)
	}
})

void test("a token channel must state every fact its proof and admission rest on", () => {
	const source = readFileSync(new URL(`../catalog/services/${id}.yaml`, import.meta.url), "utf8")
	const refused = (change, pattern) => {
		const definition = parse(source)
		change(definition.reference.surfaces)
		assert.throws(() => validateReference(definition.reference, "services"), pattern)
	}
	assert.doesNotThrow(() => validateReference(parse(source).reference, "services"))
	refused(({ events }) => delete events.verify.keys, /verify\.keys/u)
	refused(({ events }) => delete events.verify.issuer, /verify\.issuer/u)
	refused(({ events }) => delete events.verify.audience, /verify\.audience/u)
	refused(({ events }) => (events.verify.audience = "{credential.other}"), /verify\.audience/u)
	refused(({ events }) => (events.verify.algorithm = "none"), /RS256 only/u)
	refused(({ events }) => (events.verify.algorithm = "HS256"), /RS256 only/u)
	refused(({ events }) => delete events.verify.skew_seconds, /time limits/u)
	refused(({ events }) => delete events.verify.keys_max_age_seconds, /time limits/u)
	refused(({ events }) => delete events.verify.address_claims, /address_claims/u)
	refused(({ channel }) => delete channel.base_hosts, /base_hosts/u)
	refused(({ channel }) => (channel.base_hosts = []), /base_hosts/u)
	refused(({ channel }) => (channel.base_hosts = ["*.example.com"]), /base_hosts/u)
	refused(({ channel }) => delete channel.messages[0].when, /one-to-one/u)
	refused(({ channel }) => delete channel.messages[1].mention, /mention of the bot/u)
	refused(({ channel }) => delete channel.messages[2].mention.equals, /mention/u)
	refused(({ channel }) => (channel.messages[0].skip_when = [{}]), /skip_when/u)
})
