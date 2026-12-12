import type { ChannelMessage } from "./channel-messages.js"
import type { ChannelSurface, ServiceDefinition } from "./definition.js"
import { channels } from "./generated/channels.js"
import { webhooks } from "./generated/webhooks.js"
import { isOwnKey } from "./own-key.js"
import { decodeStandardSigningSecret, encodeBase64 } from "./signatures.js"
import { signHmacRequest } from "./webhook-hmac.js"
import { webhookPlan } from "./webhook-plan.js"
import { documentKeys } from "./webhook-x509.js"
import { isRecord } from "./webhook-values.js"
import { signStandardWebhook } from "./webhooks.js"
import type { WebhookDefinition, WebhookJwtOptions, WebhookRequest } from "./webhooks.js"

const encoder = new TextEncoder()
const defaultReceiver = "https://receiver.example/webhooks"

export interface SigningOptions {
	readonly nowMs?: number
	readonly id?: string
	/** The registered address, for a scheme that signs it and as the address of a built Request. */
	readonly receiverUrl?: string
	/**
	 * For a channel whose deliveries carry a vendor-signed token: the key pair that stands in
	 * for the vendor's, and the audience the host configured (its own app or bot id).
	 */
	readonly jwt?: { readonly keys: ChannelSigningKeys; readonly audience: string }
}

/** A generated key pair that stands in for a vendor's token signing key. */
export interface ChannelSigningKeys {
	readonly privateKey: CryptoKey
	/** The key set a host would have fetched. Pass it to the receiver as `jwt.keySet`. */
	readonly keySet: WebhookJwtOptions["keySet"]
	/**
	 * The document the key address would serve, in the definition's `keys_format`: a JSON Web Key
	 * Set, or key ids mapped to PEM certificates. `readWebhookKeys` reads it into `keySet`.
	 */
	readonly keyDocument: string
}

/**
 * Generate a key pair for a channel whose deliveries carry a vendor-signed token, with the
 * public half as the key set the definition's key address would serve. Null for any other
 * channel.
 */
export async function channelSigningKeys(
	channel: string | ServiceDefinition,
	{ nowMs = Date.now() }: { readonly nowMs?: number } = {},
): Promise<ChannelSigningKeys | null> {
	const plan = lookup(channel)?.webhook.jwt
	if (plan === undefined) {
		return null
	}
	const pair = await crypto.subtle.generateKey(
		{
			name: "RSASSA-PKCS1-v1_5",
			modulusLength: 2048,
			publicExponent: new Uint8Array([1, 0, 1]),
			hash: "SHA-256",
		},
		true,
		["sign", "verify"],
	)
	const kid = "fixture-key-1"
	if (plan.keysFormat === "x509") {
		const certificate = await fixtureCertificate(pair)
		const keyDocument = JSON.stringify({ [kid]: certificate })
		const keys = await documentKeys("x509", JSON.parse(keyDocument))
		if (keys === null) {
			throw new Error("The fixture certificate was not read back.")
		}
		return {
			privateKey: pair.privateKey,
			keySet: { url: plan.url, fetchedAtMs: nowMs, keys },
			keyDocument,
		}
	}
	const { kty, n, e } = await crypto.subtle.exportKey("jwk", pair.publicKey)
	const keys = [
		{
			...(kty === undefined ? {} : { kty }),
			...(n === undefined ? {} : { n }),
			...(e === undefined ? {} : { e }),
			kid,
			...(plan.endorsement === undefined ? {} : { endorsements: [fixtureEndorsement] }),
		},
	]
	return {
		privateKey: pair.privateKey,
		keySet: { url: plan.url, fetchedAtMs: nowMs, keys },
		keyDocument: JSON.stringify({ keys }),
	}
}

/** One DER element: a tag and contents, with a minimal definite length. */
function der(tag: number, ...contents: ReadonlyArray<Uint8Array>): Uint8Array<ArrayBuffer> {
	const length = contents.reduce((total, part) => total + part.length, 0)
	const size =
		length < 0x80 ? [length] : length < 0x1_00 ? [0x81, length] : [0x82, length >> 8, length & 0xff]
	const bytes = new Uint8Array(1 + size.length + length)
	bytes.set([tag, ...size])
	let offset = 1 + size.length
	for (const part of contents) {
		bytes.set(part, offset)
		offset += part.length
	}
	return bytes
}

