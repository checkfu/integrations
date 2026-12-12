import { deadGrantErrors } from "./dead-grants.js"
import { isList, isObject } from "./json.js"

/**
 * What a response means for the host's next step.
 *
 * - `credential_expired`: refresh, then retry once.
 * - `credential_dead`: ask the person to sign in again.
 * - `client_misconfigured`: the registered client is wrong; a new sign-in will not help.
 * - `scope_missing`: sign in again with the named scopes.
 * - `session_unknown`: start a new MCP session, then retry once.
 * - `denied`: the credential is valid and may not do this.
 * - `rejected`: the request itself was refused; retrying the same request will not help.
 * - `quota_exhausted`: the account is out of credit or at a spend limit; a retry will not help.
 * - `context_overflow`: the input is longer than the model's context window; shorten it.
 * - `too_large`: the request body is over the size limit.
 * - `malformed`: the response does not follow the protocol.
 */
export type Outcome =
	| { readonly class: "ok" }
	| { readonly class: "credential_expired" }
	| { readonly class: "credential_dead"; readonly code: string | null }
	| { readonly class: "client_misconfigured"; readonly code: string }
	| { readonly class: "scope_missing"; readonly scopes: ReadonlyArray<string> }
	| { readonly class: "session_unknown" }
	| { readonly class: "denied" }
	| { readonly class: "rate_limited"; readonly retryAfterMs: number | null }
	| { readonly class: "not_found" }
	| { readonly class: "gone" }
	| { readonly class: "unavailable"; readonly retryAfterMs: number | null }
	| { readonly class: "rejected" }
	| { readonly class: "quota_exhausted" }
	| { readonly class: "context_overflow" }
	| { readonly class: "too_large" }
	| { readonly class: "malformed" }

/**
 * - `token`: an OAuth token endpoint answering a refresh or code exchange.
 * - `api`: a resource that takes a bearer credential.
 * - `mcp`: a Streamable HTTP MCP endpoint.
 * - `inference`: a model provider answering in the format named by `format`.
 */
export type OutcomeSurface = "token" | "api" | "mcp" | "inference"

export type InferenceFormat = "anthropic-messages" | "openai-responses" | "openai-completions"

export interface OutcomeOptions {
	/** The current time, for a Retry-After header that carries a date. */
	readonly nowMs?: number
	/** The MCP request carried a session id. */
	readonly session?: boolean
	/** The wire format of an `inference` response. Required for that surface. */
	readonly format?: InferenceFormat
}

const tokenBodyBytes = 64 * 1024
const maxRetryAfterMs = 24 * 60 * 60 * 1000
const deadGrantCodes: ReadonlySet<string> = new Set(deadGrantErrors.map(({ code }) => code))
// https://www.rfc-editor.org/rfc/rfc6749#section-5.2
const clientErrors: ReadonlySet<string> = new Set(["invalid_client", "unauthorized_client"])
const unavailableErrors: ReadonlySet<string> = new Set(["temporarily_unavailable", "server_error"])

/**
 * Read a copy of the body as a JSON object and leave the response readable. Cancelling one copy of a
 * body settles only when the other copy is cancelled too, so an oversized copy is dropped
 * without waiting.
 */
async function peekFields(response: Response): Promise<Readonly<Record<string, unknown>> | null> {
	const reader = response.clone().body?.getReader()
	if (reader === undefined) {
		return null
	}
	const decode = new TextDecoder("utf-8", { fatal: true })
	let size = 0
	let text = ""
	try {
		for (;;) {
			const part = await reader.read()
			if (part.done) {
				const body: unknown = JSON.parse(text + decode.decode())
				return isObject(body) && !isList(body) ? body : null
			}
			size += part.value.byteLength
			if (size > tokenBodyBytes) {
				void reader.cancel().catch(() => undefined)
				return null
			}
			text += decode.decode(part.value, { stream: true })
		}
	} catch {
		return null
	}
}

