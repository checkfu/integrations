import { channels } from "./generated/channels.js";
import { decodeHex, isFreshTimestamp, signedBytes } from "./signatures.js";
export { channels };
export const isDiscordId = (value) => typeof value === "string" && /^[0-9]{1,20}$/u.test(value);
const validToken = (value) => typeof value === "string" && /^[A-Za-z0-9._~-]{3,512}$/u.test(value);
export const isDiscordPublicKey = (value) => decodeHex(value, 32) !== null;
const discordTimestampHeader = "x-signature-timestamp";
const discordSignatureHeader = "x-signature-ed25519";
export const interactionVerificationHeaders = Object.freeze([discordTimestampHeader, discordSignatureHeader]);
/** Verifies the exact request bytes. Decode JSON and authorize the source only after this passes. */
export async function verifyDiscordInteraction(body, headers, publicKey, nowMs = Date.now()) {
    const timestamp = headers.get(discordTimestampHeader);
    const signature = decodeHex(headers.get(discordSignatureHeader) ?? "", 64);
    const key = decodeHex(publicKey, 32);
    if (timestamp === null || !isFreshTimestamp(timestamp, channels.discord.channel.toleranceSeconds, nowMs) ||
        signature === null || key === null) {
        return false;
    }
    const imported = await crypto.subtle.importKey("raw", key, "Ed25519", false, ["verify"]);
    return crypto.subtle.verify("Ed25519", imported, signature, signedBytes(timestamp, body));
}
export function discordReplyRequest(applicationId, token, reply) {
    if (!isDiscordId(applicationId) || !validToken(token))
        throw new Error("Invalid Discord reply credentials.");
    const content = reply.length > 2000 ? reply.slice(0, 1999).replace(/[\uD800-\uDBFF]$/u, "") + "…" : reply;
    return new Request(`${channels.discord.channel.apiBaseUrl}/webhooks/${applicationId}/${encodeURIComponent(token)}/messages/@original`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ content, allowed_mentions: { parse: [] } }),
        redirect: "manual",
    });
}
