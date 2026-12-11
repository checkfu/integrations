import { hasControlCharacter } from "./control-characters.ts"
import type { EventVerifier, TimestampRule } from "./definition.js"
import {
	decodeBase64,
	decodeHex,
	decodeStandardSigningSecret,
	encodeBase64,
	encodeHex,
	isFreshTimestamp,
	signedBytes,
} from "./signatures.ts"
import type { SignedWebhookOptions, WebhookRequest } from "./webhooks.js"
import {
	bodyValue,
	isOpaqueId,
	isRecord,
	nonempty,
	parsePayload,
	readValue,
	renderValue,
} from "./webhook-values.ts"

const encoder = new TextEncoder()
const formDecoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true })
const signatureLimit = 1024
export const sortedFormSignedContent = "{url}{form_sorted}"
export const timestampSuffixSignedContent = "{body}{timestamp}"
const algorithms = {
	hmac_sha1: { hash: "SHA-1", byteLength: 20 },
	hmac_sha256: { hash: "SHA-256", byteLength: 32 },
	hmac_sha512: { hash: "SHA-512", byteLength: 64 },
} as const
type HmacType = keyof typeof algorithms

export function isHmacType(type: unknown): type is HmacType {
	return typeof type === "string" && Object.hasOwn(algorithms, type)
}

export type HmacVerifier = EventVerifier & {
	readonly type: HmacType
	readonly encoding: "hex" | "base64"
	readonly header: string
	readonly header_format: string
	readonly signed_content: string
}

export type SignatureResult =
	| { readonly signature: string | null }
	| "secret"
	| "signature"
	| "timestamp"

export interface HmacVerificationOptions extends SignedWebhookOptions {
	readonly nowMs: number
}

export function hmacKeyBytes(spec: Pick<EventVerifier, "secret">, secret: string) {
	if (secret === "") {
		return null
	}
	const prefix = spec.secret?.strip_prefix
	if (prefix !== undefined && !secret.startsWith(prefix)) {
		return null
	}
	const value = secret.slice(prefix?.length ?? 0)
	switch (spec.secret?.decode) {
		case "base64":
			return prefix === "whsec_" ? decodeStandardSigningSecret(secret) : decodeBase64(value)
		case "hex":
			return decodeHex(value, Math.floor(value.length / 2))
		default:
			return encoder.encode(value)
	}
}

function headerFields(spec: HmacVerifier) {
	const separator =
		spec.header_separator ?? (spec.header_format.includes("{timestamp}") ? "," : undefined)
	const fragments =
		separator === undefined ? [spec.header_format] : spec.header_format.split(separator)
	return { fragments, separator }
}

function capture(fragment: string, marker: string, raw: string): string | null {
	const index = fragment.indexOf(marker)
	if (index < 0) {
		return null
	}
	const prefix = fragment.slice(0, index)
	const suffix = fragment.slice(index + marker.length)
	if (
		!raw.startsWith(prefix) ||
		!raw.endsWith(suffix) ||
		raw.length <= prefix.length + suffix.length
	) {
		return null
	}
	return raw.slice(prefix.length, raw.length - suffix.length)
}

