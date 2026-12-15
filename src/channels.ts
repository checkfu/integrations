import { renderChannelFields } from "./channel-admission.js"
import type { ChannelAction } from "./channel-messages.js"
import { interpretAction } from "./channel-rules.js"
import { hasControlCharacter } from "./control-characters.js"
import { channels } from "./generated/channels.js"
import { isOwnKey } from "./own-key.js"
import { decodeHex } from "./signatures.js"
import { verifyEd25519 } from "./webhook-ed25519.js"
import type { ChannelSurface } from "./definition.js"
import { isRecord, parsePayload } from "./webhook-values.js"
import { setupSteps } from "./webhooks.js"
import type { WebhookRequest } from "./webhooks.js"

export { channels }

type ChannelAdapter =
	| {
			readonly protocol: "catalog"
			readonly maxReplyCharacters: number
			readonly replyCharacterUnit?: "utf16"
	  }
	| {
			readonly protocol: "discord-interactions"
			readonly apiBaseUrl: string
			readonly toleranceSeconds: number
			readonly maxReplyCharacters?: number
	  }

export interface ChannelDefinition {
	readonly name: string
	readonly channel: ChannelAdapter
	readonly surface?: ChannelSurface
}

const discordId = <T>(value: T): value is T & string =>
	typeof value === "string" && /^[0-9]{1,20}$/u.test(value)

export const isDiscordId = (value: unknown): value is string => discordId(value)

const validToken = <T>(value: T): value is T & string =>
	typeof value === "string" && /^[A-Za-z0-9._~-]{3,512}$/u.test(value)

export const isDiscordPublicKey = (value: string): boolean => decodeHex(value, 32) !== null

const discordTimestampHeader = "x-signature-timestamp"
const discordSignatureHeader = "x-signature-ed25519"
export const interactionVerificationHeaders = Object.freeze([
	discordTimestampHeader,
	discordSignatureHeader,
])

/** Verifies the exact request bytes. Decode JSON and authorize the source only after this passes. */
export async function verifyDiscordInteraction(
	body: Uint8Array,
	headers: Headers,
	publicKey: string,
	nowMs = Date.now(),
): Promise<boolean> {
	return (
		typeof (await verifyEd25519(
			body,
			headers.get(discordTimestampHeader),
			headers.get(discordSignatureHeader),
			publicKey,
			channels.discord.channel.toleranceSeconds,
			nowMs,
		)) !== "string"
	)
}

export type DiscordInteraction =
	| { readonly kind: "ping" }
	| { readonly kind: "ignored" }
	| {
			readonly kind: "command"
			readonly id: string
			readonly applicationId: string
			readonly guildId: string
			readonly channelId: string
			readonly name: string
			readonly token: string
			readonly sentAt: number
	  }
	| {
			/**
			 * A press of a button sent with `channelActionRequest`. Return `acknowledgement` as the
			 * JSON response body, then edit the message with `channelActionUpdateRequest` and this
			 * action as the address: its `route` is the application and its `thread` the press's
			 * interaction token, valid for 15 minutes.
			 */
			readonly kind: "action"
			readonly action: ChannelAction & { readonly route: string; readonly acknowledgement: string }
	  }

/** Authenticates the delivery and projects only the fields needed to route a guild slash command. */
export async function receiveDiscordInteraction(
	request: WebhookRequest,
	publicKey: string,
	nowMs = Date.now(),
): Promise<DiscordInteraction | null> {
	const body = new Uint8Array(request.body)
	const headers = new Headers(request.headers)
	if (!(await verifyDiscordInteraction(body, headers, publicKey, nowMs))) {
		return null
	}

	const payload = parsePayload(body)
	if (!isRecord(payload)) {
		return { kind: "ignored" }
	}
	if (payload.type === 1) {
		return { kind: "ping" }
	}
	if (payload.type === 3) {
		const surface = channels.discord.surface
		const applicationId = payload.application_id
		const pressed = isDiscordId(applicationId)
			? interpretAction(surface, "signature", "3", payload, null, null)
			: null
		const action = pressed?.action
		return action === undefined ||
			!isDiscordId(applicationId) ||
			pressed?.account !== applicationId ||
			action.acknowledgement === undefined ||
			action.thread === null ||
			!validToken(action.thread)
			? { kind: "ignored" }
			: {
					kind: "action",
					action: { ...action, route: applicationId, acknowledgement: action.acknowledgement },
				}
	}
	const {
		id,
		application_id: applicationId,
		guild_id: guildId,
		channel_id: channelId,
		token,
		data,
	} = payload
	if (
		payload.type !== 2 ||
		!isDiscordId(id) ||
		!isDiscordId(applicationId) ||
		!isDiscordId(guildId) ||
		!isDiscordId(channelId) ||
		typeof token !== "string" ||
		!validToken(token) ||
		!isRecord(data) ||
		data.type !== 1 ||
		typeof data.name !== "string" ||
		data.name === ""
	) {
		return { kind: "ignored" }
	}
	const sentAt = Number(headers.get(discordTimestampHeader)) * 1000
	return { kind: "command", id, applicationId, guildId, channelId, name: data.name, token, sentAt }
}

export const discordInteractionResponses = Object.freeze({
	pong: Object.freeze({ type: 1 }),
	deferredPrivate: Object.freeze({ type: 5, data: Object.freeze({ flags: 64 }) }),
})

