import assert from "node:assert/strict"
import { generateKeyPairSync, randomBytes, sign } from "node:crypto"
import { test } from "node:test"
import { Webhook } from "standardwebhooks"
import { discordReplyRequest, verifyDiscordInteraction } from "@checkfu/integrations/channels"
import { signedRequest } from "@checkfu/integrations/testing"
import {
	verifyWebhook,
	verifyStandardWebhook,
	webhookHandshake,
} from "@checkfu/integrations/webhooks"

async function verifiedStandardId(body, headers, secret, nowMs) {
	const result = await verifyStandardWebhook({ body, headers }, secret, { nowMs })
	return result.ok ? result.id : null
}

const now = 1_800_000_000_000
const json = (value) => Buffer.from(JSON.stringify(value) + "\n")
const body = json({ text: "café" })
const account = "ae69a7ad-9d20-459f-9d46-152f5376b8a3"
const eventId = "9fa2f7b0-26f9-4941-be94-229b12b4d5c0"
const secret = randomBytes(32).toString("base64url")
const wrongSecret = randomBytes(32).toString("base64url")
const native = {
	github: {
		header: "x-hub-signature-256",
		prefix: "sha256=",
		account: "2345",
		events: Object.fromEntries(
			["issues", "pull_request"].flatMap((entity) =>
				["opened", "closed"].map((action) => [
					`${entity}.${action}`,
					{
						repository: { id: 2345 },
						action,
						[entity === "issues" ? "issue" : entity]: { number: 1 },
					},
				]),
			),
		),
	},
	linear: {
		header: "linear-signature",
		prefix: "",
		account,
		events: Object.fromEntries(
			["create", "update"].map((action) => [
				`Issue.${action}`,
				{
					type: "Issue",
					action,
					organizationId: account,
					webhookTimestamp: now,
					data: { id: eventId },
				},
			]),
		),
	},
	notion: {
		header: "x-notion-signature",
		prefix: "sha256=",
		account,
		events: Object.fromEntries(
			["page.created", "page.content_updated"].map((type) => [
				type,
				{ type, id: eventId, workspace_id: account },
			]),
		),
	},
}

/** @typedef {(headers: Headers, header: string, prefix: string, mac: string) => void} HeaderEdit */

/** @param {HeaderEdit} [edit] */
async function nativeReceipt(source, bytes, edit = () => {}, verifySecret = secret) {
	const { header, prefix } = native[source]
	const request = await signedRequest(source, bytes, secret)
	edit(request.headers, header, prefix, request.headers.get(header).slice(prefix.length))
	return verifyWebhook(source, request, verifySecret, { nowMs: now })
}

for (const [source, fixture] of Object.entries(native)) {
	void test(`${source} rejects authenticated bodies that are not UTF-8 JSON objects`, async (t) => {
		for (const [name, bytes] of /** @type {Array<[string, Buffer]>} */ ([
			["invalid JSON", Buffer.from("{")],
			["invalid UTF-8 in a JSON string", Buffer.from([34, 255, 34])],
			["array", json([])],
			["primitive", json(7)],
		])) {
			await t.test(name, async () =>
				assert.deepEqual(await nativeReceipt(source, bytes), { ok: false, reason: "malformed" }),
			)
		}
	})

	void test(`${source} fails closed on malformed signatures and wrong keys`, async (t) => {
		const bytes = json(Object.values(fixture.events)[0])
		for (const [name, edit, verifySecret] of /** @type {Array<[string, HeaderEdit, string?]>} */ ([
			["missing header", (headers, header) => headers.delete(header)],
			[
				"non-hex signature",
				(headers, header, prefix) => headers.set(header, prefix + "z".repeat(64)),
			],
			["short signature", (headers, header, prefix) => headers.set(header, prefix + "00")],
			["wrong format", (headers, header, prefix, mac) => headers.set(header, "sha1=" + mac)],
			["empty secret", () => {}, ""],
			["different secret", () => {}, wrongSecret],
		])) {
			await t.test(name, async () =>
				assert.equal((await nativeReceipt(source, bytes, edit, verifySecret)).ok, false),
			)
		}
	})

	void test(`${source} reports authenticated event fields`, async (t) => {
		for (const [event, payload] of Object.entries(fixture.events)) {
			await t.test(event, async () => {
				const receipt = await nativeReceipt(source, json(payload))
				assert.equal(receipt.ok, true)
				assert.equal(receipt.account, fixture.account)
				assert.equal(receipt.event, event)
				assert.match(receipt.id, source === "notion" ? /^[\da-f-]{36}$/u : /^[\da-f]{64}$/u)
			})
		}
	})
}

