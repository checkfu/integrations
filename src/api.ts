import { isJsonArray, isObject } from "./json.js"
import { apiOAuthOptions } from "./api-oauth.js"
import type { ApiOAuthOption, ApiOAuthPending, OAuthCredential } from "./api-oauth.js"
import { operationEffect } from "./effects.js"
import type { Effect } from "./effects.js"
import { isOwnKey } from "./own-key.js"
import { actionInputs, apiActionDocument, fields, pathWith, safePath } from "./api-document.js"
import { apiCredentialOptions, singleSecretLabel } from "./api-credential-options.js"
import { readJson } from "./json-response.js"
import { api as apiCatalog } from "./generated/api.js"
import type {
	ApiAction,
	ApiSurface,
	CredentialSend,
	JsonObject,
	JsonValue,
	ServiceDefinition,
	SettingField,
} from "./definition.js"
import {
	checkedSetting,
	headersForCredential,
	headersForSettings,
	integrationUrl,
	queryForCredential,
} from "./templates.js"
import type { Values } from "./templates.js"
import { formValue, requestBody } from "./request-body.js"

export { operationEffect } from "./effects.js"
export type { Effect } from "./effects.js"
export type { ApiOAuthOption, ApiOAuthPending, OAuthClientAuth } from "./api-oauth.js"
export { fromOpenApi } from "./openapi-service.js"
export type { OpenApiImport, OpenApiImportOptions } from "./openapi-service.js"

export interface ApiDefinition {
	readonly api: ApiSurface
	readonly settings?: ReadonlyArray<SettingField>
	readonly credentialLabels?: Readonly<Record<string, string>>
	readonly oauthCredentials?: Readonly<Record<string, OAuthCredential>>
}

export type ApiInput = string | ServiceDefinition
type QueryScalar = string | number | boolean

export interface ApiRequestOptions {
	readonly method: string
	readonly path: string
	/** Accept a percent-encoded `/`, `\\` or `%` inside a segment. Set it only for segments encoded whole. */
	readonly encodedSegments?: boolean
	readonly query?: Readonly<Record<string, QueryScalar | ReadonlyArray<QueryScalar>>>
	readonly body?: JsonValue
	/** Send the body as JSON even when the API's other requests are forms. */
	readonly json?: boolean
}

const safeMethods = new Set(["GET", "HEAD", "OPTIONS", "POST", "PUT", "PATCH", "DELETE"])

function lookupApi(source: ApiInput): ApiDefinition | undefined {
	if (typeof source === "string") {
		return isOwnKey(apiCatalog, source) ? apiCatalog[source] : undefined
	}
	const { api } = source.reference.surfaces
	if (api === undefined) {
		return undefined
	}
	const { settings } = source.reference
	return { api, ...(settings === undefined ? {} : { settings }) }
}

function apiOf(source: ApiInput): ApiDefinition {
	const definition = lookupApi(source)
	if (definition === undefined) {
		throw new Error("This service does not describe an API.")
	}
	return definition
}

function templateValue(values: Values, name: string): string {
	const value = Object.hasOwn(values, name) ? values[name] : undefined
	if (value === undefined || value === "") {
		throw new Error(`Missing API path or query input: ${name}`)
	}
	return value
}

const comparableRoute = (path: string): string =>
	decodeURIComponent(path).replace(/\/$/u, "") || "/"

export function apiRequest(
	source: ApiInput,
	options: ApiRequestOptions,
	settings: Values = {},
): Request {
	return buildApiRequest(
		apiOf(source),
		options,
		settings,
		options.json === true ? "application/json" : undefined,
	)
}

