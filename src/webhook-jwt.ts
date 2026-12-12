import { isList } from "./json.ts"
import type { EventVerifier, JsonValue } from "./definition.js"
import { decodeBase64, encodeBase64 } from "./signatures.ts"
import { bodyValue, isRecord, parsePayload } from "./webhook-values.ts"

export interface WebhookPublicKey extends JsonWebKey {
	readonly kid?: string
	readonly endorsements?: ReadonlyArray<string>
}

export interface WebhookJwtOptions {
	readonly audience: string
	readonly keySet: {
		readonly url: string
		readonly fetchedAtMs: number
		readonly keys: ReadonlyArray<WebhookPublicKey>
	}
	readonly credentials?: Readonly<Record<string, string>>
}

type Claim = string | number | boolean
export interface JwtVerifier {
	readonly header: string
	readonly url: string
	/** What the key address serves: a JSON Web Key Set, or key ids mapped to PEM certificates. */
	readonly keysFormat: "jwks" | "x509"
	readonly issuers: ReadonlyArray<string>
	readonly maxAgeSeconds: number
	readonly skewSeconds: number
	readonly claims: Readonly<Record<string, Claim>>
	/** Claims that must name the same address as a body field, compared without case or a trailing slash. */
	readonly addressClaims: Readonly<Record<string, string>>
	readonly endorsement?: string
}

function normalAddress(value: unknown): string {
	return typeof value === "string" ? value.toLowerCase().replace(/\/+$/u, "") : ""
}

/** Two spellings of one service address: letter case and a trailing slash do not distinguish them. */
function sameAddress(left: unknown, right: unknown): boolean {
	const address = normalAddress(left)
	return address !== "" && address === normalAddress(right)
}