function configuredAddress(value: string | undefined): string | null {
	if (
		value === undefined ||
		value.length > 2048 ||
		!value.startsWith("https://") ||
		/[\s\\#]/u.test(value)
	) {
		return null
	}
	const url = URL.parse(value)
	return url !== null && url.username === "" && url.password === "" ? value : null
}

function decodeFormField(value: string): string {
	return decodeURIComponent(value.replaceAll("+", " "))
}

function canonicalForm(body: Uint8Array): string | null {
	try {
		const text = formDecoder.decode(body)
		if (hasControlCharacter(text) || text.includes(" ")) {
			return null
		}
		const fields = new Map<string, string>()
		for (const entry of text.split("&")) {
			const separator = entry.indexOf("=")
			if (separator <= 0) {
				return null
			}
			const name = decodeFormField(entry.slice(0, separator))
			const value = decodeFormField(entry.slice(separator + 1))
			if (!/^[A-Za-z0-9_.-]+$/u.test(name) || value.includes("\0") || fields.has(name)) {
				return null
			}
			fields.set(name, value)
		}
		return [...fields.keys()]
			.sort()
			.map((name) => name + fields.get(name))
			.join("")
	} catch {
		return null
	}
}

function signedContent(
	spec: HmacVerifier,
	{ headers, body }: WebhookRequest,
	timestamp: string | null,
	receiverUrl?: string,
) {
	if (spec.signed_content === timestampSuffixSignedContent) {
		// A JSON object ends before the timestamp begins.
		if (timestamp === null || !isRecord(parsePayload(body))) {
			return null
		}
		const suffix = encoder.encode(timestamp)
		const content = new Uint8Array(body.length + suffix.length)
		content.set(body)
		content.set(suffix, body.length)
		return content
	}
	if (spec.signed_content === "{url}{body}") {
		const address = configuredAddress(receiverUrl)
		return address === null ? null : signedBytes(address, body)
	}
	if (spec.signed_content === sortedFormSignedContent) {
		const address = configuredAddress(receiverUrl)
		const rejectedParameter = spec.reject_url_query_parameter
		if (
			address === null ||
			!/^https:\/\/[^/?#]+/u.test(address) ||
			hasControlCharacter(address) ||
			/%(?![0-9a-f]{2})/iu.test(address) ||
			(rejectedParameter !== undefined && new URL(address).searchParams.has(rejectedParameter))
		) {
			return null
		}
		const form = canonicalForm(body)
		return form === null ? null : encoder.encode(address + form)
	}
	const signingId = spec.signing_id?.slice(1, -1).toLowerCase()
	const prefix = renderValue(spec.signed_content.slice(0, -"{body}".length), (name) => {
		if (name === "timestamp") {
			return timestamp
		}
		const value = nonempty(readValue(name, headers, null))
		return name.toLowerCase() === signingId && value !== null && !isOpaqueId(value) ? null : value
	})
	return prefix === null ? null : signedBytes(prefix, body)
}

function isoTimestamp(value: unknown): number {
	if (
		typeof value !== "string" ||
		!/^\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])[Tt](?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,9})?(?:[Zz]|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/u.test(
			value,
		)
	) {
		return Number.NaN
	}
	const date = value.slice(0, 10)
	const midnight = new Date(date + "T00:00:00Z")
	if (!Number.isFinite(midnight.getTime()) || midnight.toISOString().slice(0, 10) !== date) {
		return Number.NaN
	}
	return Date.parse(value)
}

function timestampValid(
	value: unknown,
	unit: TimestampRule["unit"],
	limit: number,
	nowMs: number,
): boolean {
	if (unit === "s") {
		return typeof value === "string" && isFreshTimestamp(value, limit, nowMs)
	}
	const time = unit === "iso" ? isoTimestamp(value) : value
	return (
		typeof time === "number" && Number.isSafeInteger(time) && Math.abs(nowMs - time) <= limit * 1000
	)
}

