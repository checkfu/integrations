const utf8 = new TextEncoder()

export function decodeHex(value: string, byteLength: number): Uint8Array<ArrayBuffer> | null {
	if (value.length !== byteLength * 2 || !/^[\da-f]+$/iu.test(value)) {
		return null
	}
	const bytes = new Uint8Array(byteLength)
	for (let i = 0; i < byteLength; i++) {
		bytes[i] = Number.parseInt(value.slice(i * 2, i * 2 + 2), 16)
	}
	return bytes
}

export function encodeHex(bytes: Uint8Array): string {
	return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("")
}

export function signedBytes(prefix: string, body: Uint8Array): Uint8Array<ArrayBuffer> {
	const header = utf8.encode(prefix)
	const bytes = new Uint8Array(header.length + body.length)
	bytes.set(header)
	bytes.set(body, header.length)
	return bytes
}

export function isFreshTimestamp(value: string, toleranceSeconds: number, nowMs: number): boolean {
	if (!/^\d{1,16}$/u.test(value)) {
		return false
	}
	const seconds = Number(value)
	return (
		Number.isSafeInteger(seconds) &&
		Math.abs(Math.floor(nowMs / 1000) - seconds) <= toleranceSeconds
	)
}

export function decodeBase64(value: string): Uint8Array<ArrayBuffer> | null {
	try {
		return Uint8Array.from(atob(value), (character) => character.charCodeAt(0))
	} catch {
		return null
	}
}

export const standardSignatureLimit = 1024

export function encodeBase64(bytes: Uint8Array): string {
	let binary = ""
	for (const byte of bytes) {
		binary += String.fromCharCode(byte)
	}
	return btoa(binary)
}

export function decodeStandardSigningSecret(secret: string): Uint8Array<ArrayBuffer> | null {
	const key = decodeBase64(secret.startsWith("whsec_") ? secret.slice("whsec_".length) : secret)
	return key !== null && key.length >= 24 && key.length <= 64 ? key : null
}

export async function signHmacSha256(
	key: Uint8Array<ArrayBuffer>,
	content: Uint8Array<ArrayBuffer>,
): Promise<Uint8Array> {
	const signingKey = await crypto.subtle.importKey(
		"raw",
		key,
		{ name: "HMAC", hash: "SHA-256" },
		false,
		["sign"],
	)
	return new Uint8Array(await crypto.subtle.sign("HMAC", signingKey, content))
}

/** Verify a Standard Webhooks signature using the transport's decoded key and header values. */
export async function verifyStandardDelivery(
	body: Uint8Array,
	{
		id,
		timestamp,
		signatures,
	}: {
		readonly id: string | null
		readonly timestamp: string | null
		readonly signatures: string | null
	},
	secret: Uint8Array<ArrayBuffer>,
	nowMs: number,
	toleranceSeconds: number,
): Promise<"signature" | "timestamp" | null> {
	if (
		id === null ||
		id === "" ||
		id.includes(".") ||
		signatures === null ||
		signatures.length > standardSignatureLimit
	) {
		return "signature"
	}
	if (timestamp === null || !isFreshTimestamp(timestamp, toleranceSeconds, nowMs)) {
		return "timestamp"
	}
	const key = await crypto.subtle.importKey(
		"raw",
		secret,
		{ name: "HMAC", hash: "SHA-256" },
		false,
		["verify"],
	)
	const message = signedBytes(`${id}.${timestamp}.`, body)
	for (const signature of signatures.split(/\s+/u)) {
		const value = signature.startsWith("v1,") ? decodeBase64(signature.slice(3)) : null
		if (value?.length === 32 && (await crypto.subtle.verify("HMAC", key, value, message))) {
			return null
		}
	}
	return "signature"
}
