import { hasControlCharacter } from "./control-characters.js"
import type {
	CredentialAcceptance,
	CredentialDefinition,
	CredentialSend,
	ServiceDefinition,
	SettingField,
} from "./definition.js"
import { publicHttpsAddress } from "./public-address.js"
import { integrationUrl } from "./templates.js"
import { validateDefinition } from "./validate.js"
import { isMapping } from "./validation.js"

export interface OpenApiImport {
	/** A private definition that passes `validateDefinition`. The host decides its tier. */
	readonly definition: ServiceDefinition
	/** Security schemes and requirements the format cannot express, with the reason. */
	readonly unsupported: ReadonlyArray<{ readonly scheme: string; readonly reason: string }>
}

export interface OpenApiImportOptions {
	/** The HTTPS address the document was fetched from. Relative servers resolve against it. */
	readonly url?: string
	readonly id?: string
	readonly name?: string
}

type Mapping = Record<string, unknown>

const maxSchemes = 32
const maxVariables = 16
const maxServers = 16
const maxChoices = 64
const maxRequirements = 64
const maxScopes = 200
const maxAddress = 2048

const definitionId = /^[a-z][a-z0-9-]*$/u
const identifier = /^[a-z][a-z0-9_]{0,63}$/u
const hostLabels = /^(?:[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?\.)*[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/u
const pathValue = /^[A-Za-z0-9._~-]{1,128}$/u
const basePath = /^(?:\/[A-Za-z0-9._~!$&'()*+,;=:@%{}-]*)*$/u
const headerName = /^[!#$%&'*+.^_`|~0-9A-Za-z-]{1,64}$/u
const queryName = /^[A-Za-z0-9_.~-]{1,64}$/u
const refusedHeaders = new Set([
	"host",
	"content-length",
	"transfer-encoding",
	"connection",
	"cookie",
])
const reservedIds = new Set(["constructor", "prototype"])

function text(value: unknown, limit: number): string | null {
	return typeof value === "string" &&
		value !== "" &&
		value.length <= limit &&
		!hasControlCharacter(value)
		? value
		: null
}

/** Shown to a person, so it carries no control characters and stays short. */
function printable(value: string): string {
	let result = ""
	for (const character of value.slice(0, 128)) {
		result += character < " " || character === "\u007F" ? " " : character
	}
	return result.trim() || "unnamed"
}

function identifierFrom(name: string, fallback: string): string | null {
	const words = name
		.slice(0, 256)
		.replaceAll(/([a-z\d])([A-Z])/gu, "$1_$2")
		.toLowerCase()
		.replaceAll(/[^a-z\d]+/gu, "_")
		.replaceAll(/^_+|_+$/gu, "")
		.slice(0, 48)
		.replace(/_+$/u, "")
	const id = words === "" ? fallback : /^[a-z]/u.test(words) ? words : `${fallback}_${words}`
	const safe = reservedIds.has(id) ? `${fallback}_${id}` : id
	return identifier.test(safe) ? safe : null
}

interface Base {
	readonly template: string
	readonly settings: ReadonlyArray<SettingField>
	/** The fixed host, or the fixed parent a hostname setting stays under. */
	readonly domain: string
}

function staticChoices(values: ReadonlyArray<string>): NonNullable<SettingField["choices"]> {
	return values.map((value) => ({ value, label: value, hosts: {} }))
}

function choicesOf(variable: Mapping): ReadonlyArray<string> | null | undefined {
	const choices = variable.enum
	if (choices === undefined) {
		return undefined
	}
	if (!Array.isArray(choices) || choices.length === 0 || choices.length > maxChoices) {
		return null
	}
	const values: Array<string> = []
	for (const choice of choices) {
		if (typeof choice !== "string" || values.includes(choice)) {
			return null
		}
		values.push(choice)
	}
	return values
}

/** Turn one server address and its variables into a base address template and settings. */
function baseFrom(address: string, variables: unknown): Base | null {
	if (address.length > maxAddress || hasControlCharacter(address) || /[\s\\]/u.test(address)) {
		return null
	}
	const parts = /^https:\/\/([^/?#]+)(\/[^?#]*)?$/u.exec(address)
	const path = parts?.[2] ?? ""
	if (parts === null || parts[1] === undefined || !basePath.test(path)) {
		return null
	}
	// Host names compare in lower case. A variable name keeps its spelling.
	const authority = parts[1].replaceAll(
		/(^|\})([^{}]*)/gu,
		(_, close: string, fixed: string) => close + fixed.toLowerCase(),
	)
	const declared = isMapping(variables) ? variables : {}
	const allowed = new Set(Object.keys(declared).slice(0, maxVariables))
	const placeholder = /\{([^{}]*)\}/gu
	const inHost = Array.from(authority.matchAll(placeholder), ([, name]) => name ?? "")
	const inPath = Array.from(path.matchAll(placeholder), ([, name]) => name ?? "")
	if (
		/[{}]/u.test(authority.replaceAll(placeholder, "") + path.replaceAll(placeholder, "")) ||
		new Set(inHost).size !== inHost.length ||
		inHost.some((name) => inPath.includes(name)) ||
		new Set([...inHost, ...inPath]).size > maxVariables
	) {
		return null
	}

	const settings: Array<SettingField> = []
	const ids = new Map<string, string>()
	const samples: Record<string, string> = {}
	let host = authority
	let domain: string | null = null
	for (const name of new Set([...inHost, ...inPath])) {
		const variable = allowed.has(name) ? declared[name] : undefined
		const id = identifierFrom(name, "setting")
		if (!isMapping(variable) || id === null || [...ids.values()].includes(id)) {
			return null
		}
		ids.set(name, id)
		const choices = choicesOf(variable)
		const fallback = text(variable.default, 253)
		const label = printable(name)
		if (choices === null) {
			return null
		}
		if (choices !== undefined) {
			const pattern = inHost.includes(name) ? hostLabels : pathValue
			if (choices.some((choice) => !pattern.test(choice) || choice === "." || choice === "..")) {
				return null
			}
			const first = choices[0]
			if (first === undefined) {
				return null
			}
			settings.push({
				id,
				label,
				choices: staticChoices(choices),
				...(fallback !== null && choices.includes(fallback) ? { default: fallback } : {}),
			})
			samples[id] = first
			continue
		}
		if (inHost.includes(name)) {
			// Free text in a hostname becomes a whole hostname held under the fixed remainder.
			const parent = authority.startsWith(`{${name}}.`) ? authority.slice(name.length + 3) : ""
			if (parent.split(".").length < 2 || !hostLabels.test(parent) || inHost.length !== 1) {
				return null
			}
			host = `{${name}}`
			domain = parent
			settings.push({
				id,
				label,
				help: `A hostname under ${parent}.`,
				placeholder: `name.${parent}`,
				host: { suffixes: [parent] },
				...(fallback !== null && hostLabels.test(fallback)
					? { default: `${fallback}.${parent}` }
					: {}),
			})
			samples[id] = `name.${parent}`
			continue
		}
		if (fallback !== null && (!pathValue.test(fallback) || fallback === "." || fallback === "..")) {
			return null
		}
		settings.push({ id, label, ...(fallback === null ? {} : { default: fallback }) })
		samples[id] = fallback ?? "name"
	}

	const rename = (segment: string) =>
		segment.replaceAll(placeholder, (_, name: string) => `{${ids.get(name) ?? ""}}`)
	const template = `https://${rename(host)}${rename(path)}`
	// Every choice has to give a public address, not only the first.
	for (const field of settings) {
		for (const { value } of field.choices ?? []) {
			const filled = integrationUrl(template, settings, { ...samples, [field.id]: value })
			if (publicHttpsAddress(filled.href) === null) {
				return null
			}
		}
	}
	const sample = integrationUrl(template, settings, samples)
	if (publicHttpsAddress(sample.href) === null) {
		return null
	}
	return { template, settings, domain: domain ?? sample.hostname }
}

function usable(address: string, variables: unknown): Base | null {
	try {
		return baseFrom(address, variables)
	} catch {
		return null
	}
}

function serverAddress(value: unknown, document: URL | null): string | null {
	if (typeof value !== "string" || value === "" || value.length > maxAddress) {
		return null
	}
	if (/^[a-z][a-z\d+.-]*:/iu.test(value)) {
		return value
	}
	if (document === null || hasControlCharacter(value) || /[\s\\]|\/\/|^\{/u.test(value)) {
		return null
	}
	const resolved = URL.parse(value, document)
	if (
		resolved === null ||
		resolved.origin !== document.origin ||
		resolved.search !== "" ||
		resolved.hash !== ""
	) {
		return null
	}
	return resolved.origin + resolved.pathname.replaceAll(/%7B/giu, "{").replaceAll(/%7D/giu, "}")
}

function baseOf(document: Mapping, swagger: boolean, source: URL | null): Base | null {
	if (swagger) {
		const schemes = document.schemes
		const host = text(document.host, 253)
		const prefix = document.basePath ?? ""
		if (
			host === null ||
			typeof prefix !== "string" ||
			(prefix !== "" && !prefix.startsWith("/")) ||
			(schemes === undefined ? source === null : !isList(schemes) || !schemes.includes("https"))
		) {
			return null
		}
		return /[{}]/u.test(host + prefix) ? null : usable(`https://${host}${prefix}`, undefined)
	}
	const servers = document.servers
	if (!isList(servers)) {
		return null
	}
	for (const server of servers.slice(0, maxServers)) {
		if (!isMapping(server)) {
			continue
		}
		const address = serverAddress(server.url, source)
		const base = address === null ? null : usable(address, server.variables)
		if (base !== null) {
			return base
		}
	}
	return null
}

const isList = (value: unknown): value is ReadonlyArray<unknown> => Array.isArray(value)

type Scheme =
	| { readonly credential: CredentialDefinition; readonly send?: CredentialSend }
	| { readonly reason: string }

const tokenField = (label: string) => [{ id: "token", label, secret: true }]

const endpoint = (value: unknown): string | null => {
	const address =
		typeof value === "string" && value.length <= maxAddress
			? publicHttpsAddress(value, { query: true })
			: null
	return address === null ? null : address.href
}

function scopesOf(flow: Mapping): ReadonlyArray<string> {
	const scopes = flow.scopes
	return isMapping(scopes)
		? Object.keys(scopes)
				.slice(0, maxScopes * 4)
				.filter((scope) => text(scope, 256) !== null && !/\s/u.test(scope))
				.slice(0, maxScopes)
		: []
}

function apiKey(scheme: Mapping): Scheme {
	const name = scheme.name
	switch (scheme.in) {
		case "header":
			if (
				typeof name !== "string" ||
				!headerName.test(name) ||
				refusedHeaders.has(name.toLowerCase())
			) {
				return { reason: "an API key in a header a client cannot set safely" }
			}
			return {
				credential: { type: "secret", label: "API key", fields: tokenField("API key") },
				send: { header: name, value: "{token}" },
			}
		case "query":
			if (typeof name !== "string" || !queryName.test(name)) {
				return { reason: "an API key in a query parameter with an unusual name" }
			}
			return {
				credential: { type: "secret", label: "API key", fields: tokenField("API key") },
				send: { query: name },
			}
		case "cookie":
			return { reason: "an API key in a cookie" }
		default:
			return { reason: "an API key with no recognized location" }
	}
}

const bearer = (): Scheme => ({
	credential: { type: "secret", label: "Bearer token", fields: tokenField("Token") },
	send: { header: "Authorization", value: "Bearer {token}" },
})

const basic = (): Scheme => ({
	credential: {
		type: "secret",
		label: "User name and password",
		fields: [
			{ id: "username", label: "User name", secret: false },
			{ id: "password", label: "Password", secret: true },
		],
	},
	send: { basic: { username: "{username}", password: "{password}" } },
})

function authorizationCode(flow: Mapping): Scheme {
	const authorization = endpoint(flow.authorizationUrl)
	const token = endpoint(flow.tokenUrl)
	if (authorization === null || token === null) {
		return { reason: "OAuth endpoints that are not public HTTPS addresses" }
	}
	const stated = flow.refreshUrl
	const refresh = stated === undefined ? token : endpoint(stated)
	if (refresh === null) {
		return { reason: "an OAuth refresh address that is not a public HTTPS address" }
	}
	return {
		credential: {
			type: "oauth",
			label: "OAuth",
			authorization_url: authorization,
			token_url: token,
			scopes: scopesOf(flow),
			...(refresh === token ? {} : { refresh: { url: refresh } }),
		},
	}
}

function clientCredentials(flow: Mapping): Scheme {
	const token = endpoint(flow.tokenUrl)
	return token === null
		? { reason: "an OAuth token address that is not a public HTTPS address" }
		: {
				credential: {
					type: "client_credentials",
					label: "OAuth client credentials",
					token_url: token,
					scopes: scopesOf(flow),
				},
			}
}

const otherFlows = (names: ReadonlyArray<string>): Scheme => ({
	reason:
		names.length === 0
			? "OAuth with no recognized flow"
			: `OAuth with only the ${names.join(" and ")} flow${names.length === 1 ? "" : "s"}`,
})

function credentialOf(scheme: Mapping, swagger: boolean): Scheme {
	const type = scheme.type
	if (type === "apiKey") {
		return apiKey(scheme)
	}
	if (swagger) {
		if (type === "basic") {
			return basic()
		}
		if (type !== "oauth2") {
			return { reason: "a security scheme type this format does not describe" }
		}
		const flow = scheme.flow
		if (flow === "accessCode") {
			return authorizationCode(scheme)
		}
		if (flow === "application") {
			return clientCredentials(scheme)
		}
		return otherFlows(flow === "implicit" || flow === "password" ? [flow] : [])
	}
	switch (type) {
		case "http": {
			const name = scheme.scheme
			const kind = typeof name === "string" ? name.toLowerCase() : ""
			if (kind === "bearer") {
				return bearer()
			}
			return kind === "basic" ? basic() : { reason: "an HTTP scheme other than basic or bearer" }
		}
		case "oauth2": {
			const flows = scheme.flows
			const flow = (name: string) => (isMapping(flows) ? flows[name] : undefined)
			const code = flow("authorizationCode")
			if (isMapping(code)) {
				return authorizationCode(code)
			}
			const client = flow("clientCredentials")
			if (isMapping(client)) {
				return clientCredentials(client)
			}
			return otherFlows(["implicit", "password"].filter((name) => isMapping(flow(name))))
		}
		case "openIdConnect": {
			const metadata = endpoint(scheme.openIdConnectUrl)
			return metadata === null
				? { reason: "an OpenID Connect address that is not a public HTTPS address" }
				: {
						credential: { type: "openid_connect", label: "OpenID Connect", metadata_url: metadata },
					}
		}
		case "mutualTLS":
			return { reason: "mutual TLS" }
		default:
			return { reason: "a security scheme type this format does not describe" }
	}
}

/** Follow one local reference to another security scheme, and no further. */
function resolved(schemes: Mapping, scheme: unknown, swagger: boolean): Mapping | null {
	if (!isMapping(scheme)) {
		return null
	}
	const reference = scheme.$ref
	if (reference === undefined) {
		return scheme
	}
	const prefix = "#/components/securitySchemes/"
	if (swagger || typeof reference !== "string" || !reference.startsWith(prefix)) {
		return null
	}
	const name = reference.slice(prefix.length).replaceAll("~1", "/").replaceAll("~0", "~")
	const target = Object.hasOwn(schemes, name) ? schemes[name] : undefined
	return isMapping(target) && target.$ref === undefined ? target : null
}

function build(document: unknown, options: OpenApiImportOptions): OpenApiImport | null {
	if (!isMapping(document) || !isMapping(options)) {
		return null
	}
	const version = document.openapi
	const swagger = document.swagger === "2.0"
	if (!swagger && (typeof version !== "string" || !/^3\.\d+(?:\.|$)/u.test(version))) {
		return null
	}
	let source: URL | null = null
	if (options.url !== undefined) {
		source =
			typeof options.url === "string" && options.url.length <= maxAddress
				? publicHttpsAddress(options.url, { query: true })
				: null
		if (source === null) {
			return null
		}
	}
	const base = baseOf(document, swagger, source)
	if (base === null) {
		return null
	}
	const id = options.id ?? base.domain.replaceAll(".", "-")
	if (typeof id !== "string" || id.length > 253 || !definitionId.test(id)) {
		return null
	}
	const info = document.info
	const title = isMapping(info) ? info.title : undefined
	const name =
		[options.name, title]
			.map((value) => (typeof value === "string" ? value.trim().slice(0, 128) : ""))
			.find((value) => value !== "" && !hasControlCharacter(value)) ?? base.domain

	const components = document.components
	const container = swagger
		? document.securityDefinitions
		: isMapping(components)
			? components.securitySchemes
			: undefined
	const schemes = isMapping(container) ? container : {}
	const unsupported: Array<{ scheme: string; reason: string }> = []
	const credentials: Record<string, CredentialDefinition> = {}
	const supported = new Map<string, CredentialAcceptance>()
	const declared = new Set<string>()
	for (const scheme of Object.keys(schemes).slice(0, maxSchemes)) {
		declared.add(scheme)
		const target = resolved(schemes, schemes[scheme], swagger)
		const result: Scheme =
			target === null
				? { reason: "not a security scheme or a local reference to one" }
				: credentialOf(target, swagger)
		if ("reason" in result) {
			unsupported.push({ scheme: printable(scheme), reason: result.reason })
			continue
		}
		const stem = identifierFrom(scheme, "scheme")
		if (stem === null) {
			return null
		}
		let credential = stem
		for (let suffix = 2; Object.hasOwn(credentials, credential); suffix += 1) {
			credential = `${stem}_${suffix}`
		}
		credentials[credential] = result.credential
		supported.set(scheme, {
			credential,
			...(result.send === undefined ? {} : { send: result.send }),
		})
	}

	const security = document.security
	const accepts: Array<CredentialAcceptance> = []
	if (isList(security)) {
		for (const requirement of security.slice(0, maxRequirements)) {
			const names = isMapping(requirement) ? Object.keys(requirement) : []
			const [scheme] = names
			if (scheme === undefined) {
				continue
			}
			if (names.length > 1) {
				unsupported.push({
					scheme: printable(names.slice(0, 4).map(printable).join(" + ")),
					reason: "a requirement that combines security schemes",
				})
				continue
			}
			const accepted = supported.get(scheme)
			if (accepted === undefined) {
				if (!declared.has(scheme)) {
					unsupported.push({
						scheme: printable(scheme),
						reason: "a requirement naming an undeclared scheme",
					})
				}
			} else if (!accepts.includes(accepted)) {
				accepts.push(accepted)
			}
		}
	} else {
		accepts.push(...supported.values())
	}

	const definition: ServiceDefinition = {
		format: 1,
		id,
		name,
		reference: {
			domain: base.domain,
			categories: [],
			credentials,
			...(base.settings.length === 0 ? {} : { settings: base.settings }),
			sources: {},
			surfaces: {
				api: {
					type: "openapi",
					base_url: base.template,
					accepts,
					...(source === null ? {} : { description: source.href }),
				},
			},
		},
	}
	validateDefinition(definition)
	return { definition, unsupported }
}

/**
 * Read a vendor's OpenAPI or Swagger 2 document, already parsed, as a private service definition:
 * the base address, its settings, and the sign-in each security scheme describes. Operations are
 * not read. Returns null for a document it cannot describe safely, and never throws.
 */
export function fromOpenApi(
	document: unknown,
	options: OpenApiImportOptions = {},
): OpenApiImport | null {
	try {
		return build(document, options)
	} catch {
		return null
	}
}
