import type { SignatureResult } from "./webhook-hmac.js"

export interface SharedToken {
  readonly header?: string
  readonly bodyField?: string
  readonly maxLength: number
}

const encoder = new TextEncoder()

export async function verifySharedToken(
  proof: SharedToken,
  headers: Headers,
  payload: Readonly<Record<string, unknown>>,
  secret: string,
): Promise<SignatureResult> {
  const valid = (value: unknown): value is string =>
    typeof value === "string" && value.length > 0 && value.length <= proof.maxLength && /^[!-~]+$/u.test(value)
  if (!valid(secret)) return "secret"
  const token = proof.header !== undefined ? headers.get(proof.header) :
    proof.bodyField !== undefined && Object.hasOwn(payload, proof.bodyField) ? payload[proof.bodyField] : null
  if (!valid(token) || (proof.header !== undefined && token.includes(","))) return "signature"
  // A blinded MAC lets Web Crypto compare the two values without an early-exit string comparison.
  const key = await crypto.subtle.importKey(
    "raw", crypto.getRandomValues(new Uint8Array(32)), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"],
  )
  const expected = await crypto.subtle.sign("HMAC", key, encoder.encode(secret))
  return await crypto.subtle.verify("HMAC", key, expected, encoder.encode(token)) ? { signature: null } : "signature"
}