void test("authenticated deliveries report fields independently of Checkfu routing", async (t) => {
	const github = native.github.events["issues.opened"]
	const linear = native.linear.events["Issue.create"]
	const notion = native.notion.events["page.created"]
	/** @type {Array<[string, object, object, Record<string, unknown>]>} */
	const cases = [
		["github", github, { repository: undefined }, { account: null }],
		["github", github, { repository: {} }, { account: null }],
		["github", github, { repository: { id: 0 } }, { account: null }],
		["github", github, { repository: { id: Number.MAX_SAFE_INTEGER + 1 } }, { account: null }],
		["github", github, { action: "reopened" }, { event: "issues.reopened" }],
		["github", github, { comment: {} }, { event: null }],
		["linear", linear, { type: "Comment" }, { event: "Comment.create" }],
		["linear", linear, { action: "remove" }, { event: "Issue.remove" }],
		["linear", linear, { organizationId: "not-a-uuid" }, { account: null }],
		["notion", notion, { type: "page.deleted" }, { event: "page.deleted" }],
		["notion", notion, { id: "not-a-uuid" }, { id: null }],
		["notion", notion, { workspace_id: "not-a-uuid" }, { account: null }],
	]
	for (const [source, fixture, changes, expected] of cases) {
		await t.test(`${source} ${Object.keys(changes)[0]}`, async () => {
			const receipt = await nativeReceipt(source, json({ ...fixture, ...changes }))
			assert.equal(receipt.ok, true)
			for (const [field, value] of Object.entries(expected)) {
				assert.equal(receipt[field], value)
			}
		})
	}
})

void test("Linear checks signed millisecond freshness before routing", async (t) => {
	const fixture = native.linear.events["Issue.create"]
	for (const offset of [-60_001, -60_000, 60_000, 60_001]) {
		await t.test(String(offset), async () => {
			const receipt = await nativeReceipt(
				"linear",
				json({ ...fixture, webhookTimestamp: now + offset }),
			)
			assert.equal(receipt.ok, Math.abs(offset) === 60_000)
		})
	}
	for (const webhookTimestamp of [undefined, now - 0.5, String(now), now + 60_001]) {
		assert.deepEqual(
			await nativeReceipt(
				"linear",
				json({
					...fixture,
					type: "Comment",
					webhookTimestamp,
				}),
			),
			{ ok: false, reason: "timestamp" },
		)
	}
})

const webhookKey = randomBytes(32)
const webhookSecret = (key) => "whsec_" + key.toString("base64")
const timestamp = String(now / 1000)
function standardHeaders(time, key = webhookKey) {
	const signer = new Webhook(key, { format: "raw" })
	const signingTime = Number.isNaN(Number(time)) ? now : Number(time) * 1000
	return new Headers({
		"webhook-id": "receipt",
		"webhook-timestamp": time,
		"webhook-signature": signer.sign("receipt", new Date(signingTime), body),
	})
}

const discordKeys = generateKeyPairSync("ed25519")
const publicHex = (key) => key.export({ format: "der", type: "spki" }).subarray(-32).toString("hex")
const discordKey = publicHex(discordKeys.publicKey)
function discordHeaders(time) {
	const mac = sign(null, Buffer.concat([Buffer.from(time), body]), discordKeys.privateKey)
	return new Headers({ "x-signature-timestamp": time, "x-signature-ed25519": mac.toString("hex") })
}

