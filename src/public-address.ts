import { hasControlCharacter } from "./control-characters.js"

const dnsLabel = /^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/u
const nonPublicSuffix = /\.(localhost|local|internal|lan|home|test|invalid|example|onion)$/u

/**
 * Read a public HTTPS address from a descriptor someone else published. Refuses a port, user
 * information, a fragment, a template, an IP address and a name that is not public. A query is
 * refused unless the caller allows one.
 */
export function publicHttpsAddress(
	value: unknown,
	{ query = false }: { readonly query?: boolean } = {},
): URL | null {
	if (
		typeof value !== "string" ||
		!value.startsWith("https://") ||
		(query ? /[\s\\{}#]/u : /[\s\\{}?#]/u).test(value) ||
		hasControlCharacter(value)
	) {
		return null
	}
	const url = URL.parse(value)
	if (url === null || url.username !== "" || url.password !== "" || url.port !== "") {
		return null
	}

	const labels = url.hostname.split(".")
	const suffix = labels.at(-1) ?? ""
	if (
		labels.length < 2 ||
		!/[a-z]/u.test(suffix) ||
		labels.some((label) => !dnsLabel.test(label)) ||
		nonPublicSuffix.test(url.hostname)
	) {
		return null
	}
	return url
}
