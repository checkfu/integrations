import type { ChannelAction } from "./channel-messages.js"
import { interpretAction } from "./channel-rules.js"
import { channels } from "./generated/channels.js"
import { decodeHex } from "./signatures.js"
import { verifyEd25519 } from "./webhook-ed25519.js"
import type { ChannelSurface } from "./definition.js"
import { isRecord, parsePayload } from "./webhook-values.js"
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
