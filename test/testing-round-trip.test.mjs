import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { test } from "node:test"
import { parse } from "yaml"
import {
	checkRequest,
	credentialHeaders,
	credentialSend,
	bodyCredentialCheckField,
	readCheck,
} from "@checkfu/integrations/api"
import {
	channelReplyRequest,
	readChannelReply,
	receiveChannelDeliveries,
} from "@checkfu/integrations/channel-messages"
import { channels } from "@checkfu/integrations/channels"
import {
	channelHandshakeRequest,
	channelSigningKeys,
	fakeService,
	signedChannelDelivery,
} from "@checkfu/integrations/testing"
import { webhookHandshake, webhooks } from "@checkfu/integrations/webhooks"

const directory = new URL("../catalog/services/", import.meta.url)
/** @type {ReadonlyArray<any>} */
const definitions = readdirSync(directory)
	.filter((file) => file.endsWith(".yaml"))
	.sort()
	.map((file) => parse(readFileSync(new URL(file, directory), "utf8")))
const byId = new Map(definitions.map((definition) => [definition.id, definition]))
const nowMs = Date.parse("2026-12-12T00:00:00Z")
const receiverUrl = "https://receiver.example/webhooks/fixture"

// Each entry is a definition that cannot round-trip from its data alone, with the reason.
// A new definition that cannot round-trip fails until it is fixed or listed here.
const channelsWithoutDelivery = new Map([
	["discord", "not_a_catalog_channel: interactions are signed with an Ed25519 key pair"],
])
const checksWithoutRoundTrip = new Map(/** @type {ReadonlyArray<readonly [string, string]>} */ ([]))

/** A signing secret in the encoding the definition's verifier decodes. */
function signingSecret(id) {
	const webhook = /** @type {any} */ (webhooks)[id]
	const decode = webhook?.verify.find((spec) => spec.secret?.decode !== undefined)?.secret.decode
	if (webhook?.verify.some((spec) => spec.type === "standard_webhooks") || decode === "base64") {
		const prefix = webhook.verify.find((spec) => spec.secret?.strip_prefix)?.secret.strip_prefix
		return `${prefix ?? "whsec_"}${Buffer.from("fixture-signing-key-0123456789").toString("base64")}`
	}
	return decode === "hex" ? "00112233445566778899aabbccddeeff" : "fixture-signing-key"
}

const placeholders = (value) =>
	[...JSON.stringify(value ?? null).matchAll(/\{([A-Za-z0-9_]+)\}/gu)].map(([, name]) => name)

/** Sample field values for a credential, named by the placeholders of its placement. */
function credentialValues(definition, credential) {
	const send = credentialSend(definition, credential)
	const names = send === undefined || "query" in send ? ["token"] : placeholders(send)
	return Object.fromEntries(names.map((name) => [name, `fixture-${name}`]))
}

/** Sample values for the settings a definition declares, valid under each setting's own rule. */
function sampleSettings(definition) {
	const example = definition.reference.surfaces.api?.check?.examples?.find(
		(candidate) => candidate.settings !== undefined,
	)?.settings
	// The host identifies itself to a vendor that asks for it in a request header.
	const settings = { host_url: "https://host.example", host_version: "1.0.0" }
	for (const field of definition.reference.settings ?? []) {
		const candidates = [
			example?.[field.id],
			field.default,
			field.choices?.[0]?.value,
			field.placeholder,
			field.host?.suffixes === undefined ? undefined : `fixture${field.host.suffixes[0]}`,
			field.host === undefined ? undefined : "fixture.example.com",
			"fixture",
			"123456",
			"fixture-setting-1",
			"0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
		]
		const value = candidates.find(
			(candidate) =>
				typeof candidate === "string" &&
				candidate !== "" &&
				(field.pattern === undefined || new RegExp(field.pattern, "u").test(candidate)),
		)
		if (value !== undefined) {
			settings[field.id] = value
		}
	}
	return settings
}

/** Attach a credential the way a host does: headers, a query parameter or a path segment. */
function withCredential(definition, credential, request, values, settings) {
	const send = credentialSend(definition, credential)
	const headers = new Headers(request.headers)
	for (const [name, value] of credentialHeaders(definition, credential, values)) {
		headers.set(name, value)
	}
	let { url } = request
	if (send !== undefined && "path" in send) {
		const base = definition.reference.surfaces.api.base_url
		assert.equal(base.includes("{"), false, "a path credential with a templated base")
		const prefix = send.path.replaceAll(/\{([^{}]+)\}/gu, (_, name) => values[name])
		url = base.replace(/\/$/u, "") + prefix + url.slice(base.replace(/\/$/u, "").length)
	}
	void settings
	return new Request(url, {
		method: request.method,
		headers,
		...(request.body === null ? {} : { body: request.body, duplex: "half" }),
	})
}