void test("Standard Webhooks and Discord enforce both 300-second edges", async (t) => {
	for (const offset of [-301, -300, 300, 301]) {
		await t.test(String(offset), async () => {
			const time = String(now / 1000 + offset)
			const fresh = Math.abs(offset) === 300
			assert.equal(
				await verifiedStandardId(body, standardHeaders(time), webhookSecret(webhookKey), now),
				fresh ? "receipt" : null,
			)
			assert.equal(
				await verifyDiscordInteraction(body, discordHeaders(time), discordKey, now),
				fresh,
			)
		})
	}
	assert.deepEqual(
		await verifyStandardWebhook(
			{ body, headers: standardHeaders("invalid") },
			webhookSecret(webhookKey),
			{ nowMs: now },
		),
		{ ok: false, reason: "timestamp" },
	)
	assert.equal(
		await verifyDiscordInteraction(body, discordHeaders("invalid"), discordKey, now),
		false,
	)
})

void test("Standard Webhooks validates headers, key length, and versioned signatures", async () => {
	for (const name of ["webhook-id", "webhook-timestamp", "webhook-signature"]) {
		const headers = standardHeaders(timestamp)
		headers.delete(name)
		assert.equal(await verifiedStandardId(body, headers, webhookSecret(webhookKey), now), null)
	}
	for (const keyLength of [23, 24, 64, 65]) {
		const key = randomBytes(keyLength)
		assert.equal(
			await verifiedStandardId(body, standardHeaders(timestamp, key), webhookSecret(key), now),
			keyLength === 24 || keyLength === 64 ? "receipt" : null,
		)
	}
	for (const invalidSecret of ["prefix_" + webhookKey.toString("base64"), "whsec_!!!"]) {
		assert.equal(
			await verifiedStandardId(body, standardHeaders(timestamp), invalidSecret, now),
			null,
		)
	}
	const headers = standardHeaders(timestamp)
	const valid = headers.get("webhook-signature")
	headers.set("webhook-signature", "v2,ignored v1,!!! v1,AA==")
	assert.equal(await verifiedStandardId(body, headers, webhookSecret(webhookKey), now), null)
	headers.set("webhook-signature", headers.get("webhook-signature") + " " + valid)
	assert.equal(await verifiedStandardId(body, headers, webhookSecret(webhookKey), now), "receipt")
})

void test("Discord declines absent or malformed metadata and a different valid key", async () => {
	for (const name of ["x-signature-timestamp", "x-signature-ed25519"]) {
		const headers = discordHeaders(timestamp)
		headers.delete(name)
		assert.equal(await verifyDiscordInteraction(body, headers, discordKey, now), false)
	}
	for (const signature of ["aa", "z".repeat(128)]) {
		const headers = discordHeaders(timestamp)
		headers.set("x-signature-ed25519", signature)
		assert.equal(await verifyDiscordInteraction(body, headers, discordKey, now), false)
	}
	for (const key of ["00", "z".repeat(64), publicHex(generateKeyPairSync("ed25519").publicKey)]) {
		assert.equal(await verifyDiscordInteraction(body, discordHeaders(timestamp), key, now), false)
	}
})

void test("Notion accepts an isolated challenge with a token within the supported length", async () => {
	const challenge = (value) =>
		webhookHandshake("notion", { body: json(value), headers: new Headers(), method: "POST" })
	for (const length of [19, 20, 512, 513]) {
		const token = randomBytes(length).toString("base64url").slice(0, length)
		assert.deepEqual(
			await challenge({ verification_token: token }),
			length === 20 || length === 512 ? { secret: token } : null,
		)
	}
	const token = randomBytes(32).toString("base64url")
	for (const payload of [{ verification_token: token, extra: true }, { verification_token: 42 }]) {
		assert.equal(await challenge(payload), null)
	}
})

void test("Discord reply truncation preserves Unicode and suppresses parsed mentions", async () => {
	for (const [reply, expected] of [
		["a".repeat(1997) + "😀", "a".repeat(1997) + "😀"],
		["a".repeat(1998) + "😀", "a".repeat(1998) + "😀"],
		["a".repeat(1998) + "😀!", "a".repeat(1998) + "…"],
		["a".repeat(1999) + "😀", "a".repeat(1999) + "…"],
	]) {
		const request = discordReplyRequest("123", "fixture", reply)
		assert.equal(request.redirect, "manual")
		const { content, allowed_mentions } =
			/** @type {{ content: string, allowed_mentions: unknown }} */ (await request.json())
		assert.equal(content, expected)
		assert.ok(content.length <= 2000 && content.isWellFormed())
		assert.deepEqual(allowed_mentions, { parse: [] })
	}
})