function retryAfter(response: Response, nowMs: number | undefined): number | null {
	const value = response.headers.get("retry-after")?.trim()
	if (value === undefined || value === "") {
		return null
	}
	let wait: number
	if (/^\d{1,9}$/u.test(value)) {
		wait = Number(value) * 1000
	} else {
		const at = Date.parse(value)
		if (Number.isNaN(at) || nowMs === undefined) {
			return null
		}
		wait = at - nowMs
	}
	return Math.min(Math.max(wait, 0), maxRetryAfterMs)
}

/** Read the auth-params of a Bearer challenge. https://www.rfc-editor.org/rfc/rfc6750#section-3 */
function bearerChallenge(response: Response): ReadonlyMap<string, string> | null {
	const header = response.headers.get("www-authenticate")
	const start = header === null ? null : /(?:^|,)\s*bearer(?:\s+|$)/iu.exec(header)
	if (header === null || start === null) {
		return null
	}
	const params = new Map<string, string>()
	const pattern = /\s*([A-Za-z0-9_-]+)\s*=\s*(?:"((?:[^"\\]|\\.)*)"|([^\s,"]+))\s*(?:,|$)/uy
	pattern.lastIndex = start.index + start[0].length
	for (let match = pattern.exec(header); match !== null; match = pattern.exec(header)) {
		const name = match[1]?.toLowerCase()
		if (name !== undefined && !params.has(name)) {
			params.set(name, match[2]?.replaceAll(/\\(.)/gu, "$1") ?? match[3] ?? "")
		}
	}
	return params
}

const scopesOf = (value: string | undefined) =>
	value === undefined ? [] : value.split(/[\s,]+/u).filter((scope) => scope !== "")

function common(response: Response, nowMs: number | undefined): Outcome | null {
	const { status } = response
	if (status === 429) {
		return { class: "rate_limited", retryAfterMs: retryAfter(response, nowMs) }
	}
	if (status === 408 || status >= 500) {
		return { class: "unavailable", retryAfterMs: retryAfter(response, nowMs) }
	}
	if (status < 200 || (status >= 300 && status < 400)) {
		return { class: "malformed" }
	}
	return null
}

async function tokenOutcome(response: Response, nowMs: number | undefined): Promise<Outcome> {
	// Some token endpoints report a refused grant with status 200, so the body decides first.
	const fields = await peekFields(response)
	const error = typeof fields?.error === "string" ? fields.error : null
	if (error !== null) {
		if (deadGrantCodes.has(error)) {
			return { class: "credential_dead", code: error }
		}
		if (clientErrors.has(error)) {
			return { class: "client_misconfigured", code: error }
		}
		if (error === "invalid_scope") {
			return { class: "scope_missing", scopes: [] }
		}
		if (unavailableErrors.has(error)) {
			return { class: "unavailable", retryAfterMs: retryAfter(response, nowMs) }
		}
		if (error === "slow_down") {
			return { class: "rate_limited", retryAfterMs: retryAfter(response, nowMs) }
		}
	}
	const shared = common(response, nowMs)
	if (shared !== null) {
		return shared
	}
	if (response.ok) {
		return error === null && fields !== null ? { class: "ok" } : { class: "malformed" }
	}
	return { class: "rejected" }
}

function resourceOutcome(
	surface: "api" | "mcp",
	response: Response,
	{ nowMs, session }: OutcomeOptions,
): Outcome {
	const { status } = response
	if (status === 401 || status === 403) {
		const challenge = bearerChallenge(response)
		const error = challenge?.get("error")
		if (error === "insufficient_scope") {
			return { class: "scope_missing", scopes: scopesOf(challenge?.get("scope")) }
		}
		return status === 401 ? { class: "credential_expired" } : { class: "denied" }
	}
	if (status === 404) {
		// https://modelcontextprotocol.io/specification/2025-06-18/basic/transports#session-management
		return surface === "mcp" && session === true
			? { class: "session_unknown" }
			: { class: "not_found" }
	}
	if (status === 410) {
		return { class: "gone" }
	}
	return common(response, nowMs) ?? (response.ok ? { class: "ok" } : { class: "rejected" })
}

type InferenceClass =
	| "credential_dead"
	| "denied"
	| "not_found"
	| "rate_limited"
	| "quota_exhausted"
	| "context_overflow"
	| "too_large"
	| "unavailable"