void test("every catalog channel builds a signed delivery that the library reads back unchanged", async () => {
	const failed = []
	let passed = 0
	for (const id of Object.keys(channels)) {
		const secret = signingSecret(id)
		const input = { text: `Round trip for ${id}`, thread: undefined }
		// A channel proven by a vendor-signed token: a generated key pair stands in for the vendor's.
		const keys = await channelSigningKeys(id, { nowMs })
		const audience = "fixture-audience"
		const jwt = keys === null ? {} : { jwt: { audience, keySet: keys.keySet } }
		const built = await signedChannelDelivery(id, { text: input.text }, secret, {
			nowMs,
			receiverUrl,
			...(keys === null ? {} : { jwt: { keys, audience } }),
		})
		if ("reason" in built) {
			failed.push([id, built.reason])
			continue
		}
		const request = {
			body: new Uint8Array(await built.request.clone().arrayBuffer()),
			headers: built.request.headers,
		}
		const deliveries = await receiveChannelDeliveries(id, request, secret, {
			nowMs,
			receiverUrl,
			...jwt,
		})
		const messages = deliveries?.flatMap((delivery) => delivery.messages)
		if (messages?.length !== 1) {
			failed.push([id, "the built delivery was not read back as one message"])
			continue
		}
		assert.deepEqual(messages[0], built.message, id)
		assert.equal(messages[0].text, input.text, id)
		if (built.account !== null) {
			assert.equal(deliveries?.[0]?.account, built.account, id)
		}
		const otherKeys = keys === null ? null : await channelSigningKeys(id, { nowMs })
		assert.equal(
			await receiveChannelDeliveries(id, request, signingSecret(id).replace(/.$/u, "0"), {
				nowMs,
				receiverUrl,
				...(otherKeys === null ? {} : { jwt: { audience, keySet: otherKeys.keySet } }),
			}),
			null,
			id,
		)
		passed++
	}
	for (const [id, reason] of failed) {
		assert.ok(channelsWithoutDelivery.has(id), `${id} cannot round-trip: ${reason}`)
		assert.ok(channelsWithoutDelivery.get(id)?.startsWith(reason.split(":")[0]), `${id}: ${reason}`)
	}
	assert.deepEqual(
		[...channelsWithoutDelivery.keys()].toSorted((left, right) => left.localeCompare(right)),
		failed.map(([id]) => id).toSorted((left, right) => left.localeCompare(right)),
		"an allow-listed channel now round-trips; remove it from the list",
	)
	assert.equal(passed + failed.length, Object.keys(channels).length)
})

void test("a caller's address fields survive the round trip", async () => {
	const built = await signedChannelDelivery(
		"slack",
		{
			text: "Hello",
			kind: "direct",
			space: "D2147483697",
			sender: "U2147483697",
			thread: "1355517523.000005",
			id: "1355517536.000001",
			route: "T2147483697",
		},
		"fixture-signing-key",
		{ nowMs },
	)
	assert.equal(built.ok, true)
	assert.deepEqual(built.ok && built.message, {
		kind: "direct",
		space: "D2147483697",
		thread: "1355517523.000005",
		id: "D2147483697:1355517536.000001",
		sender: "U2147483697",
		text: "Hello",
	})
	assert.equal(built.ok && built.account, "T2147483697")
	const viber = await signedChannelDelivery(
		"viber",
		{ text: "Hi", id: "4912661846655238145" },
		"token",
	)
	assert.equal(viber.ok && viber.message.id, "4912661846655238145")
	assert.deepEqual(
		await signedChannelDelivery(
			"line",
			{ text: "Hi", kind: "direct", space: "U1", sender: "U2" },
			"k",
		),
		{ ok: false, reason: "conflicting_input" },
	)
	assert.deepEqual(await signedChannelDelivery("viber", { text: "Hi", kind: "shared" }, "k"), {
		ok: false,
		reason: "no_rule",
	})
	assert.deepEqual(await signedChannelDelivery("stripe", { text: "Hi" }, "k"), {
		ok: false,
		reason: "not_a_catalog_channel",
	})
})

void test("every handshake the catalog channels declare is built and answered", async () => {
	let built = 0
	for (const id of Object.keys(channels)) {
		const secret = signingSecret(id)
		const request = await channelHandshakeRequest(
			id,
			{ challenge: "challenge_fixture_1234567890", challengeToken: "verify-token", secret },
			{ nowMs, receiverUrl },
		)
		if (/** @type {any} */ (webhooks)[id]?.handshake === undefined) {
			assert.equal(request, null, id)
			continue
		}
		assert.notEqual(request, null, id)
		const answer = await webhookHandshake(
			id,
			{
				method: request.method,
				query: new URL(request.url).searchParams,
				headers: request.headers,
				body: new Uint8Array(await request.arrayBuffer()),
			},
			secret,
			{ nowMs, receiverUrl, challengeToken: "verify-token" },
		)
		assert.equal(
			answer !== null && "respond" in answer ? answer.respond.body : null,
			"challenge_fixture_1234567890",
			id,
		)
		built++
	}
	assert.ok(built >= 4)
})

