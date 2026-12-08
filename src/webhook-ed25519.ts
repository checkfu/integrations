import type { EventVerifier } from "./definition.js"
import type { SignatureResult } from "./webhook-hmac.js"
import { decodeHex, isFreshTimestamp, signedBytes } from "./signatures.ts"

export type Ed25519Verifier = EventVerifier & {
  readonly type: "ed25519"
  readonly header: string
  readonly signed_content: string
  readonly timestampHeader: string
  readonly toleranceSeconds: number
}

export function ed25519Plan(spec: EventVerifier): Ed25519Verifier {
  const { header, timestamp, signed_content } = spec
  const timestampHeader = /^\{header\.([a-z0-9_-]+)\}$/iu.exec(timestamp?.value ?? "")?.[1]
  const toleranceSeconds = timestamp?.tolerance_seconds
  if (
    typeof header !== "string" ||
    !/^[a-z0-9_-]+$/iu.test(header) ||
    spec.encoding !== "hex" ||
    spec.header_format !== "{signature}" ||
    (spec.secret !== undefined && (spec.secret.decode !== "hex" || spec.secret.strip_prefix !== undefined)) ||
    spec.header_separator !== undefined ||
    spec.more_headers !== undefined ||
    spec.header_sets !== undefined ||
    timestampHeader === undefined ||
    timestampHeader.toLowerCase() === header.toLowerCase() ||
    timestamp?.unit !== "s" ||
    typeof toleranceSeconds !== "number" ||
    !Number.isFinite(toleranceSeconds) ||
    toleranceSeconds < 0 ||
    signed_content !== `${timestamp.value}{body}`
  ) {
    throw new Error("Ed25519 must sign a timestamp and raw body with a separate hex signature header")
  }
  return { ...spec, type: "ed25519", header, signed_content, timestampHeader, toleranceSeconds }
}

export async function verifyEd25519(
  body: Uint8Array,
  timestamp: string | null,
  signatureHeader: string | null,
  publicKey: string,
  toleranceSeconds: number,
  nowMs: number,
): Promise<SignatureResult> {
  const key = decodeHex(publicKey, 32)
  if (key === null) return "secret"
  if (timestamp === null || !isFreshTimestamp(timestamp, toleranceSeconds, nowMs)) return "timestamp"
  const signature = decodeHex(signatureHeader ?? "", 64)
  if (signature === null) return "signature"
  const imported = await crypto.subtle.importKey("raw", key, "Ed25519", false, ["verify"])
  return (await crypto.subtle.verify("Ed25519", imported, signature, signedBytes(timestamp, body)))
    ? { signature: null }
    : "signature"
}