const inferenceStatuses: ReadonlyMap<number, InferenceClass> = new Map([
	[401, "credential_dead"],
	[403, "denied"],
	[404, "not_found"],
	[413, "too_large"],
])

const messagesTypes: ReadonlyMap<string, InferenceClass> = new Map([
	["authentication_error", "credential_dead"],
	["billing_error", "quota_exhausted"],
	["permission_error", "denied"],
	["not_found_error", "not_found"],
	["request_too_large", "too_large"],
	["rate_limit_error", "rate_limited"],
	["api_error", "unavailable"],
	["timeout_error", "unavailable"],
	["overloaded_error", "unavailable"],
])
const messagesCodes: ReadonlyMap<string, InferenceClass> = new Map([
	["enforced_spend_limit_reached", "quota_exhausted"],
	["contract_spend_limit_reached", "quota_exhausted"],
	["linked_organization_spend_limit_reached", "quota_exhausted"],
	["ramp_limit_exceeded", "rate_limited"],
])

const openaiTypes: ReadonlyMap<string, InferenceClass> = new Map([
	["insufficient_quota", "quota_exhausted"],
	["rate_limit_error", "rate_limited"],
	["service_unavailable_error", "unavailable"],
])
const openaiCodes: ReadonlyMap<string, InferenceClass> = new Map([
	["insufficient_quota", "quota_exhausted"],
	["credit_balance_exhausted", "quota_exhausted"],
	["organization_spend_limit_exceeded", "quota_exhausted"],
	["project_spend_limit_exceeded", "quota_exhausted"],
	["api_key_spend_limit_exceeded", "quota_exhausted"],
	["organization_usage_limit_exceeded", "quota_exhausted"],
	["context_length_exceeded", "context_overflow"],
	["model_not_found", "not_found"],
	["rate_limit_exceeded", "rate_limited"],
	["slow_down", "rate_limited"],
	["server_is_overloaded", "unavailable"],
])

const text = (value: unknown) => (typeof value === "string" ? value : null)

async function inferenceOutcome(
	format: InferenceFormat,
	response: Response,
	nowMs: number | undefined,
): Promise<Outcome> {
	// A success may be a stream, so its body is never read.
	if (response.ok) {
		return { class: "ok" }
	}
	const fields = await peekFields(response)
	const error = isObject(fields?.error) ? fields.error : null
	const type = text(error?.type)
	const messages = format === "anthropic-messages"
	const code = messages
		? text(isObject(error?.details) ? error.details.error_code : null)
		: text(error?.code)
	const named = messages
		? (messagesCodes.get(code ?? "") ?? messagesTypes.get(type ?? ""))
		: (openaiCodes.get(code ?? "") ?? openaiTypes.get(type ?? ""))
	const found =
		named ??
		(messages &&
		type === "invalid_request_error" &&
		text(error?.message)?.includes("prompt is too long") === true
			? "context_overflow"
			: undefined) ??
		(messages && response.status === 402 ? "quota_exhausted" : undefined) ??
		inferenceStatuses.get(response.status)
	if (found === "credential_dead") {
		return { class: found, code: messages ? type : code }
	}
	if (found === "rate_limited" || found === "unavailable") {
		return { class: found, retryAfterMs: retryAfter(response, nowMs) }
	}
	if (found !== undefined) {
		return { class: found }
	}
	return common(response, nowMs) ?? { class: "rejected" }
}

/**
 * Classify a response by its protocol. The response body stays readable.
 * A host reacts to the class and never reads a vendor's error text.
 */
export async function readOutcome(
	surface: OutcomeSurface,
	response: Response,
	options: OutcomeOptions = {},
): Promise<Outcome> {
	if (surface === "inference") {
		if (options.format === undefined) {
			throw new TypeError("readOutcome: the inference surface needs options.format")
		}
		return inferenceOutcome(options.format, response, options.nowMs)
	}
	return surface === "token"
		? tokenOutcome(response, options.nowMs)
		: resourceOutcome(surface, response, options)
}