function buildApiRequest(
	definition: ApiDefinition,
	options: ApiRequestOptions,
	settings: Values,
	mediaType?: ApiAction["request_media_type"],
): Request {
	const { api } = definition
	const method = options.method.toUpperCase()
	if (api.base_url === undefined) {
		throw new Error("This API does not describe a base address.")
	}
	if (!safeMethods.has(method)) {
		throw new Error("Unsupported API method.")
	}
	if (!safePath(options.path, options.encodedSegments === true)) {
		throw new Error("Expected a relative API path with safe segments.")
	}
	if (
		api.refused?.some(
			(rule) =>
				rule.method === method &&
				typeof rule.path === "string" &&
				safePath(rule.path) &&
				comparableRoute(rule.path) === comparableRoute(options.path),
		)
	) {
		throw new Error("The API definition refuses this operation.")
	}
	const base = integrationUrl(api.base_url, definition.settings, settings)
	const url = new URL(base.href.replace(/\/$/u, "") + options.path)
	for (const [name, input] of Object.entries(options.query ?? {})) {
		for (const value of Array.isArray(input) ? input : [input]) {
			url.searchParams.append(name, String(value))
		}
	}
	const headers = headersForSettings(api.headers, definition.settings, settings)
	if (options.body !== undefined && mediaType !== undefined) {
		headers.set("content-type", mediaType)
	}
	return new Request(url, {
		method,
		headers,
		redirect: "manual",
		...(options.body === undefined
			? {}
			: {
					body: requestBody(options.body, mediaType === undefined && api.body === "form", headers),
				}),
	})
}

export function credentialSend(source: ApiInput, credential: string): CredentialSend | undefined {
	const accepted = apiOf(source).api.accepts?.find((value) => value.credential === credential)
	if (accepted === undefined) {
		throw new Error("This API does not accept the requested credential.")
	}
	return accepted.send
}

export function credentialHeaders(source: ApiInput, credential: string, values: Values): Headers {
	return headersForCredential(credentialSend(source, credential), values)
}

/**
 * The query parameter that carries this credential, or null when it travels in a header or a
 * path. The host appends it to the request address just before sending.
 */
export function credentialQuery(
	source: ApiInput,
	credential: string,
	values: Values,
): readonly [name: string, value: string] | null {
	return queryForCredential(credentialSend(source, credential), values)
}

export function apiSetup(source: ApiInput) {
	const definition = lookupApi(source)
	if (definition?.api.base_url === undefined) {
		return null
	}
	const { api, credentialLabels, settings = [] } = definition
	return {
		settings,
		documentUrl: api.type === "openapi" ? (api.description ?? null) : null,
		...(api.document_operations === undefined
			? {}
			: { documentOperations: api.document_operations }),
		...(api.document_path_item === undefined ? {} : { documentPathItem: api.document_path_item }),
		...(api.document_omit_query_parameters === undefined
			? {}
			: { documentOmitQueryParameters: api.document_omit_query_parameters }),
		...(api.document_response_schemas === false ? { documentResponseSchemas: false as const } : {}),
		credentials: apiCredentialOptions(api, (id) =>
			typeof source === "string"
				? credentialLabels?.[id]
				: singleSecretLabel(
						Object.hasOwn(source.reference.credentials, id)
							? source.reference.credentials[id]
							: undefined,
					),
		),
	}
}

/**
 * The OAuth sign-in facts of each OAuth credential the API accepts, for the host's own OAuth
 * client. Addresses are resolved with the given settings under the rule that confines a base
 * address. An option whose settings are missing or refused is returned with `ready: false` and
 * the names of the settings it needs. The library builds no authorization or token request.
 */
export function apiOAuth(
	source: ApiInput,
	settings: Values = {},
): ReadonlyArray<ApiOAuthOption | ApiOAuthPending> {
	const definition = lookupApi(source)
	if (definition === undefined) {
		return []
	}
	return apiOAuthOptions(
		definition.api.accepts ?? [],
		(id) => {
			if (typeof source === "string") {
				const listed = definition.oauthCredentials
				return listed !== undefined && Object.hasOwn(listed, id) ? listed[id] : undefined
			}
			const credential = Object.hasOwn(source.reference.credentials, id)
				? source.reference.credentials[id]
				: undefined
			return credential?.type === "oauth" ? credential : undefined
		},
		definition.settings ?? [],
		settings,
	)
}