const bodyField = /^\{body\.([A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*)\}$/u
const credentialField = /^\{credential\.([A-Za-z0-9_-]+)\}$/u

function isClaim(value: JsonValue): value is Claim {
	return (
		typeof value === "boolean" ||
		(typeof value === "number" && Number.isFinite(value)) ||
		(typeof value === "string" &&
			(!/[{}]/u.test(value) || bodyField.test(value) || credentialField.test(value)))
	)
}

function isClaimMap(
	value: Readonly<Record<string, JsonValue>> | undefined,
): value is Readonly<Record<string, Claim>> {
	return value !== undefined && Object.values(value).every(isClaim)
}

export function jwtPlan(spec: EventVerifier): JwtVerifier {
	const {
		header,
		issuer,
		claims,
		endorsement,
		audience,
		address_claims = {},
		more_issuers = [],
		keys_format = "jwks",
		skew_seconds = 300,
		keys_max_age_seconds = 86_400,
	} = spec
	const address = typeof spec.keys === "string" ? URL.parse(spec.keys) : null
	if (
		spec.algorithm !== "RS256" ||
		typeof header !== "string" ||
		!/^[a-z0-9_-]+$/iu.test(header) ||
		typeof issuer !== "string" ||
		issuer.length === 0 ||
		address?.protocol !== "https:" ||
		address.username !== "" ||
		address.password !== "" ||
		address.hash !== "" ||
		(keys_format !== "jwks" && keys_format !== "x509") ||
		!Number.isSafeInteger(skew_seconds) ||
		skew_seconds < 0 ||
		skew_seconds > 300 ||
		!Number.isSafeInteger(keys_max_age_seconds) ||
		keys_max_age_seconds <= 0 ||
		!isList(more_issuers) ||
		more_issuers.some((value) => typeof value !== "string" || value.length === 0) ||
		(endorsement !== undefined && !bodyField.test(endorsement)) ||
		(audience !== undefined && !credentialField.test(audience)) ||
		Object.values(address_claims).some((value) => !bodyField.test(value)) ||
		Object.keys(address_claims).some(
			(name) => claims !== undefined && Object.hasOwn(claims, name),
		) ||
		!isClaimMap(claims)
	) {
		throw new Error("JWT needs an RS256 key source, issuer, and supported claim rules")
	}
	return {
		header,
		url: address.href,
		keysFormat: keys_format,
		issuers: [issuer, ...more_issuers],
		maxAgeSeconds: keys_max_age_seconds,
		skewSeconds: skew_seconds,
		claims,
		addressClaims: address_claims,
		...(endorsement === undefined ? {} : { endorsement }),
	}
}

function decodePart(part: string): Uint8Array<ArrayBuffer> | null {
	if (!/^[a-z0-9_-]+$/iu.test(part) || part.length % 4 === 1) {
		return null
	}
	const base64 = part.replaceAll("-", "+").replaceAll("_", "/")
	const bytes = decodeBase64(base64)
	return bytes !== null && encodeBase64(bytes).replace(/=+$/u, "") === base64 ? bytes : null
}

const MAX_TOKEN_BYTES = 16_384
const bearer = /^Bearer ([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]+)$/iu
const keyName = /^[!-~]{1,256}$/u
const encoder = new TextEncoder()
const temporalClaim = (value: unknown): value is number =>
	typeof value === "number" && Number.isSafeInteger(value) && value >= 0

function expectedClaim(
	rule: Claim,
	body: Readonly<Record<string, unknown>>,
	credentials: Readonly<Record<string, string>> | undefined,
) {
	if (typeof rule !== "string") {
		return rule
	}
	const path = bodyField.exec(rule)?.[1]
	if (path !== undefined) {
		return bodyValue(body, path)
	}
	const name = credentialField.exec(rule)?.[1]
	if (name === undefined) {
		return rule
	}
	return credentials !== undefined && Object.hasOwn(credentials, name)
		? credentials[name]
		: undefined
}

export async function verifyJwt(
	spec: JwtVerifier,
	headers: Headers,
	body: Readonly<Record<string, unknown>>,
	auth: WebhookJwtOptions | undefined,
	nowMs: number,
): Promise<"signature" | "timestamp" | "keys" | "claims" | null> {
	const keySet = auth?.keySet
	if (
		keySet?.url !== spec.url ||
		!Number.isSafeInteger(keySet.fetchedAtMs) ||
		keySet.fetchedAtMs < 0 ||
		keySet.fetchedAtMs > nowMs ||
		nowMs - keySet.fetchedAtMs > spec.maxAgeSeconds * 1000 ||
		!isList(keySet.keys)
	) {
		return "keys"
	}
	const audience = auth?.audience
	if (typeof audience !== "string" || audience.length === 0) {
		return "claims"
	}

	const raw = headers.get(spec.header)
	const token = raw === null || raw.length > MAX_TOKEN_BYTES ? null : bearer.exec(raw)
	if (token === null) {
		return "signature"
	}
	const [, headerPart, claimsPart, signaturePart] = token
	if (headerPart === undefined || claimsPart === undefined || signaturePart === undefined) {
		return "signature"
	}
	const encodedHeader = decodePart(headerPart)
	const signature = decodePart(signaturePart)
	if (encodedHeader === null || signature === null) {
		return "signature"
	}
	const header = parsePayload(encodedHeader)
	if (
		!isRecord(header) ||
		header.alg !== "RS256" ||
		typeof header.kid !== "string" ||
		!keyName.test(header.kid) ||
		Object.hasOwn(header, "crit") ||
		Object.hasOwn(header, "b64")
	) {
		return "signature"
	}
	const matches = keySet.keys.filter((key) => key?.kid === header.kid)
	const key: WebhookPublicKey | undefined = matches.length === 1 ? matches[0] : undefined
	if (
		key?.kty !== "RSA" ||
		(key.alg !== undefined && key.alg !== "RS256") ||
		(key.use !== undefined && key.use !== "sig") ||
		typeof key.n !== "string" ||
		typeof key.e !== "string"
	) {
		return "keys"
	}
	const modulus = decodePart(key.n)
	if (
		modulus === null ||
		modulus.length < 256 ||
		modulus.length > 1024 ||
		modulus[0] === 0 ||
		(modulus.length === 256 && (modulus[0] ?? 0) < 128)
	) {
		return "keys"
	}
	const algorithm = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }
	let imported: CryptoKey
	try {
		imported = await crypto.subtle.importKey(
			"jwk",
			{ kty: "RSA", n: key.n, e: key.e },
			algorithm,
			false,
			["verify"],
		)
	} catch {
		return "keys"
	}
	if (
		!(await crypto.subtle.verify(
			algorithm,
			imported,
			signature,
			encoder.encode(headerPart + "." + claimsPart),
		))
	) {
		return "signature"
	}

	const encodedClaims = decodePart(claimsPart)
	const claims = encodedClaims === null ? null : parsePayload(encodedClaims)
	if (
		!isRecord(claims) ||
		typeof claims.iss !== "string" ||
		!spec.issuers.includes(claims.iss) ||
		claims.aud !== audience
	) {
		return "claims"
	}
	const now = Math.floor(nowMs / 1000)
	const { exp, nbf, iat } = claims
	if (
		!Number.isFinite(now) ||
		!temporalClaim(exp) ||
		exp <= now - spec.skewSeconds ||
		(nbf !== undefined && (!temporalClaim(nbf) || nbf > now + spec.skewSeconds || nbf >= exp)) ||
		(iat !== undefined && (!temporalClaim(iat) || iat > now + spec.skewSeconds || iat >= exp))
	) {
		return "timestamp"
	}
	for (const [name, rule] of Object.entries(spec.claims)) {
		const expected = expectedClaim(rule, body, auth?.credentials)
		if (
			(typeof expected !== "string" &&
				typeof expected !== "number" &&
				typeof expected !== "boolean") ||
			expected === "" ||
			!Object.hasOwn(claims, name) ||
			claims[name] !== expected
		) {
			return "claims"
		}
	}
	for (const [name, rule] of Object.entries(spec.addressClaims)) {
		// A missing claim is no address, so it never matches.
		if (!sameAddress(claims[name], expectedClaim(rule, body, auth?.credentials))) {
			return "claims"
		}
	}
	if (spec.endorsement !== undefined) {
		const channel = expectedClaim(spec.endorsement, body, auth?.credentials)
		if (
			typeof channel !== "string" ||
			!Array.isArray(key.endorsements) ||
			!key.endorsements.includes(channel)
		) {
			return "claims"
		}
	}
	return null
}
