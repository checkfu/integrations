import { isList } from "./json.ts"
import type { WebhookPublicKey } from "./webhook-jwt.ts"
import { decodeBase64, encodeBase64 } from "./signatures.ts"
import { isRecord } from "./webhook-values.ts"

const MAX_CERTIFICATES = 16
const MAX_DER_BYTES = 8192
const MAX_JWKS_KEYS = 512
const keyName = /^[!-~]{1,256}$/u
const pem = /^-----BEGIN CERTIFICATE-----\n([A-Za-z0-9+/=\n]+\n)-----END CERTIFICATE-----\n?$/u
// The DER object identifier 1.2.840.113549.1.1.1, rsaEncryption.
const rsaEncryption = [0x2a, 0x86, 0x48, 0x86, 0xf7, 0x0d, 0x01, 0x01, 0x01]

interface Node {
	readonly tag: number
	/** Where the element's tag is. */
	readonly offset: number
	/** Where its contents start and end. */
	readonly start: number
	readonly end: number
}

/** One DER element inside `[offset, limit)`: a low tag number and a minimal definite length. */
function readNode(bytes: Uint8Array, offset: number, limit: number): Node | null {
	const tag = bytes[offset]
	let length = bytes[offset + 1]
	if (tag === undefined || length === undefined || offset + 2 > limit || (tag & 0x1f) === 0x1f) {
		return null
	}
	let start = offset + 2
	if (length > 0x7f) {
		const count = length & 0x7f
		// Two length bytes reach 65,535, more than any certificate read here.
		if (count === 0 || count > 2 || start + count > limit || bytes[start] === 0) {
			return null
		}
		length = 0
		for (const byte of bytes.subarray(start, start + count)) {
			length = length * 256 + byte
		}
		if (length < 0x80) {
			return null
		}
		start += count
	}
	const end = start + length
	return end > limit ? null : { tag, offset, start, end }
}

/** The elements that fill `[start, end)` exactly, or null when they do not. */
function children(bytes: Uint8Array, { start, end }: Node): ReadonlyArray<Node> | null {
	const nodes: Array<Node> = []
	for (let offset = start; offset < end;) {
		const node = readNode(bytes, offset, end)
		if (node === null || nodes.length === 16) {
			return null
		}
		nodes.push(node)
		offset = node.end
	}
	return nodes
}

const SEQUENCE = 0x30
const tags = (nodes: ReadonlyArray<Node>) => nodes.map(({ tag }) => tag).join(",")

/**
 * The SubjectPublicKeyInfo of a DER certificate whose key is RSA (RFC 5280, section 4.1).
 * The walk checks the certificate's outline and nothing it does not need: the certificate's own
 * signature, names and dates are not read, because trust comes from the HTTPS key address.
 */
function rsaPublicKeyInfo(der: Uint8Array): Uint8Array<ArrayBuffer> | null {
	const certificate = readNode(der, 0, der.length)
	if (certificate?.tag !== SEQUENCE || certificate.end !== der.length) {
		return null
	}
	const [tbs, ...rest] = children(der, certificate) ?? []
	if (tbs?.tag !== SEQUENCE || tags(rest) !== "48,3") {
		return null
	}
	// An explicit version comes first when present; then serial, signature, issuer, validity,
	// subject and the key. Optional unique identifiers and extensions may follow.
	const fields = children(der, tbs) ?? []
	const first = fields[0]?.tag === 0xa0 ? 1 : 0
	const outline = fields.slice(first, first + 6)
	const key = outline[5]
	if (tags(outline) !== "2,48,48,48,48,48" || key === undefined) {
		return null
	}
	const [algorithm, ...bits] = children(der, key) ?? []
	const [oid, parameters, ...extra] =
		algorithm === undefined ? [] : (children(der, algorithm) ?? [])
	if (
		algorithm?.tag !== SEQUENCE ||
		tags(bits) !== "3" ||
		oid?.tag !== 0x06 ||
		oid.end - oid.start !== rsaEncryption.length ||
		rsaEncryption.some((byte, index) => der[oid.start + index] !== byte) ||
		(parameters !== undefined &&
			(parameters.tag !== 0x05 || parameters.end !== parameters.start)) ||
		extra.length !== 0
	) {
		return null
	}
	return der.slice(key.offset, key.end)
}

/** The DER bytes of exactly one PEM certificate, or null. */
function certificateBytes(text: unknown): Uint8Array<ArrayBuffer> | null {
	if (typeof text !== "string" || text.length > MAX_DER_BYTES * 2) {
		return null
	}
	const body = pem.exec(text.replaceAll("\r\n", "\n"))?.[1]?.replaceAll("\n", "")
	const der = body === undefined || body === "" ? null : decodeBase64(body)
	return der === null || der.length > MAX_DER_BYTES || encodeBase64(der) !== body ? null : der
}

/** The RSA public key of one PEM certificate, as a JSON Web Key named `kid`. */
async function certificateKey(kid: string, text: unknown): Promise<WebhookPublicKey | null> {
	const der = certificateBytes(text)
	const info = der === null ? null : rsaPublicKeyInfo(der)
	if (info === null) {
		return null
	}
	try {
		const key = await crypto.subtle.importKey(
			"spki",
			info,
			{ name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
			true,
			["verify"],
		)
		const { kty, n, e } = await crypto.subtle.exportKey("jwk", key)
		return kty === "RSA" && typeof n === "string" && typeof e === "string"
			? { kty, n, e, kid }
			: null
	} catch {
		return null
	}
}

/**
 * Read a key document into public keys. `x509` is a JSON object of key id to PEM certificate;
 * every entry must be an RSA certificate, or the whole document is refused. `jwks` is a JSON Web
 * Key Set, whose keys the verifier checks one by one.
 */
export async function documentKeys(
	format: "jwks" | "x509",
	document: unknown,
): Promise<ReadonlyArray<WebhookPublicKey> | null> {
	if (!isRecord(document)) {
		return null
	}
	if (format === "jwks") {
		const { keys } = document
		return isList(keys) && keys.length <= MAX_JWKS_KEYS ? keys.filter(isRecord) : null
	}
	const entries = Object.entries(document)
	if (entries.length === 0 || entries.length > MAX_CERTIFICATES) {
		return null
	}
	const keys = await Promise.all(
		entries.map(([kid, text]) => (keyName.test(kid) ? certificateKey(kid, text) : null)),
	)
	return keys.every((key) => key !== null) ? keys : null
}
