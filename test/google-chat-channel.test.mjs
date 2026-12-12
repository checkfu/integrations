import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { parse } from "yaml"
import { validateReference } from "../scripts/catalog-yaml.mjs"
import {
	channelReplyRequest,
	readChannelReply,
	receiveChannelDeliveries,
} from "@checkfu/integrations/channel-messages"
import { channelSigningKeys, signedChannelDelivery } from "@checkfu/integrations/testing"
import { readWebhookKeys } from "@checkfu/integrations/webhooks"

const id = "google-chat"
const nowMs = Date.parse("2026-12-12T00:00:00Z")
const audience = "1234567890"
const keys = await channelSigningKeys(id, { nowMs })
assert.ok(keys)
const encoder = new TextEncoder()
const decoder = new TextDecoder()
const base64Url = (value) => Buffer.from(value).toString("base64url")
const read = (document) => readWebhookKeys(id, new Response(document), { nowMs })
const keySet = await read(keys.keyDocument)
assert.ok(keySet)
const jwt = { audience, keySet }

/** Build a delivery, optionally changing the body the token does not sign. */
async function delivery(input = {}, change = (body) => body) {
	const built = await signedChannelDelivery(id, { text: "Hello", ...input }, "", {
		nowMs,
		jwt: { keys, audience },
	})
	assert.equal(built.ok, true)
	const body = change(JSON.parse(decoder.decode(await built.request.arrayBuffer())))
	return {
		body,
		message: built.message,
		request: { body: encoder.encode(JSON.stringify(body)), headers: built.request.headers },
	}
}