function checkParts(
	template: string,
	values: Values,
	settings: ReadonlyArray<SettingField> = [],
): ApiRequestOptions {
	const read = (name: string) => {
		const setting = settings.find((field) => field.id === name)
		if (setting === undefined) {
			return templateValue(values, name)
		}
		return checkedSetting(setting, Object.hasOwn(values, name) ? values[name] : setting.default)
	}
	const [method, relative] = template.split(" ")
	if (method === undefined || relative === undefined) {
		throw new Error("Invalid API check definition.")
	}
	const [path = "", query] = relative.split("?", 2)
	const params = new URLSearchParams(query)
	const parsed = Object.fromEntries(
		[...new Set(params.keys())].map((name) => [
			name,
			params.getAll(name).map((value) => value.replace(fields, (_, field: string) => read(field))),
		]),
	)
	return { method, path: pathWith(path, read), query: parsed }
}

export function bodyCredentialCheckField(source: ApiInput, credential: string): string | null {
	const attachment = apiOf(source).api.check?.body_credential
	return attachment?.credential === credential ? attachment.field : null
}

const checkBodyField = /^(?!(?:__proto__|constructor|prototype)$)[A-Za-z_][A-Za-z0-9_-]{0,127}$/u

export function checkRequest(
	source: ApiInput,
	credential: string,
	settings: Values = {},
	bodyToken?: string,
): Request {
	const send = credentialSend(source, credential)
	const definition = apiOf(source)
	const check = definition.api.check
	if (check === undefined) {
		throw new Error("This API does not describe a credential check.")
	}
	const field = bodyCredentialCheckField(source, credential)
	const parts = checkParts(check.request, settings, definition.settings)
	const placed =
		field === null && bodyToken !== undefined
			? queryForCredential(send, { token: bodyToken })
			: null
	if (placed !== null && Object.hasOwn(parts.query ?? {}, placed[0])) {
		throw new Error("A credential query parameter cannot replace a parameter of the check.")
	}
	const request =
		placed === null ? parts : { ...parts, query: { ...parts.query, [placed[0]]: placed[1] } }
	const body =
		check.body_settings === undefined
			? check.body
			: {
					...check.body,
					...Object.fromEntries(
						Object.entries(check.body_settings).map(([name, id]) => {
							const setting = definition.settings?.find((candidate) => candidate.id === id)
							if (
								setting === undefined ||
								setting.secret === true ||
								!checkBodyField.test(name) ||
								name === field ||
								Object.hasOwn(check.body ?? {}, name)
							) {
								throw new Error(`Invalid API credential check body setting: ${name}`)
							}
							return [
								name,
								checkedSetting(
									setting,
									Object.hasOwn(settings, id) ? settings[id] : setting.default,
								),
							]
						}),
					),
				}
	if (field !== null) {
		if (
			request.method !== "POST" ||
			send !== undefined ||
			!checkBodyField.test(field) ||
			Object.hasOwn(body ?? {}, field) ||
			typeof bodyToken !== "string" ||
			bodyToken.length === 0
		) {
			throw new Error(
				"A body credential check requires a POST with a valid token and an unused JSON field.",
			)
		}
		return buildApiRequest(
			definition,
			{ ...request, body: { ...body, [field]: bodyToken } },
			settings,
			"application/json",
		)
	}
	if (bodyToken !== undefined && placed === null) {
		throw new Error("This check does not accept a body credential.")
	}
	if (body === undefined) {
		return buildApiRequest(definition, request, settings)
	}
	if (request.method !== "POST") {
		throw new Error("A credential check body requires POST.")
	}
	return buildApiRequest(definition, { ...request, body }, settings, "application/json")
}

function at(value: unknown, path: string) {
	let cursor = value
	for (const name of path.split(".")) {
		if (!isObject(cursor) || !Object.hasOwn(cursor, name)) {
			return undefined
		}
		cursor = cursor[name]
	}
	return cursor
}