/**
 * A self-signed X.509 certificate for a generated RSA key pair, as PEM. It has the outline of
 * RFC 5280 and a real sha256WithRSAEncryption signature.
 */
async function fixtureCertificate(pair: CryptoKeyPair): Promise<string> {
	const sha256WithRsa = der(
		0x30,
		der(0x06, new Uint8Array([0x2a, 0x86, 0x48, 0x86, 0xf7, 0x0d, 0x01, 0x01, 0x0b])),
		der(0x05),
	)
	const name = der(
		0x30,
		der(
			0x31,
			der(
				0x30,
				der(0x06, new Uint8Array([0x55, 0x04, 0x03])),
				der(0x0c, encoder.encode("fixture")),
			),
		),
	)
	const tbs = der(
		0x30,
		der(0xa0, der(0x02, new Uint8Array([2]))),
		der(0x02, new Uint8Array([1])),
		sha256WithRsa,
		name,
		der(
			0x30,
			der(0x17, encoder.encode("260101000000Z")),
			der(0x17, encoder.encode("360101000000Z")),
		),
		name,
		new Uint8Array(await crypto.subtle.exportKey("spki", pair.publicKey)),
	)
	const signature = new Uint8Array(
		await crypto.subtle.sign("RSASSA-PKCS1-v1_5", pair.privateKey, tbs),
	)
	const certificate = der(0x30, tbs, sha256WithRsa, der(0x03, new Uint8Array([0]), signature))
	const lines = encodeBase64(certificate).match(/.{1,64}/gu) ?? []
	return `-----BEGIN CERTIFICATE-----\n${lines.join("\n")}\n-----END CERTIFICATE-----\n`
}

const fixtureEndorsement = "endorsed_fixture_1"

function base64Url(bytes: Uint8Array): string {
	return encodeBase64(bytes).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/u, "")
}

/** Why a delivery or handshake cannot be built from the definition alone. */
export type UnsupportedReason =
	/** The source is not a `catalog` channel with webhook and channel rules. */
	| "not_a_catalog_channel"
	/** An Ed25519 delivery, or a token delivery built without `jwt` keys, needs a private key. */
	| "asymmetric_signature"
	/** The shared token travels somewhere other than a header. */
	| "token_placement"
	/** A template or event rule has a shape this builder does not invert. */
	| "template"
	/** Two inputs name different values for one field of the payload. */
	| "conflicting_input"
	/** No message rule has the requested kind. */
	| "no_rule"

/** A minimal message. Every field but `text` has a fixture default. */
export interface ChannelDeliveryInput {
	readonly text: string
	readonly kind?: "direct" | "shared"
	readonly space?: string
	readonly sender?: string
	readonly thread?: string
	/** The vendor's message id, or the part of a composed id the address does not supply. */
	readonly id?: string
	/** The account the delivery is for, where the definition signs one. */
	readonly route?: string
	readonly deliveryId?: string
	/** The service address the delivery names, where replies go to a delivered address. */
	readonly base?: string
}

export type SignedChannelDelivery =
	| {
			readonly ok: true
			readonly request: Request
			/** The message `receiveChannelDeliveries` reads back from the request. */
			readonly message: ChannelMessage
			readonly account: string | null
	  }
	| { readonly ok: false; readonly reason: UnsupportedReason }

type Scope = Record<string, unknown>

const reasons: ReadonlyArray<UnsupportedReason> = [
	"not_a_catalog_channel",
	"asymmetric_signature",
	"token_placement",
	"template",
	"conflicting_input",
	"no_rule",
]

class Unsupported extends Error {
	constructor(readonly reason: UnsupportedReason) {
		super(reason)
		this.name = "Unsupported"
	}
}

function unsupportedReason(error: unknown): UnsupportedReason | undefined {
	return isRecord(error) && error.name === "Unsupported"
		? reasons.find((reason) => reason === error.message)
		: undefined
}