void test("every credential check in the catalog is answered by the fake and read as ok", async () => {
	const failed = []
	let total = 0
	let passed = 0
	for (const definition of definitions) {
		const api = definition.reference.surfaces.api
		if (api?.check === undefined) {
			continue
		}
		for (const { credential } of api.accepts ?? []) {
			total++
			const key = `${definition.id}:${credential}`
			try {
				const settings = sampleSettings(definition)
				const values = credentialValues(definition, credential)
				const fake = fakeService(definition, {
					credentials: { [credential]: values },
					settings,
					account: "fixture-account",
				})
				const send = credentialSend(definition, credential)
				const inBody = bodyCredentialCheckField(definition, credential) !== null
				const token = inBody || (send !== undefined && "query" in send) ? values.token : undefined
				const bare = () =>
					checkRequest(definition, credential, settings, inBody ? values.token : undefined)
				const anonymous =
					api.check.require_anonymous_denial === undefined ? undefined : (await fake(bare())).status
				const response = await fake(
					withCredential(
						definition,
						credential,
						checkRequest(definition, credential, settings, token),
						values,
						settings,
					),
				)
				const result = await readCheck(definition, response, anonymous)
				assert.equal(result.ok, true, "the reader refused the fake's answer")
				if (api.check.account !== undefined) {
					assert.ok(result.account?.includes("fixture-account"), "the account was not read")
				}
				assert.equal(fake.calls.length, 1)
				assert.equal(fake.calls[0].kind, "check")
				if (send !== undefined || inBody) {
					const other = Object.fromEntries(
						Object.keys(values).map((name) => [name, "another-value"]),
					)
					const wrong = await fake(
						withCredential(
							definition,
							credential,
							checkRequest(
								definition,
								credential,
								settings,
								token === undefined ? undefined : "another-value",
							),
							other,
							settings,
						),
					)
					assert.equal(wrong.status, 401, "a different credential was accepted")
				}
				assert.equal((await fake(new Request("https://elsewhere.example/"))).status, 404)
				passed++
			} catch (error) {
				failed.push([key, /** @type {any} */ (error).message])
			}
		}
	}
	assert.deepEqual(
		failed.filter(([key]) => !checksWithoutRoundTrip.has(key)),
		[],
		"these checks cannot round-trip; fix them or list each with its reason",
	)
	assert.deepEqual(
		[...checksWithoutRoundTrip.keys()].toSorted((left, right) => left.localeCompare(right)),
		failed.map(([key]) => key).toSorted((left, right) => left.localeCompare(right)),
		"an allow-listed check now round-trips; remove it from the list",
	)
})

void test("every catalog channel reply is accepted and recorded by the fake", async () => {
	let passed = 0
	const ids = Object.keys(channels).filter((id) => channels[id].channel.protocol === "catalog")
	for (const id of ids) {
		const definition = byId.get(id)
		const rules = definition.reference.surfaces.channel
		const credential = rules.reply.credential
		const settings = sampleSettings(definition)
		const values = credentialValues(definition, credential)
		const fake = fakeService(definition, { credentials: { [credential]: values }, settings })
		const address = {
			space: "space_fixture_1",
			thread: "thread_fixture_1",
			route: rules.route_format ? "1002003004" : "account_fixture_1",
			// A reply to a delivered service address goes to a host the definition lists.
			...(rules.base_hosts === undefined ? {} : { base: `https://${rules.base_hosts[0]}/fixture` }),
		}
		const verified = { team: address.route, space: address.space, botUser: "bot_fixture_1" }
		const prepared = channelReplyRequest(id, address, "A reply", verified, { settings })
		assert.equal(prepared.credential, credential, id)
		assert.equal((await fake(prepared.request.clone())).status, 401, id)
		const response = await fake(
			withCredential(definition, credential, prepared.request, values, settings),
		)
		const receipt = await readChannelReply(id, response)
		assert.equal(receipt.ok, true, id)
		if (rules.reply.id !== undefined) {
			assert.equal(receipt.id, "reply_fixture_1", id)
		}
		assert.equal(fake.calls.length, 1, id)
		assert.equal(fake.calls[0].kind, "reply", id)
		assert.equal(JSON.stringify(fake.calls[0].body).includes("A reply"), true, id)
		passed++
	}
	assert.equal(passed, ids.length)
})