function matches(value: unknown, expected: JsonValue): boolean {
	if (isJsonArray(expected)) {
		return expected.some((option) => matches(value, option))
	}
	if (expected !== null && typeof expected === "object") {
		return Object.entries(expected).every(([path, nested]) => matches(at(value, path), nested))
	}
	return value === expected
}

function accountFrom(payload: unknown, template: string | undefined): string | null {
	if (template === undefined) {
		return null
	}
	let missing = false
	const account = template.replaceAll(/\{([^{}]+)\}/gu, (_, path: string) => {
		const value = at(payload, path)
		if (
			(typeof value === "string" && value !== "") ||
			(typeof value === "number" && Number.isFinite(value))
		) {
			return String(value)
		}
		missing = true
		return ""
	})
	return missing || account === "" ? null : account
}

const authDenials: ReadonlyArray<number> = Object.freeze([401, 403])
const authDenialsWithNotFound: ReadonlyArray<number> = Object.freeze([...authDenials, 404])

function anonymousDenialStatuses(
	rule: NonNullable<ApiSurface["check"]>["require_anonymous_denial"],
): ReadonlyArray<number> | null {
	if (rule === "include_not_found") {
		return authDenialsWithNotFound
	}
	return rule === true ? authDenials : null
}

export function anonymousCheckDenialStatuses(source: ApiInput): ReadonlyArray<number> | null {
	return anonymousDenialStatuses(apiOf(source).api.check?.require_anonymous_denial)
}

export async function readCheck(
	source: ApiInput,
	response: Response,
	anonymousStatus?: number,
): Promise<{ readonly ok: boolean; readonly account: string | null }> {
	const { api } = apiOf(source)
	const check = api.check
	if (check === undefined) {
		throw new Error("This API does not describe a credential check.")
	}
	const denials = anonymousDenialStatuses(check.require_anonymous_denial)
	if (
		!response.ok ||
		response.redirected ||
		(denials !== null && (anonymousStatus === undefined || !denials.includes(anonymousStatus)))
	) {
		await response.body?.cancel().catch(() => undefined)
		return { ok: false, account: null }
	}
	const json = await readJson(response, 128 * 1024)
	if (
		json === null ||
		typeof json !== "object" ||
		(check.response_type !== undefined &&
			(Array.isArray(json) ? "array" : "object") !== check.response_type) ||
		(check.expect !== undefined && !matches(json, check.expect)) ||
		check.response_fields?.some((field) => {
			const value = at(json, field)
			return (
				value === null || value === undefined || (typeof value === "string" && value.trim() === "")
			)
		}) ||
		api.refused?.some((rule) => rule.status === response.status && matches(json, rule.where ?? {}))
	) {
		return { ok: false, account: null }
	}
	const account = accountFrom(json, check.account ?? check.name)
	return check.account !== undefined && account === null
		? { ok: false, account: null }
		: { ok: true, account }
}

export interface ApiActionTool {
	readonly name: string
	readonly description: string
	readonly inputSchema: JsonValue
	/** What the action's request does, from its HTTP method. */
	readonly effect: Effect
}

export function actions(source: ApiInput): ReadonlyArray<ApiActionTool> {
	const definition = apiOf(source)
	return (definition.api.actions ?? []).map((action) => {
		const { name, summary } = action
		const fields = Object.entries(actionInputs(action, definition.settings))
		return {
			name,
			description: summary,
			effect: operationEffect(action.request.split(" ")[0] ?? ""),
			inputSchema: {
				type: "object",
				properties: Object.fromEntries(
					fields.map(([key, { type, description, enum: choices }]) => [
						key,
						{
							type,
							...(description === undefined ? {} : { description }),
							...(choices === undefined ? {} : { enum: choices }),
						},
					]),
				),
				required: fields.filter(([, field]) => field.required).map(([key]) => key),
				additionalProperties: false,
			},
		}
	})
}