/** One field at a dotted path, as a nested record. */
function nested(path: string, value: unknown) {
	const record = {}
	writePath(record, path, value)
	return record
}

/** A JSON number written with exact digits, beyond the safe integer range if needed. */
interface Digits {
	readonly digits: string
}

function digitsOf(value: unknown): string | undefined {
	return isRecord(value) && Object.keys(value).length === 1 && typeof value.digits === "string"
		? value.digits
		: undefined
}

/** The text a template renders for a written value. */
function text(value: unknown): string {
	return (
		digitsOf(value) ??
		(typeof value === "string" || typeof value === "number" || typeof value === "boolean"
			? String(value)
			: "")
	)
}

function has(scope: Scope, path: string): boolean {
	let cursor: unknown = scope
	for (const field of path.split(".")) {
		if (!isRecord(cursor) || !Object.hasOwn(cursor, field)) {
			return false
		}
		cursor = cursor[field]
	}
	return cursor !== undefined
}

function textAt(scope: Scope, path: string): string {
	let cursor: unknown = scope
	for (const field of path.split(".")) {
		if (!isRecord(cursor) || !Object.hasOwn(cursor, field)) {
			return ""
		}
		cursor = cursor[field]
	}
	return text(cursor)
}

function writePath(scope: Scope, path: string, value: unknown): void {
	const fields = path.split(".")
	let cursor = scope
	for (const field of fields.slice(0, -1)) {
		if (field === "__proto__") {
			throw new Unsupported("template")
		}
		const next = Object.hasOwn(cursor, field) ? cursor[field] : undefined
		if (next === undefined) {
			const created: Scope = {}
			cursor[field] = created
			cursor = created
		} else if (isRecord(next)) {
			cursor = next
		} else {
			throw new Unsupported("conflicting_input")
		}
	}
	const last = fields.at(-1)
	if (last === undefined || last === "__proto__") {
		throw new Unsupported("template")
	}
	const existing = Object.hasOwn(cursor, last) ? cursor[last] : undefined
	if (existing !== undefined && (isRecord(existing) || text(existing) !== text(value))) {
		throw new Unsupported("conflicting_input")
	}
	if (existing === undefined) {
		cursor[last] = value
	}
}

const names = (template: string) => [...template.matchAll(/\{([^{}]+)\}/gu)].map(([, name]) => name)

/** Split a value across the placeholders of a template, such as `{a}.{b}` for `x.y`. */
function captures(
	template: string,
	value: string,
): ReadonlyArray<readonly [string, string]> | null {
	const parts = template.split(/\{[^{}]+\}/u)
	const fields = names(template)
	const pattern = parts
		.map((part, index) => {
			const literal = part.replaceAll(/[.*+?^${}()|[\]\\]/gu, String.raw`\$&`)
			return index < fields.length
				? `${literal}(${index === fields.length - 1 ? ".+" : ".+?"})`
				: literal
		})
		.join("")
	const match = new RegExp(`^${pattern}$`, "su").exec(value)
	return match === null
		? null
		: fields.map((field, index) => [field ?? "", match[index + 1] ?? ""] as const)
}

function planOf(source: ServiceDefinition): WebhookDefinition | null {
	try {
		return webhookPlan(source.id, source)
	} catch {
		return null
	}
}

function lookup(source: string | ServiceDefinition) {
	if (typeof source === "string") {
		const channel = isOwnKey(channels, source) ? channels[source] : undefined
		const webhook: WebhookDefinition | undefined = isOwnKey(webhooks, source)
			? webhooks[source]
			: undefined
		const rules: ChannelSurface | undefined =
			channel !== undefined && "surface" in channel ? channel.surface : undefined
		return channel?.channel.protocol === "catalog" && rules !== undefined && webhook !== undefined
			? { rules, webhook }
			: null
	}
	const rules = source.reference.surfaces.channel
	const webhook = planOf(source)
	return source.surfaces?.channel?.protocol === "catalog" && rules !== undefined && webhook !== null
		? { rules, webhook }
		: null
}

