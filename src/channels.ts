import { channels } from "./generated/channels.ts"
import { isFreshTimestamp, signedBytes } from "./signatures.ts"

export { channels }

export interface ChannelDefinition {
  readonly name: string
  readonly channel: {
    readonly protocol: "discord-interactions"
    readonly apiBaseUrl: string
    readonly toleranceSeconds: number
  }
}

export const isDiscordId = (value: unknown): value is string =>
  typeof value === "string" && /^[0-9]{1,20}$/u.test(value)

const validToken = (value: unknown): value is string =>
  typeof value === "string" && /^[A-Za-z0-9._~-]{3,512}$/u.test(value)

const decodeHex = (value: string, byteLength: number): Uint8Array<ArrayBuffer> | null => {
  if (value.length !== byteLength * 2 || !/^[\da-f]+$/iu.test(value)) return null
  const bytes = new Uint8Array(byteLength)
  for (let i = 0; i < byteLength; i++) bytes[i] = Number.parseInt(value.slice(i * 2, i * 2 + 2), 16)
  return bytes
}

export const isDiscordPublicKey = (value: string): boolean => decodeHex(value, 32) !== null

/** Verifies the exact request bytes. Decode JSON and authorize the source only after this passes. */
export async function verifyDiscordInteraction(
  body: Uint8Array,
  headers: Headers,
  publicKey: string,
  nowMs = Date.now(),
): Promise<boolean> {
  const timestamp = headers.get("x-signature-timestamp")
  const signature = decodeHex(headers.get("x-signature-ed25519") ?? "", 64)
  const key = decodeHex(publicKey, 32)
  if (
    timestamp === null || !isFreshTimestamp(timestamp, channels.discord.channel.toleranceSeconds, nowMs) ||
    signature === null || key === null
  ) {
    return false
  }
  const imported = await crypto.subtle.importKey("raw", key, "Ed25519", false, ["verify"])
  return crypto.subtle.verify("Ed25519", imported, signature, signedBytes(timestamp, body))
}

export function discordReplyRequest(applicationId: string, token: string, reply: string): Request {
  if (!isDiscordId(applicationId) || !validToken(token)) throw new Error("Invalid Discord reply credentials.")
  const content = reply.length > 2000 ? reply.slice(0, 1999).replace(/[\uD800-\uDBFF]$/u, "") + "…" : reply
  return new Request(`${channels.discord.channel.apiBaseUrl}/webhooks/${applicationId}/${encodeURIComponent(token)}/messages/@original`, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ content, allowed_mentions: { parse: [] } }),
    redirect: "manual",
  })
}