export function discordPrivateResponse(content: string) {
	return { type: 4, data: { content, flags: 64, allowed_mentions: { parse: [] } } }
}

export function discordReplyRequest(applicationId: string, token: string, reply: string): Request {
	if (!discordId(applicationId) || !validToken(token)) {
		throw new Error("Invalid Discord reply credentials.")
	}
	const limit = channels.discord.channel.maxReplyCharacters
	const content =
		reply.length > limit ? reply.slice(0, limit - 1).replace(/[\uD800-\uDBFF]$/u, "") + "…" : reply
	return new Request(
		`${channels.discord.channel.apiBaseUrl}/webhooks/${applicationId}/${encodeURIComponent(token)}/messages/@original`,
		{
			method: "PATCH",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({ content, allowed_mentions: { parse: [] } }),
			redirect: "manual",
		},
	)
}

/**
 * The vendor steps a channel still needs. With `registered`, the host has registered the events
 * address itself, so only the steps needed either way remain. Steps keep `{events_url}` unless
 * `url` is given.
 */
export function channelSetupSteps(
	channel: string,
	{ registered, url = "{events_url}" }: { readonly registered: boolean; readonly url?: string },
): ReadonlyArray<string> {
	return isOwnKey(channels, channel) ? setupSteps(channel, { url, registered }) : []
}

export interface ChannelAppManifest {
	readonly format: "json"
	readonly body: string
	/** Opens the vendor's page that creates an app from this manifest. */
	readonly createUrl?: string
}

export interface ChannelAppManifestOptions {
	/** The app's name, as people see it: 1 to 35 characters. */
	readonly name: string
	/** The HTTPS address the host receives the channel's deliveries at. */
	readonly eventsUrl: string
	/** Parts to leave out. Direct messages and replies are always included. */
	readonly features?: {
		readonly shared?: boolean
		readonly files?: boolean
		readonly typing?: boolean
		readonly actions?: boolean
	}
}

function placeAt(body: Record<string, unknown>, path: string, value: unknown) {
	const fields = path.split(".")
	const last = fields.pop()
	let cursor: Readonly<Record<string, unknown>> = body
	for (const field of fields) {
		const next = cursor[field]
		if (!isRecord(next)) {
			throw new Error("Invalid channel manifest definition.")
		}
		cursor = next
	}
	if (last === undefined) {
		throw new Error("Invalid channel manifest definition.")
	}
	Reflect.set(cursor, last, value)
}

/**
 * A ready-to-paste app manifest for a channel whose vendor creates apps from one, or null. Its
 * scopes and event subscriptions are those the channel's own message, reply, file, typing and
 * button rules use, so they follow the definition.
 */
export function channelAppManifest(
	channel: string,
	{ name, eventsUrl, features = {} }: ChannelAppManifestOptions,
): ChannelAppManifest | null {
	const entry: ChannelDefinition | undefined = isOwnKey(channels, channel)
		? channels[channel]
		: undefined
	const rules = entry?.surface
	const layout = rules?.manifest
	if (rules === undefined || layout === undefined) {
		return null
	}
	const url = URL.parse(eventsUrl)
	if (
		url?.protocol !== "https:" ||
		url.username !== "" ||
		url.password !== "" ||
		url.hash !== "" ||
		eventsUrl !== url.href
	) {
		throw new Error("The events address must be a plain HTTPS URL.")
	}
	if (
		typeof name !== "string" ||
		name.trim() === "" ||
		Array.from(name).length > 35 ||
		hasControlCharacter(name)
	) {
		throw new Error("An app name must be 1 to 35 characters without control characters.")
	}
	const values = new Map([
		["name", name],
		["events_url", eventsUrl],
	])
	const read = (field: string) => values.get(field) ?? null
	const body: Record<string, unknown> = structuredClone(renderChannelFields(layout.body, read))
	const scopes = new Set<string>(rules.reply.scopes ?? [])
	const events = new Set<string>()
	for (const rule of rules.messages) {
		if (rule.kind === "shared" && features.shared === false) {
			continue
		}
		if (rule.manifest !== undefined) {
			events.add(rule.manifest.event)
			for (const scope of rule.manifest.scopes) {
				scopes.add(scope)
			}
		}
		if (features.files !== false) {
			for (const scope of rule.files?.scopes ?? []) {
				scopes.add(scope)
			}
		}
	}
	if (features.typing !== false) {
		for (const scope of rules.typing?.scopes ?? []) {
			scopes.add(scope)
		}
	}
	const actions = features.actions !== false ? rules.actions : undefined
	for (const scope of [...(actions?.post.scopes ?? []), ...(actions?.update?.scopes ?? [])]) {
		scopes.add(scope)
	}
	placeAt(body, layout.scopes, [...scopes].sort())
	placeAt(body, layout.events, [...events])
	if (actions !== undefined && layout.actions !== undefined && layout.actions_body !== undefined) {
		placeAt(body, layout.actions, renderChannelFields(layout.actions_body, read))
	}
	const text = JSON.stringify(body)
	return {
		format: layout.format,
		body: text,
		...(layout.create_url === undefined
			? {}
			: { createUrl: layout.create_url + encodeURIComponent(text) }),
	}
}