/** Sign bytes the way the definition's first symmetric scheme does. */
export async function signDelivery(
	definition: WebhookDefinition | undefined,
	body: Uint8Array,
	secret: string,
	{ nowMs = Date.now(), id = "delivery_example", receiverUrl }: SigningOptions = {},
): Promise<WebhookRequest> {
	if (definition?.sharedToken !== undefined) {
		throw new Error("This webhook uses a shared token.")
	}
	const spec = definition?.verify.find(
		(spec) =>
			spec.type !== "standard_webhooks" ||
			(secret.startsWith("whsec_") && decodeStandardSigningSecret(secret) !== null),
	)
	if (spec?.type === "ed25519") {
		throw new Error("An Ed25519 fixture needs an independent private signing key.")
	}
	if (spec !== undefined && spec.type !== "standard_webhooks") {
		return signHmacRequest(spec, body, secret, nowMs, id, definition?.fields.id, receiverUrl)
	}
	const timestampSeconds = Math.floor(nowMs / 1000)
	const signature = await signStandardWebhook({
		id,
		timestampSeconds,
		payload: body,
		secrets: secret,
	})
	return {
		body,
		headers: new Headers({
			"webhook-id": id,
			"webhook-timestamp": String(timestampSeconds),
			"webhook-signature": signature,
		}),
	}
}

function formatted(format: string | undefined, value: string | undefined, fallback: string) {
	if (format === "uuid") {
		return value ?? "0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
	}
	if (format === "positive_integer" || format === "positive_int64") {
		return { digits: value ?? "1002003004" } satisfies Digits
	}
	return value ?? fallback
}

function serialize(body: Scope): string {
	const digits: Array<string> = []
	const written = JSON.stringify(body, (_, value: unknown) => {
		const exact = digitsOf(value)
		if (exact === undefined) {
			return value
		}
		digits.push(exact)
		return `\u0000digits:${digits.length - 1}\u0000`
	})
	return written.replaceAll(
		/"\\u0000digits:(\d+)\\u0000"/gu,
		(_, index: string) => digits[Number(index)] ?? "0",
	)
}

/**
 * Build a delivery that the library's own `receiveChannelDeliveries` accepts with the same
 * secret and reads back as `message`. It works from the definition alone, for every `catalog`
 * channel whose proof is an HMAC, a Standard Webhooks signature or a shared token in a header.
 */
