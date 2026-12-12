import { hasControlCharacter } from "./control-characters.js"
import type { ApiAction, ApiSurface, JsonObject, SettingField } from "./definition.js"
import { checkedSetting, integrationUrl } from "./templates.js"
import type { Values } from "./templates.js"

export const fields = /\{([A-Za-z][A-Za-z0-9_-]*)\}/gu

export function pathWith(path: string, read: (name: string) => string | undefined): string {
	return path.replaceAll(fields, (matched, name: string, offset: number) => {
		const raw = read(name)
		if (raw === undefined) {
			return matched
		}
		const quoted = path[offset - 1] === "'" && path[offset + matched.length] === "'"
		const value = quoted ? raw.replaceAll("'", "''") : raw
		return encodeURIComponent(value).replaceAll(
			/[!'()*]/gu,
			(character) => "%" + character.charCodeAt(0).toString(16).toUpperCase(),
		)
	})
}

export function safePath(path: string, encodedSegments = false): boolean {
	if (!path.startsWith("/") || /[\\?#{}\s]/u.test(path) || path.includes("//")) {
		return false
	}
	try {
		return path.split("/").every((segment) => {
			const value = decodeURIComponent(segment)
			return (
				value !== "." &&
				value !== ".." &&
				(encodedSegments || !/[\\/%]/u.test(value)) &&
				!hasControlCharacter(value)
			)
		})
	} catch {
		return false
	}
}

export function actionInputs(action: ApiAction, settings: ReadonlyArray<SettingField> | undefined) {
	const declared = { ...action.input }
	for (const [, field] of action.request.matchAll(fields)) {
		if (field === undefined || settings?.some((setting) => setting.id === field)) {
			continue
		}
		declared[field] = {
			...declared[field],
			type: declared[field]?.type ?? "string",
			required: true,
		}
	}
	return declared
}

function jsonMediaType(
	value: string | undefined,
): value is NonNullable<ApiAction["response_media_type"]> {
	return (
		value === "application/json" || /^application\/[a-z0-9][a-z0-9._-]*\+json$/u.test(value ?? "")
	)
}

const headerNamePattern = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]{1,256}$/u
const forbiddenFixedHeaders = new Set([
	"authorization",
	"cookie",
	"proxy-authorization",
	"host",
	"content-length",
	"transfer-encoding",
	"accept-encoding",
	"connection",
	"upgrade",
	"te",
	"trailer",
	"keep-alive",
	"proxy-connection",
	"user-agent",
])

function credentialHeaderNames(api: ApiSurface): ReadonlySet<string> {
	const names = new Set<string>()
	for (const accepted of api.accepts ?? []) {
		const send = accepted.send
		if (send === undefined || "path" in send || "query" in send) {
			continue
		}
		if ("basic" in send) {
			names.add("authorization")
		} else {
			names.add(send.header.toLowerCase())
			for (const name of Object.keys(send.headers ?? {})) {
				names.add(name.toLowerCase())
			}
		}
	}
	return names
}

function fixedHeaderParameters(
	headers: ReadonlyArray<readonly [string, string]>,
	responseMediaType: string | undefined,
	requestMediaType: string | undefined,
	hasRequestBody: boolean,
	credentialHeaders: ReadonlySet<string>,
): Array<JsonObject> | null {
	const seen = new Set<string>()
	const parameters: Array<JsonObject> = []
	for (const [name, value] of headers) {
		const key = name.toLowerCase()
		if (seen.has(key)) {
			return null
		}
		seen.add(key)
		if (key === "accept") {
			if (responseMediaType === undefined || value.trim().toLowerCase() !== responseMediaType) {
				return null
			}
			continue
		}
		if (key === "content-type") {
			if (
				!hasRequestBody ||
				requestMediaType === undefined ||
				value.trim().toLowerCase() !== requestMediaType
			) {
				return null
			}
			continue
		}
		if (
			!headerNamePattern.test(name) ||
			forbiddenFixedHeaders.has(key) ||
			credentialHeaders.has(key) ||
			/[{}]/u.test(value) ||
			hasControlCharacter(value) ||
			value.trim() === ""
		) {
			return null
		}
		parameters.push({
			name,
			in: "header",
			required: true,
			schema: { type: "string", const: value },
		})
	}
	return parameters
}

function fixedQueryParameters(
	query: string,
	input: ReadonlyArray<string>,
	pathInputs: ReadonlySet<string>,
): Array<JsonObject> | null {
	if (/[?#]/u.test(query)) {
		return null
	}
	const used = new Set<string>()
	const parameters: Array<JsonObject> = []
	for (const pair of query.split("&")) {
		const equals = pair.indexOf("=")
		const entry = new URLSearchParams(pair).entries().next().value
		if (equals < 1 || entry === undefined) {
			return null
		}
		const [name, value] = entry
		const key = name.toLowerCase()
		if (!/^[A-Za-z0-9_.$~[\]-]{1,256}$/u.test(name) || used.has(key)) {
			return null
		}
		used.add(key)

		const collisions = input.filter((field) => field.toLowerCase() === key)
		if (
			pair.slice(equals + 1) === `{${name}}` &&
			collisions.length === 1 &&
			collisions[0] === name &&
			!pathInputs.has(name)
		) {
			continue
		}
		if (collisions.length > 0 || /[{}]/u.test(value) || hasControlCharacter(value)) {
			return null
		}
		parameters.push({ name, in: "query", required: true, schema: { type: "string", const: value } })
	}
	return parameters
}

export function apiActionDocument(
	name: string,
	api: ApiSurface,
	settings: ReadonlyArray<SettingField> | undefined,
	values: Values,
	selected?: string,
): JsonObject | null {
	const headers = Object.entries(api.headers ?? {})
	if (api.base_url === undefined) {
		return null
	}
	if (
		selected === undefined &&
		(headers.some(
			([name, value]) =>
				name.toLowerCase() !== "accept" || value.trim().toLowerCase() !== "application/json",
		) ||
			api.refused?.some((rule) => rule.method === "GET" && typeof rule.path === "string"))
	) {
		return null
	}
	const actions = (api.actions ?? []).filter(
		(action) => selected === undefined || action.name === selected,
	)
	if (selected !== undefined && actions.length !== 1) {
		return null
	}
	const credentialHeaders = selected === undefined ? new Set<string>() : credentialHeaderNames(api)
	const paths: Record<string, JsonObject> = {}
	for (const action of actions) {
		const responseType = action.response_media_type
		const mediaType = (
			selected === undefined ? responseType === "application/json" : jsonMediaType(responseType)
		)
			? responseType
			: undefined
		const requestMedia = jsonMediaType(action.request_media_type)
			? action.request_media_type
			: undefined
		const [method, target, extra] = action.request.split(" ")
		const queryIndex = target?.indexOf("?") ?? -1
		const pathTemplate = queryIndex < 0 ? target : target?.slice(0, queryIndex)
		const query = queryIndex < 0 ? undefined : target?.slice(queryIndex + 1)
		const writeWithBody =
			selected !== undefined &&
			(method === "POST" || method === "PUT" || method === "PATCH") &&
			requestMedia !== undefined
		const emptySuccess =
			(action.success_status === 202 || action.success_status === 204) && responseType === undefined
		const jsonSuccess =
			(action.success_status === undefined ||
				action.success_status === 200 ||
				action.success_status === 201) &&
			mediaType !== undefined
		const bodylessPost =
			selected !== undefined &&
			method === "POST" &&
			action.request_media_type === undefined &&
			(emptySuccess || jsonSuccess)
		const remove =
			selected !== undefined &&
			method === "DELETE" &&
			action.request_media_type === undefined &&
			((action.success_status === 204 && responseType === undefined) ||
				(action.success_status === 200 && mediaType !== undefined))
		if (
			(method !== "GET" && !writeWithBody && !bodylessPost && !remove) ||
			pathTemplate === undefined ||
			!safePath(pathTemplate.replaceAll(fields, "example"))
		) {
			continue
		}
		if (query !== undefined && (selected === undefined || method !== "GET")) {
			continue
		}
		if (
			selected !== undefined &&
			(extra !== undefined ||
				api.refused?.some((rule) => rule.method === method && typeof rule.path === "string"))
		) {
			continue
		}
		const pathFields = new Set(
			Array.from(pathTemplate.matchAll(fields), ([, field]) => field).filter(
				(field) => field !== undefined,
			),
		)
		const pathSettings = settings?.filter((field) => pathFields.has(field.id)) ?? []
		if (
			pathSettings.some(
				(field) =>
					selected === undefined ||
					field.secret === true ||
					(action.input !== undefined && Object.hasOwn(action.input, field.id)),
			)
		) {
			continue
		}
		const bindings = new Map<string, string>()
		for (const field of pathSettings) {
			const value = Object.hasOwn(values, field.id) ? values[field.id] : field.default
			if (value !== undefined && value !== "") {
				bindings.set(field.id, checkedSetting(field, value))
			}
		}
		if (bindings.size !== pathSettings.length) {
			continue
		}
		const path =
			bindings.size === 0 ? pathTemplate : pathWith(pathTemplate, (name) => bindings.get(name))
		if (bindings.size > 0 && !safePath(path.replaceAll(fields, "example"))) {
			continue
		}
		const pathInputs = new Set([...pathFields].filter((field) => !bindings.has(field)))
		const input = Object.entries(actionInputs(action, settings))
		const fixed =
			query === undefined
				? []
				: fixedQueryParameters(
						query,
						input.map(([name]) => name),
						pathInputs,
					)
		if (fixed === null) {
			continue
		}
		const body = writeWithBody
			? input.filter(([name, field]) => !pathInputs.has(name) && field.in !== "query")
			: []
		const bodyNames = new Set(body.map(([name]) => name))
		if (selected === undefined) {
			if (
				headers.some(
					([name, value]) =>
						name.toLowerCase() !== "accept" || value.trim().toLowerCase() !== mediaType,
				)
			) {
				continue
			}
		}
		const fixedHeaders =
			selected === undefined
				? []
				: fixedHeaderParameters(
						headers,
						mediaType,
						requestMedia,
						writeWithBody && body.length > 0,
						credentialHeaders,
					)
		if (fixedHeaders === null) {
			continue
		}
		if (
			input.some(([name, field]) =>
				bodyNames.has(name)
					? !["string", "boolean", "integer", "number", "array", "object"].includes(field.type)
					: !["string", "boolean", "integer", "number"].includes(field.type),
			)
		) {
			continue
		}
		if (
			selected !== undefined &&
			input.some(([name, field]) =>
				pathInputs.has(name)
					? !["string", "integer", "number"].includes(field.type) ||
						(field.in !== undefined && field.in !== "path")
					: remove || bodylessPost
						? field.in !== "query"
						: field.in !== undefined &&
							field.in !== "query" &&
							!(writeWithBody && field.in === "body"),
			)
		) {
			continue
		}
		if (writeWithBody && (body.length === 0 || (!jsonSuccess && !emptySuccess))) {
			continue
		}
		if (Object.hasOwn(paths, path)) {
			return null
		}
		const parameters = (
			writeWithBody
				? input.filter(([name, field]) => pathInputs.has(name) || field.in === "query")
				: input
		).map(([name, { type, description, enum: choices, required }]) => ({
			name,
			in: pathInputs.has(name) ? "path" : "query",
			required: required === true,
			...(description === undefined ? {} : { description }),
			schema: { type, ...(choices === undefined ? {} : { enum: choices }) },
		}))
		const required = body.filter(([, field]) => field.required).map(([name]) => name)
		const requestBody =
			writeWithBody && requestMedia !== undefined
				? {
						required: required.length > 0,
						content: {
							[requestMedia]: {
								schema: {
									type: "object",
									additionalProperties: false,
									properties: Object.fromEntries(
										body.map(([name, { type, description, enum: choices }]) => [
											name,
											{
												type,
												...(description === undefined ? {} : { description }),
												...(choices === undefined ? {} : { enum: choices }),
											},
										]),
									),
									required,
								},
							},
						},
					}
				: undefined
		const status = writeWithBody || bodylessPost || remove ? (action.success_status ?? 200) : 200
		paths[path] = {
			[method.toLowerCase()]: {
				operationId: action.name,
				summary: action.summary,
				parameters: [...parameters, ...fixed, ...fixedHeaders],
				...(requestBody === undefined ? {} : { requestBody }),
				responses: {
					[status]: {
						description: "Successful response",
						...(mediaType === undefined ? {} : { content: { [mediaType]: {} } }),
					},
				},
			},
		}
	}
	if (Object.keys(paths).length === 0) {
		return null
	}
	return {
		openapi: "3.1.0",
		info: { title: name, version: "catalog" },
		servers: [{ url: integrationUrl(api.base_url, settings, values).href }],
		paths,
	}
}
