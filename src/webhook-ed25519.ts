import type { EventVerifier } from "./definition.js"
import type { SignatureResult } from "./webhook-hmac.js"
import {
	decodeBase64,
	decodeHex,
	encodeBase64,
	isFreshTimestamp,
	signedBytes,
} from "./signatures.ts"

type Encoding = "hex" | "base64"

interface Ed25519Wire {
	readonly encoding: Encoding
	readonly keyEncoding?: Encoding
	readonly timestampDelimiter?: string
}

export type Ed25519Verifier = EventVerifier &
	Ed25519Wire & {
		readonly type: "ed25519"
		readonly header: string
		readonly signed_content: string
		readonly timestampHeader: string
		readonly toleranceSeconds: number
	}

export function ed25519Plan(spec: EventVerifier): Ed25519Verifier {
	const { encoding, header, timestamp, signed_content } = spec
	const timestampHeader = /^\{header\.([a-z0-9_-]+)\}$/iu.exec(timestamp?.value ?? "")?.[1]
	const toleranceSeconds = timestamp?.tolerance_seconds
	const timestampValue = timestamp?.value ?? ""
	const timestampDelimiter =
		signed_content?.startsWith(timestampValue) && signed_content.endsWith("{body}")
			? signed_content.slice(timestampValue.length, -"{body}".length)
			: null
	const keyEncoding = spec.secret === undefined ? "hex" : spec.secret.decode
	if (
		typeof header !== "string" ||
		!/^[a-z0-9_-]+$/iu.test(header) ||
		(encoding !== "hex" && encoding !== "base64") ||
		spec.header_format !== "{signature}" ||
		(keyEncoding !== "hex" && keyEncoding !== "base64") ||
		spec.secret?.strip_prefix !== undefined ||
		spec.header_separator !== undefined ||
		spec.more_headers !== undefined ||
		spec.header_sets !== undefined ||
		timestampHeader === undefined ||
		timestampHeader.toLowerCase() === header.toLowerCase() ||
		timestamp?.unit !== "s" ||
		typeof toleranceSeconds !== "number" ||
		!Number.isFinite(toleranceSeconds) ||
		toleranceSeconds < 0 ||
		signed_content === undefined ||
		timestampDelimiter === null ||
		!/^[ .:_|-]{0,8}$/u.test(timestampDelimiter)
	) {
		throw new Error(
			"Ed25519 must sign a timestamp and raw body with a separate hex or base64 signature header",
		)
	}
	return {
		...spec,
		type: "ed25519",
		encoding,
		header,
		signed_content,
		timestampHeader,
		toleranceSeconds,
		...(keyEncoding === "hex" ? {} : { keyEncoding }),
		...(timestampDelimiter === "" ? {} : { timestampDelimiter }),
	}
}

function decodeWireValue(
	value: string,
	encoding: Encoding,
	byteLength: number,
): Uint8Array<ArrayBuffer> | null {
	if (encoding === "hex") {
		return decodeHex(value, byteLength)
	}
	if (value.length !== Math.ceil(byteLength / 3) * 4) {
		return null
	}
	const bytes = decodeBase64(value)
	return bytes?.length === byteLength && encodeBase64(bytes) === value ? bytes : null
}

export async function verifyEd25519(
	body: Uint8Array,
	timestamp: string | null,
	signatureHeader: string | null,
	publicKey: string,
	toleranceSeconds: number,
	nowMs: number,
	wire: Ed25519Wire = { encoding: "hex" },
): Promise<SignatureResult> {
	const key = decodeWireValue(publicKey, wire.keyEncoding ?? "hex", 32)
	if (key === null) {
		return "secret"
	}
	if (timestamp === null || !isFreshTimestamp(timestamp, toleranceSeconds, nowMs)) {
		return "timestamp"
	}
	const signature = decodeWireValue(signatureHeader ?? "", wire.encoding, 64)
	if (signature === null) {
		return "signature"
	}
	const imported = await crypto.subtle.importKey("raw", key, "Ed25519", false, ["verify"])
	return (await crypto.subtle.verify(
		"Ed25519",
		imported,
		signature,
		signedBytes(timestamp + (wire.timestampDelimiter ?? ""), body),
	))
		? { signature: null }
		: "signature"
}