export async function signedChannelDelivery(
	channel: string | ServiceDefinition,
	input: ChannelDeliveryInput,
	secret: string,
	options: SigningOptions = {},
): Promise<SignedChannelDelivery> {
	const found = lookup(channel)
	if (found === null) {
		return { ok: false, reason: "not_a_catalog_channel" }
	}
	const { rules, webhook } = found
	const token = webhook.sharedToken
	const { jwt } = webhook
	const signer = options.jwt
	const [signingKey] = signer?.keys.keySet.keys ?? []
	if (
		(jwt !== undefined && signingKey === undefined) ||
		(jwt === undefined &&
			token === undefined &&
			(webhook.verify.length === 0 || webhook.verify.some((spec) => spec.type === "ed25519")))
	) {
		return { ok: false, reason: "asymmetric_signature" }
	}
	if (token !== undefined && token.header === undefined) {
		return { ok: false, reason: "token_placement" }
	}
	const rule = rules.messages.find((rule) => input.kind === undefined || rule.kind === input.kind)
	if (rule === undefined) {
		return { ok: false, reason: "no_rule" }
	}
	const nowMs = options.nowMs ?? Date.now()
	const batch = webhook.batch
	const event: Scope = {}
	const envelope: Scope = batch === undefined ? event : {}
	const item: Scope = {}
	const headers = new Headers({ "content-type": "application/json" })
	try {
		// A message rule reads the signed event as `body` and a nested record as `item`.
		const messageScope = (name: string): readonly [Scope, string] => {
			if (name.startsWith("item.") && rule.each !== undefined) {
				return [item, name.slice(5)]
			}
			if (name.startsWith("body.")) {
				return [event, name.slice(5)]
			}
			throw new Unsupported("template")
		}
		// A webhook field reads the whole delivery as `body` and one batch entry as `event`.
		const deliveryScope = (name: string): readonly [Scope, string] | null => {
			if (name.startsWith("event.") && batch !== undefined) {
				return [event, name.slice(6)]
			}
			if (name.startsWith("body.")) {
				return [envelope, name.slice(5)]
			}
			return null
		}
		const put = (
			scope: (name: string) => readonly [Scope, string],
			name: string,
			value: unknown,
		) => {
			const [target, path] = scope(name)
			writePath(target, path, value)
		}
		const unset = (scope: (name: string) => readonly [Scope, string], template: string) =>
			names(template).filter((name) => {
				const [target, path] = scope(name ?? "")
				return !has(target, path)
			})
		const render = (template: string) =>
			template.replaceAll(/\{([^{}]+)\}/gu, (_, name: string) => {
				const [target, path] = messageScope(name)
				return textAt(target, path)
			})
		const fill = (template: string, value: string) => {
			for (const name of unset(messageScope, template)) {
				put(messageScope, name ?? "", value)
			}
		}
		const exact = (template: string, value: string) => {
			const fields = names(template)
			if (fields.length !== 1 || template !== `{${fields[0]}}`) {
				throw new Unsupported("template")
			}
			put(messageScope, fields[0] ?? "", value)
		}

		for (const [key, value] of Object.entries(rule.when ?? {})) {
			const fields = names(key)
			if (fields.length !== 1 || key !== `{${fields[0]}}`) {
				throw new Unsupported("template")
			}
			put(messageScope, fields[0] ?? "", value)
		}
		exact(rule.space, (rule.space_prefix ?? "") + (input.space ?? "space_fixture_1"))
		if (input.sender === undefined) {
			fill(rule.sender, "sender_fixture_1")
		} else {
			exact(rule.sender, input.sender)
		}
		const [firstThread] = rule.thread ?? []
		if (input.thread !== undefined) {
			if (firstThread === undefined) {
				throw new Unsupported("template")
			}
			exact(firstThread, input.thread)
		}
		const fromDelivery = rule.id === "{delivery.id}"
		const idFormat = webhook.fieldFormats?.id
		const deliveryId = formatted(
			idFormat,
			fromDelivery ? (input.id ?? input.deliveryId) : input.deliveryId,
			"delivery_fixture_1",
		)
		if (!fromDelivery) {
			fill(rule.id, input.id ?? "message_fixture_1")
		}
		if (typeof rule.text === "string") {
			exact(rule.text, input.text)
		} else {
			put(messageScope, rule.text.items, [{ ...rule.text.when, [rule.text.value]: input.text }])
		}
		if (rule.each !== undefined) {
			put(messageScope, rule.each, [item])
		}

		const route =
			rules.route === undefined
				? null
				: (input.route ?? (rules.route_format ? "1002003004" : "account_fixture_1"))
		if (rules.route !== undefined && route !== null) {
			exact(rules.route, route)
		}
		// A reply address the delivery names, and a mention of the bot where the rule needs one.
		const delivered =
			rules.base === undefined ? undefined : /^\{(body\.[^{}]+)\}$/u.exec(rules.base)
		const base =
			delivered === undefined || delivered === null
				? null
				: (input.base ?? `https://${rules.base_hosts?.[0] ?? "service.example"}/fixture/`)
		if (delivered !== undefined && delivered !== null && base !== null) {
			put(messageScope, delivered[1] ?? "", base)
		}
		if (rule.mention !== undefined) {
			fill(rule.mention.equals, "bot_fixture_1")
			put(messageScope, rule.mention.items, [
				{ ...rule.mention.when, ...nested(rule.mention.id, render(rule.mention.equals)) },
			])
		}
		const { fields } = webhook
		const delivery = (template: string | undefined, value: unknown) => {
			if (template === undefined) {
				return
			}
			for (const name of names(template)) {
				if (name?.startsWith("header.")) {
					if (!headers.has(name.slice(7))) {
						headers.set(name.slice(7), text(value))
					}
					continue
				}
				const scope = deliveryScope(name ?? "")
				if (scope === null) {
					throw new Unsupported("template")
				}
				if (!has(scope[0], scope[1])) {
					writePath(scope[0], scope[1], value)
				}
			}
		}
		delivery(
			fields.account,
			formatted(webhook.fieldFormats?.account, input.route, route ?? "account_fixture_1"),
		)
		delivery(fields.id, deliveryId)
		delivery(fields.claimedId, text(deliveryId))

		// Name the event the way the definition reads it.
		const named = (template: string): boolean => {
			const parts = captures(template, rule.event)
			if (parts === null) {
				return false
			}
			for (const [name, value] of parts) {
				if (name.startsWith("header.")) {
					headers.set(name.slice(7), value)
					continue
				}
				const scope = deliveryScope(name)
				if (scope === null) {
					throw new Unsupported("template")
				}
				writePath(scope[0], scope[1], value)
			}
			return true
		}
		const shape = webhook.eventShapes?.find(({ value }) => captures(value, rule.event) !== null)
		const keys = webhook.signedEventKeys ?? webhook.claimedEventKeys
		if (fields.event !== undefined) {
			if (!named(fields.event)) {
				throw new Unsupported("template")
			}
		} else if (shape !== undefined) {
			named(shape.value)
			for (const object of shape.objects) {
				if (!has(envelope, object)) {
					writePath(envelope, object, {})
				}
			}
			if (fields.claimedEvent !== undefined) {
				named(fields.claimedEvent)
			}
		} else if (keys?.includes(rule.event)) {
			if (!has(event, rule.event)) {
				writePath(event, rule.event, {})
			}
		} else if (fields.claimedEvent === undefined || !named(fields.claimedEvent)) {
			throw new Unsupported("template")
		}

		const stamp = webhook.verify.find((spec) => spec.type !== "standard_webhooks")
		const stamped = stamp !== undefined && "timestamp" in stamp ? stamp.timestamp?.value : undefined
		const bodyStamp = stamped === undefined ? undefined : /^\{body\.([^{}]+)\}$/u.exec(stamped)?.[1]
		if (bodyStamp !== undefined && stamp !== undefined && "timestamp" in stamp) {
			const unit = stamp.timestamp?.unit
			writePath(
				envelope,
				bodyStamp,
				unit === "iso"
					? new Date(nowMs).toISOString()
					: unit === "ms"
						? nowMs
						: Math.floor(nowMs / 1000),
			)
		}
		if (batch !== undefined) {
			writePath(
				envelope,
				batch.outer,
				batch.inner === undefined ? [event] : [{ [batch.inner]: [event] }],
			)
		}

		const tokenClaims: Record<string, unknown> = {}
		if (jwt !== undefined) {
			if (jwt.endorsement !== undefined) {
				delivery(jwt.endorsement, signingKey?.endorsements?.[0] ?? fixtureEndorsement)
			}
			for (const [name, claim] of Object.entries({ ...jwt.claims, ...jwt.addressClaims })) {
				if (typeof claim !== "string" || !claim.includes("{")) {
					tokenClaims[name] = claim
					continue
				}
				const scope = claim.startsWith("{body.") ? deliveryScope(claim.slice(1, -1)) : null
				if (scope === null) {
					throw new Unsupported("template")
				}
				if (!has(scope[0], scope[1])) {
					writePath(scope[0], scope[1], "claim_fixture_1")
				}
				tokenClaims[name] = textAt(scope[0], scope[1])
			}
		}
		const body = encoder.encode(serialize(envelope))
		const receiverUrl = options.receiverUrl ?? defaultReceiver
		if (jwt !== undefined && signer !== undefined) {
			const seconds = Math.floor(nowMs / 1000)
			const part = (value: unknown) => base64Url(encoder.encode(JSON.stringify(value)))
			const signed = `${part({ alg: "RS256", typ: "JWT", kid: signingKey?.kid })}.${part({
				...tokenClaims,
				iss: jwt.issuers[0],
				aud: signer.audience,
				nbf: seconds,
				exp: seconds + 3600,
			})}`
			const signature = await crypto.subtle.sign(
				"RSASSA-PKCS1-v1_5",
				signer.keys.privateKey,
				encoder.encode(signed),
			)
			headers.set(jwt.header, `Bearer ${signed}.${base64Url(new Uint8Array(signature))}`)
		} else if (token?.header === undefined) {
			const signed = await signDelivery(webhook, body, secret, {
				nowMs,
				id: text(deliveryId),
				receiverUrl,
			})
			for (const [name, value] of signed.headers) {
				headers.set(name, value)
			}
		} else {
			headers.set(token.header, secret)
		}
		const thread =
			rule.thread
				?.map((template) => (unset(messageScope, template).length === 0 ? render(template) : null))
				.find((value) => value !== null && value !== "") ?? null
		const signedProof = token === undefined && jwt === undefined
		const account = !signedProof
			? null
			: (route ??
				(fields.account === undefined
					? null
					: String(
							names(fields.account)
								.map((name) => {
									const scope = deliveryScope(name ?? "")
									return scope === null ? "" : textAt(scope[0], scope[1])
								})
								.join(""),
						)))
		return {
			ok: true,
			request: new Request(receiverUrl, { method: "POST", headers, body }),
			message: {
				kind: rule.kind,
				space: render(rule.space).slice(rule.space_prefix?.length ?? 0),
				thread,
				id: fromDelivery ? text(deliveryId) : render(rule.id),
				sender: render(rule.sender),
				text: input.text,
				...(jwt !== undefined && route !== null ? { route } : {}),
				...(base === null ? {} : { base: base.replace(/\/+$/u, "") }),
			},
			account,
		}
	} catch (error) {
		const reason = unsupportedReason(error)
		if (reason === undefined) {
			throw error
		}
		return { ok: false, reason }
	}
}

