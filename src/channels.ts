import { channels } from "./generated/channels.js"
import { decodeHex } from "./signatures.js"
import { verifyEd25519 } from "./webhook-ed25519.js"
import type { ChannelSurface } from "./definition.js"

export { channels }

type ChannelAdapter = { readonly protocol: "catalog"; readonly maxReplyCharacters: number } | {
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

export const isDiscordId = (value: unknown): value is string =>
  typeof value === "string" && /^[0-9]{1,20}$/u.test(value)

const validToken = (value: unknown): value is string =>
  typeof value === "string" && /^[A-Za-z0-9._~-]{3,512}$/u.test(value)

export const isDiscordPublicKey = (value: string): boolean => decodeHex(value, 32) !== null

const discordTimestampHeader = "x-signature-timestamp"
const discordSignatureHeader = "x-signature-ed25519"
export const interactionVerificationHeaders = Object.freeze([discordTimestampHeader, discordSignatureHeader])

/** Verifies the exact request bytes. Decode JSON and authorize the source only after this passes. */
export async function verifyDiscordInteraction(
  body: Uint8Array,
  headers: Headers,
  publicKey: string,
  nowMs = Date.now(),
): Promise<boolean> {
  return typeof await verifyEd25519(
    body, headers.get(discordTimestampHeader), headers.get(discordSignatureHeader), publicKey,
    channels.discord.channel.toleranceSeconds, nowMs,
  ) !== "string"
}

export function discordReplyRequest(applicationId: string, token: string, reply: string): Request {
  if (!isDiscordId(applicationId) || !validToken(token)) throw new Error("Invalid Discord reply credentials.")
  const limit = channels.discord.channel.maxReplyCharacters
  const content = reply.length > limit ? reply.slice(0, limit - 1).replace(/[\uD800-\uDBFF]$/u, "") + "…" : reply
  return new Request(`${channels.discord.channel.apiBaseUrl}/webhooks/${applicationId}/${encodeURIComponent(token)}/messages/@original`, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ content, allowed_mentions: { parse: [] } }),
    redirect: "manual",
  })
}