function actionField(value: JsonValue, type: string): boolean {
	switch (type) {
		case "integer":
			return typeof value === "number" && Number.isSafeInteger(value)
		case "number":
			return typeof value === "number" && Number.isFinite(value)
		case "object":
			return value !== null && typeof value === "object" && !Array.isArray(value)
		case "array":
			return Array.isArray(value)
		default:
			return typeof value === type
	}
}

export function actionRequest(
	source: ApiInput,
	name: string,
	input: Readonly<Record<string, JsonValue>>,
	settings: Values = {},
): Request {
	const definition = apiOf(source)
	const action = definition.api.actions?.find((action) => action.name === name)
	if (action === undefined) {
		throw new Error("Unknown API action.")
	}
	const [method, template] = action.request.split(" ")
	if (method === undefined || template === undefined) {
		throw new Error("Invalid API action definition.")
	}
	const inputs = actionInputs(action, definition.settings)
	if (Object.keys(input).some((key) => !Object.hasOwn(inputs, key))) {
		throw new Error("Unexpected API action input.")
	}
	const pathArgs = { ...settings }
	const query = new URLSearchParams()
	const body: JsonFields = { __proto__: null }
	const unfilled = new Set(Array.from(template.matchAll(fields), ([, field]) => field))
	for (const [key, field] of Object.entries(inputs)) {
		const value = Object.hasOwn(input, key) ? input[key] : undefined
		if (value === undefined) {
			if (field.required) {
				throw new Error(`Missing API action input: ${key}`)
			}
			continue
		}
		if (
			!actionField(value, field.type) ||
			(field.enum !== undefined && !field.enum.some((choice) => choice === value))
		) {
			throw new Error(`Invalid API action input: ${key}`)
		}
		if (unfilled.has(key)) {
			if (typeof value !== "string" && typeof value !== "number") {
				throw new Error(`Invalid API path input: ${key}`)
			}
			pathArgs[key] = String(value)
		} else if (field.in === "query" || method === "GET" || method === "HEAD") {
			formValue(query, key, value)
		} else {
			body[key] = value
		}
	}
	const prepared = checkParts(action.request, pathArgs, definition.settings)
	const combined = { ...prepared.query }
	for (const key of new Set(query.keys())) {
		combined[key] = query.getAll(key)
	}
	return buildApiRequest(
		definition,
		{
			method,
			path: prepared.path,
			query: combined,
			...(Object.keys(body).length === 0 ? {} : { body }),
		},
		settings,
		action.request_media_type,
	)
}

/** Project compatible reads by default, or one explicitly selected action. */
export function actionDocument(
	source: ApiInput,
	settings: Values = {},
	selection?: { readonly action: string },
): JsonObject | null {
	const definition = lookupApi(source)
	return definition === undefined
		? null
		: apiActionDocument(
				typeof source === "string" ? source : source.name,
				definition.api,
				definition.settings,
				settings,
				selection?.action,
			)
}

interface JsonFields {
	[key: string]: JsonValue
}

function publicDocument(document: string): string {
	const address = URL.parse(document)
	if (address?.protocol !== "https:" || address.username !== "" || address.password !== "") {
		throw new Error("Expected a public HTTPS OpenAPI document address.")
	}
	return address.href
}

export function openApi(source: ApiInput, settings: Values = {}) {
	const definition = apiOf(source)
	const { api } = definition
	if (api.type !== "openapi" || api.description === undefined) {
		return null
	}
	const documentUrl = publicDocument(api.description)
	const moreDocuments = (api.more_descriptions ?? []).map(publicDocument)
	const base = api.document_base_url ?? api.base_url
	return {
		documentUrl,
		moreDocuments,
		baseUrl: base === undefined ? null : integrationUrl(base, definition.settings, settings).href,
		encoding: api.body === "form" ? ("form" as const) : ("json" as const),
		reads: api.reads ?? [],
		refused: api.refused ?? [],
	}
}