export interface ChannelHandshakeInput {
	/** The value the vendor asks the receiver to echo. */
	readonly challenge?: string
	/** The host-held verification token of a GET activation. */
	readonly challengeToken?: string
	/** The signing secret, for a challenge the vendor signs like a delivery. */
	readonly secret?: string
}

/**
 * Build the vendor's activation request for a source with a handshake: a GET with the challenge
 * and token in the query, a HEAD probe, or a POST carrying the challenge. Null without one.
 */
export async function channelHandshakeRequest(
	channel: string | ServiceDefinition,
	{
		challenge = "challenge_fixture_1234567890",
		challengeToken = "",
		secret,
	}: ChannelHandshakeInput = {},
	options: SigningOptions = {},
): Promise<Request | null> {
	const listed: WebhookDefinition | null =
		typeof channel === "string" && isOwnKey(webhooks, channel) ? webhooks[channel] : null
	const webhook = typeof channel === "string" ? listed : planOf(channel)
	const plan = webhook?.handshake
	const receiverUrl = options.receiverUrl ?? defaultReceiver
	if (webhook === null || plan === undefined) {
		return null
	}
	if (plan.kind === "head") {
		return new Request(receiverUrl, { method: "HEAD" })
	}
	if (plan.kind === "query") {
		const url = new URL(receiverUrl)
		for (const [name, value] of Object.entries(plan.values)) {
			url.searchParams.set(name, value)
		}
		url.searchParams.set(plan.field, challenge)
		url.searchParams.set(plan.token, challengeToken)
		return new Request(url, { method: "GET" })
	}
	const payload: Scope = {}
	const headers = new Headers({ "content-type": "application/json" })
	if (plan.kind === "capture") {
		payload[plan.field] = challenge
		return new Request(receiverUrl, {
			method: "POST",
			headers,
			body: JSON.stringify(payload),
		})
	}
	for (const [key, value] of Object.entries(plan.values)) {
		const name = /^\{body\.([^{}]+)\}$/u.exec(key)?.[1]
		if (name === undefined) {
			return null
		}
		writePath(payload, name, value)
	}
	if (plan.field !== undefined) {
		payload[plan.field] = challenge
	}
	const body = encoder.encode(JSON.stringify(payload))
	if (secret === undefined || webhook.sharedToken !== undefined || webhook.jwt !== undefined) {
		return null
	}
	if (webhook.verify.some((spec) => spec.type === "ed25519")) {
		return null
	}
	const signed = await signDelivery(webhook, body, secret, { ...options, receiverUrl })
	for (const [name, value] of signed.headers) {
		headers.set(name, value)
	}
	return new Request(receiverUrl, { method: "POST", headers, body })
}