/** Replace the token of a built delivery with one whose header or claims are changed. */
async function retoken(
	{ request },
	/** @type {{ header?: (value: any) => any, claims?: (value: any) => any, sign?: (signed: string) => any }} */ {
		header = (value) => value,
		claims = (value) => value,
		sign,
	},
) {
	const [head, payload] = request.headers.get("authorization").slice(7).split(".")
	const part = (value) => JSON.parse(Buffer.from(value, "base64url").toString())
	const signed = `${base64Url(JSON.stringify(header(part(head))))}.${base64Url(
		JSON.stringify(claims(part(payload))),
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

void test("a direct message proven by the vendor's token is read with its space and thread", async () => {
	const built = await delivery({
		kind: "direct",
		space: "AAAAfixture",
		thread: "spaces/AAAAfixture/threads/T1",
	})
	assert.equal(built.body.type, "MESSAGE")
	assert.equal(built.body.space.name, "spaces/AAAAfixture")
	assert.equal(built.body.space.singleUserBotDm, true)
	const deliveries = await receive(built.request)
	assert.equal(deliveries?.length, 1)
	assert.equal(deliveries[0].proof, "jwt")
	assert.equal("account" in deliveries[0], false, "a token does not sign the body")
	assert.deepEqual(deliveries[0].messages, [built.message])
	assert.equal(built.message.space, "AAAAfixture")
	assert.equal(built.message.thread, "spaces/AAAAfixture/threads/T1")
})

void test("no token, no keys or no audience is never a delivery", async () => {
	const built = await delivery()
	assert.equal(await receive(built.request, { nowMs }), null)
	assert.equal(await receive(built.request, { nowMs, jwt: { keySet } }), null)
	const bare = new Headers(built.request.headers)
	bare.delete("authorization")
	assert.equal(await receive({ body: built.request.body, headers: bare }), null)
	const other = await channelSigningKeys(id, { nowMs })
	assert.equal(
		await receive(built.request, {
			nowMs,
			jwt: { audience, keySet: await read(other.keyDocument) },
		}),
		null,
		"a token signed by another key",
	)
})

void test("a token from another issuer is refused", async () => {
	for (const iss of [
		"https://accounts.google.com",
		"accounts.google.com",
		"chat@system.gserviceaccount.com.example",
	]) {
		assert.equal(
			await receive(await retoken(await delivery(), { claims: (claims) => ({ ...claims, iss }) })),
			null,
			iss,
		)
	}
})

void test("a token addressed to another project is refused", async () => {
	const built = await delivery()
	assert.equal(
		await receive(built.request, { nowMs, jwt: { audience: "9876543210", keySet } }),
		null,
	)
	for (const aud of ["9876543210", 1_234_567_890, "https://receiver.example/webhooks"]) {
		assert.equal(
			await receive(await retoken(built, { claims: (claims) => ({ ...claims, aud }) })),
			null,
			String(aud),
		)
	}
})

void test("an expired token is refused past the five-minute tolerance, and old keys are refused", async () => {
	const built = await delivery()
	const hour = 3_600_000
	const fetched = { audience, keySet: { ...keySet, fetchedAtMs: nowMs + hour } }
	assert.notEqual(
		await receive(built.request, { nowMs: nowMs + hour + 299_000, jwt: fetched }),
		null,
	)
	assert.equal(await receive(built.request, { nowMs: nowMs + hour + 301_000, jwt: fetched }), null)
	const stale = (ageMs) => ({ audience, keySet: { ...keySet, fetchedAtMs: nowMs - ageMs } })
	assert.notEqual(await receive(built.request, { nowMs, jwt: stale(6 * hour) }), null)
	assert.equal(
		await receive(built.request, { nowMs, jwt: stale(6 * hour + 1000) }),
		null,
		"keys fetched more than six hours ago",
	)
})

void test("an unsigned token and an HMAC made with the public key are refused", async () => {
	const unsigned = await retoken(await delivery(), {
		header: (header) => ({ ...header, alg: "none" }),
		sign: () => new Uint8Array(),
	})
	assert.equal(await receive(unsigned), null)
	const [publicKey] = /** @type {ReadonlyArray<any>} */ (keySet.keys)
	const certificateText = Object.values(JSON.parse(keys.keyDocument))[0]
	for (const secret of [JSON.stringify(publicKey), publicKey.n, certificateText]) {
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
		assert.equal(
			await receive(
				await retoken(built, { header: (header) => ({ ...header, alg: "HS256" }), sign }),
			),
			null,
		)
		assert.equal(await receive(await retoken(built, { sign })), null)
	}
	for (const alg of ["RS512", "PS256", "ES256"]) {
		assert.equal(
			await receive(await retoken(await delivery(), { header: (header) => ({ ...header, alg }) })),
			null,
			alg,
		)
	}
})

void test("a space message is not admitted, mentioned or not; a direct message is", async () => {
	const direct = await delivery()
	assert.deepEqual(messagesOf(await receive(direct.request)), [direct.message])
	const mention = (body) => ({
		...body,
		message: {
			...body.message,
			annotations: [
				{
					type: "USER_MENTION",
					userMention: { user: { name: "users/app-fixture", type: "BOT" }, type: "MENTION" },
				},
			],
		},
	})
	const cases = {
		"a space": (body) => ({ ...body, space: { name: body.space.name, spaceType: "SPACE" } }),
		"a space that mentions an app": (body) =>
			mention({
				...body,
				space: { name: body.space.name, spaceType: "SPACE", singleUserBotDm: false },
			}),
		"a group chat": (body) => ({
			...body,
			space: { name: body.space.name, spaceType: "GROUP_CHAT", singleUserBotDm: false },
		}),
		"a direct message between people": (body) => ({
			...body,
			space: { name: body.space.name, spaceType: "DIRECT_MESSAGE" },
		}),
		"a flag that is text": (body) => ({
			...body,
			space: { ...body.space, singleUserBotDm: "true" },
		}),
		"a message from an app": (body) => ({
			...body,
			message: { ...body.message, sender: { ...body.message.sender, type: "BOT" } },
		}),
		"another event": (body) => ({ ...body, type: "ADDED_TO_SPACE" }),
		"a space name without its prefix": (body) => ({
			...body,
			space: { ...body.space, name: "AAAAfixture" },
		}),
		"a bare prefix": (body) => ({ ...body, space: { ...body.space, name: "spaces/" } }),
	}
	for (const [name, change] of Object.entries(cases)) {
		const built = await delivery({}, change)
		assert.deepEqual(messagesOf(await receive(built.request)), [], name)
	}
})

void test("a reply goes to the space's messages with the thread and the documented reply option", async () => {
	const built = await delivery({ space: "AAAAfixture", thread: "spaces/AAAAfixture/threads/T1" })
	const [message] = messagesOf(await receive(built.request))
	const reply = channelReplyRequest(id, message, "Hi")
	assert.equal(reply.credential, "service_account")
	assert.equal(reply.request.method, "POST")
	assert.equal(reply.request.redirect, "manual")
	assert.equal(
		reply.request.url,
		"https://chat.googleapis.com/v1/spaces/AAAAfixture/messages?messageReplyOption=REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD",
	)
	assert.deepEqual(await reply.request.json(), {
		text: "Hi",
		thread: { name: "spaces/AAAAfixture/threads/T1" },
	})
	assert.equal(reply.request.headers.has("authorization"), false, "the host supplies the bearer")
	for (const space of ["spaces/AAAAfixture", "../AAAA", "AAAA?x=1", ""]) {
		assert.throws(
			() => channelReplyRequest(id, { ...message, space }, "Hi"),
			/Invalid channel/u,
			space,
		)
	}
	assert.throws(() => channelReplyRequest(id, message, "x".repeat(4001)), /Invalid channel reply/u)
	const receipt = await readChannelReply(
		id,
		Response.json({ name: "spaces/AAAAfixture/messages/M2", text: "Hi" }),
	)
	assert.deepEqual(receipt, { ok: true, id: "spaces/AAAAfixture/messages/M2" })
})

void test("the definition states its proof, its audience and its reply credential", async () => {
	const { default: chat } = await import("@checkfu/integrations/services/google-chat")
	const credential = chat.reference.credentials.service_account
	assert.equal(credential.type, "jwt_bearer")
	assert.equal(credential.token_url, "https://oauth2.googleapis.com/token")
	assert.deepEqual(credential.scopes, ["https://www.googleapis.com/auth/chat.bot"])
	const source = readFileSync(new URL(`../catalog/services/${id}.yaml`, import.meta.url), "utf8")
	const refused = (change, pattern) => {
		const definition = parse(source)
		change(definition.reference)
		assert.throws(() => validateReference(definition.reference, "services"), pattern)
	}
	assert.doesNotThrow(() => validateReference(parse(source).reference, "services"))
	refused(({ surfaces }) => (surfaces.events.verify.keys_format = "pem"), /keys_format/u)
	refused(({ surfaces }) => (surfaces.events.verify.algorithm = "none"), /RS256 only/u)
	refused(({ surfaces }) => delete surfaces.events.verify.audience, /verify\.audience/u)
	refused(({ surfaces }) => delete surfaces.channel.messages[0].when, /one-to-one/u)
	refused(({ surfaces }) => (surfaces.channel.messages[0].kind = "shared"), /mention of the bot/u)
	refused(
		({ surfaces }) => (surfaces.channel.messages[0].space_prefix = "{body.x}"),
		/space_prefix/u,
	)
	refused(
		({ surfaces }) => (surfaces.channel.reply.query = { messageReplyOption: "{text}" }),
		/query/u,
	)
	refused(({ credentials }) => (credentials.service_account.scopes = []), /scopes/u)
})