export async function verifyHmac(
	spec: HmacVerifier,
	request: WebhookRequest,
	secret: string,
	{ nowMs, receiverUrl, timestampToleranceSeconds }: HmacVerificationOptions,
): Promise<SignatureResult> {
	const key = hmacKeyBytes(spec, secret)
	if (key === null || key.byteLength === 0) {
		return "secret"
	}
	const headers = [spec.header, ...(spec.more_headers ?? [])].flatMap((name) => {
		const value = request.headers.get(name)
		return value !== null && value.length <= signatureLimit ? [value] : []
	})
	if (headers.length === 0) {
		return "signature"
	}

	const { fragments, separator } = headerFields(spec)
	const signatureFormat = fragments.find((fragment) => fragment.includes("{signature}"))
	if (signatureFormat === undefined) {
		return "signature"
	}
	const values =
		separator === undefined
			? headers
			: headers.flatMap((header) => header.split(separator).map((value) => value.trim()))
	const timestampRule = spec.timestamp
	const declaredTolerance = timestampRule?.tolerance_seconds
	const tolerance = declaredTolerance === "host" ? timestampToleranceSeconds : declaredTolerance
	if (
		declaredTolerance === "host" &&
		(typeof tolerance !== "number" || !Number.isSafeInteger(tolerance) || tolerance < 0)
	) {
		return "timestamp"
	}
	let timestamp = null
	const bodyTimestamp = timestampRule?.value?.match(/^\{body\.([^{}]+)\}$/u)?.[1]
	if (timestampRule !== undefined && typeof tolerance === "number" && bodyTimestamp === undefined) {
		const format = fragments.find((fragment) => fragment.includes("{timestamp}"))
		const captures =
			format === undefined
				? []
				: values
						.map((value) => capture(format, "{timestamp}", value))
						.filter((value) => value !== null)
		timestamp =
			timestampRule.value === undefined
				? (captures[0] ?? null)
				: renderValue(timestampRule.value, (name) =>
						nonempty(readValue(name, request.headers, null)),
					)
		const time =
			timestampRule.unit === "ms" &&
			timestamp !== null &&
			/^(?:0|[1-9][0-9]{0,15})$/u.test(timestamp)
				? Number(timestamp)
				: timestamp
		if (captures.length > 1 || !timestampValid(time, timestampRule.unit, tolerance, nowMs)) {
			return "timestamp"
		}
	}
	const content = signedContent(spec, request, timestamp, receiverUrl)
	if (content === null) {
		return "signature"
	}
	const { hash, byteLength } = algorithms[spec.type]
	const mac = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash }, false, ["verify"])
	for (const value of values) {
		const signature = capture(signatureFormat, "{signature}", value)
		if (signature === null) {
			continue
		}
		const bytes =
			spec.encoding === "hex" ? decodeHex(signature, byteLength) : decodeBase64(signature)
		if (
			bytes?.length !== byteLength ||
			!(await crypto.subtle.verify("HMAC", mac, bytes, content))
		) {
			continue
		}
		if (
			timestampRule !== undefined &&
			typeof tolerance === "number" &&
			bodyTimestamp !== undefined
		) {
			const payload = parsePayload(request.body)
			if (
				isRecord(payload) &&
				!timestampValid(bodyValue(payload, bodyTimestamp), timestampRule.unit, tolerance, nowMs)
			) {
				return "timestamp"
			}
		}
		return { signature: encodeHex(bytes) }
	}
	return "signature"
}

export async function signHmacRequest(
	spec: HmacVerifier,
	body: Uint8Array,
	secret: string,
	nowMs: number,
	id: string,
	idTemplate: string | undefined,
	receiverUrl?: string,
): Promise<WebhookRequest> {
	const key = hmacKeyBytes(spec, secret)
	if (key === null || key.byteLength === 0) {
		throw new Error("Invalid webhook signing secret.")
	}
	const headers = new Headers()
	const unit = spec.timestamp?.unit
	const time =
		unit === "iso"
			? new Date(nowMs).toISOString()
			: String(Math.floor(unit === "ms" ? nowMs : nowMs / 1000))
	const timeHeader = spec.timestamp?.value?.match(/^\{header\.([^{}]+)\}$/u)?.[1]
	const idHeader = (spec.signing_id ?? idTemplate)?.match(/^\{header\.([^{}]+)\}$/u)?.[1]
	if (timeHeader !== undefined) {
		headers.set(timeHeader, time)
	}
	if (idHeader !== undefined) {
		headers.set(idHeader, id)
	}
	if (spec.signed_content === sortedFormSignedContent) {
		headers.set("content-type", "application/x-www-form-urlencoded")
	}
	const content = signedContent(spec, { body, headers }, time, receiverUrl)
	if (content === null) {
		throw new Error("Missing signed webhook inputs.")
	}
	const { hash } = algorithms[spec.type]
	const signingKey = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash }, false, [
		"sign",
	])
	const signature = new Uint8Array(await crypto.subtle.sign("HMAC", signingKey, content))
	headers.set(
		spec.header,
		spec.header_format
			.replace("{timestamp}", time)
			.replace(
				"{signature}",
				spec.encoding === "hex" ? encodeHex(signature) : encodeBase64(signature),
			),
	)
	return { body, headers }
}
