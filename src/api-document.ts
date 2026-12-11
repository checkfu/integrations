import type { ApiAction, ApiSurface, JsonObject, SettingField } from "./definition.js"
import { checkedSetting, integrationUrl } from "./templates.js"
import type { Values } from "./templates.js"

export const fields = /\{([A-Za-z][A-Za-z0-9_-]*)\}/gu

export function pathWith(path: string, read: (name: string) => string | undefined): string {
  return path.replace(fields, (matched, name: string, offset: number) => {
    const raw = read(name)
    if (raw === undefined) return matched
    const quoted = path[offset - 1] === "'" && path[offset + matched.length] === "'"
    const value = quoted ? raw.replaceAll("'", "''") : raw
    return encodeURIComponent(value).replace(/[!'()*]/gu, character =>
      "%" + character.charCodeAt(0).toString(16).toUpperCase())
  })
}

export function safePath(path: string): boolean {
  if (!path.startsWith("/") || /[\\?#{}\s]/u.test(path) || path.includes("//")) return false
  try {
    return path.split("/").every(segment => {
      const value = decodeURIComponent(segment)
      return value !== "." && value !== ".." && !/[\\/%\u0000-\u001f\u007f]/u.test(value)
    })
  } catch {
    return false
  }
}

export function actionInputs(action: ApiAction, settings: readonly SettingField[] | undefined) {
  const declared = { ...action.input }
  for (const [, field] of action.request.matchAll(fields)) {
    if (field === undefined || settings?.some(setting => setting.id === field)) continue
    declared[field] = { ...declared[field], type: declared[field]?.type ?? "string", required: true }
  }
  return declared
}

function jsonMediaType(value: string | undefined): value is NonNullable<ApiAction["response_media_type"]> {
  return value === "application/json" || /^application\/[a-z0-9][a-z0-9._-]*\+json$/u.test(value ?? "")
}

function fixedQueryParameters(
  query: string,
  input: readonly string[],
  pathInputs: ReadonlySet<string>,
): JsonObject[] | null {
  if (/[?#]/u.test(query)) return null
  const used = new Set<string>()
  const parameters: JsonObject[] = []
  for (const pair of query.split("&")) {
    const equals = pair.indexOf("=")
    const entry = new URLSearchParams(pair).entries().next().value
    if (equals < 1 || entry === undefined) return null
    const [name, value] = entry
    const key = name.toLowerCase()
    if (!/^[A-Za-z0-9_.$~\[\]-]{1,256}$/u.test(name) || used.has(key)) return null
    used.add(key)

    const collisions = input.filter(field => field.toLowerCase() === key)
    if (pair.slice(equals + 1) === `{${name}}` && collisions.length === 1 &&
      collisions[0] === name && !pathInputs.has(name)) continue
    if (collisions.length > 0 || /[{}\u0000-\u001f\u007f]/u.test(value)) return null
    parameters.push({ name, in: "query", required: true, schema: { type: "string", const: value } })
  }
  return parameters
}

export function apiActionDocument(
  name: string,
  api: ApiSurface,
  settings: readonly SettingField[] | undefined,
  values: Values,
  selected?: string,
): JsonObject | null {
  const headers = Object.entries(api.headers ?? {})
  if (api.base_url === undefined) return null
  if (selected === undefined && (
    headers.some(([name, value]) => name.toLowerCase() !== "accept" || value.trim().toLowerCase() !== "application/json") ||
    api.refused?.some(rule => rule.method === "GET" && typeof rule.path === "string"))) return null
  const actions = (api.actions ?? []).filter(action => selected === undefined || action.name === selected)
  if (selected !== undefined && actions.length !== 1) return null
  const paths: Record<string, JsonObject> = {}
  for (const action of actions) {
    const responseType = action.response_media_type
    const mediaType = (selected === undefined ? responseType === "application/json" : jsonMediaType(responseType))
      ? responseType : undefined
    if (headers.some(([name, value]) => name.toLowerCase() !== "accept" || value.trim().toLowerCase() !== mediaType)) {
      continue
    }
    const [method, target, extra] = action.request.split(" ")
    const queryIndex = target?.indexOf("?") ?? -1
    const pathTemplate = queryIndex < 0 ? target : target?.slice(0, queryIndex)
    const query = queryIndex < 0 ? undefined : target?.slice(queryIndex + 1)
    const post = selected !== undefined && method === "POST" && action.request_media_type === "application/json"
    const remove = selected !== undefined && method === "DELETE" && action.request_media_type === undefined &&
      ((action.success_status === 204 && responseType === undefined) || (action.success_status === 200 && mediaType !== undefined))
    if ((method !== "GET" && !post && !remove) || pathTemplate === undefined || !safePath(pathTemplate.replaceAll(fields, "example"))) continue
    if (query !== undefined && (selected === undefined || method !== "GET")) continue
    if (selected !== undefined && (extra !== undefined ||
      api.refused?.some(rule => rule.method === method && typeof rule.path === "string"))) continue
    const pathFields = new Set(Array.from(pathTemplate.matchAll(fields), ([, field]) => field).filter(field => field !== undefined))
    const pathSettings = settings?.filter(field => pathFields.has(field.id)) ?? []
    if (pathSettings.some(field => selected === undefined || field.secret === true ||
      (action.input !== undefined && Object.hasOwn(action.input, field.id)))) continue
    const bindings = new Map<string, string>()
    for (const field of pathSettings) {
      const value = Object.hasOwn(values, field.id) ? values[field.id] : field.default
      if (value !== undefined && value !== "") bindings.set(field.id, checkedSetting(field, value))
    }
    if (bindings.size !== pathSettings.length) continue
    const path = bindings.size === 0 ? pathTemplate : pathWith(pathTemplate, name => bindings.get(name))
    if (bindings.size > 0 && !safePath(path.replaceAll(fields, "example"))) continue
    const pathInputs = new Set([...pathFields].filter(field => !bindings.has(field)))
    const input = Object.entries(actionInputs(action, settings))
    const fixed = query === undefined ? [] : fixedQueryParameters(query, input.map(([name]) => name), pathInputs)
    if (fixed === null) continue
    if (input.some(([, field]) => !["string", "boolean", "integer", "number"].includes(field.type))) continue
    if (selected !== undefined && input.some(([name, field]) => pathInputs.has(name)
      ? !["string", "integer", "number"].includes(field.type) || (field.in !== undefined && field.in !== "path")
      : remove ? field.in !== "query"
        : field.in !== undefined && field.in !== "query" && !(post && field.in === "body"))) continue
    const body = post ? input.filter(([name, field]) => !pathInputs.has(name) && field.in !== "query") : []
    if (post && (body.length === 0 || mediaType === undefined ||
      (action.success_status !== undefined && action.success_status !== 200 && action.success_status !== 201))) continue
    if (Object.hasOwn(paths, path)) return null
    const parameters = (post ? input.filter(([name, field]) => pathInputs.has(name) || field.in === "query") : input)
      .map(([name, { type, description, enum: choices, required }]) => ({
        name,
        in: pathInputs.has(name) ? "path" : "query",
        required: required === true,
        ...(description === undefined ? {} : { description }),
        schema: { type, ...(choices === undefined ? {} : { enum: choices }) },
      }))
    const required = body.filter(([, field]) => field.required).map(([name]) => name)
    const requestBody = post ? {
      required: required.length > 0,
      content: { "application/json": { schema: {
        type: "object",
        additionalProperties: false,
        properties: Object.fromEntries(body.map(([name, { type, description, enum: choices }]) => [
          name,
          { type, ...(description === undefined ? {} : { description }), ...(choices === undefined ? {} : { enum: choices }) },
        ])),
        required,
      } } },
    } : undefined
    paths[path] = { [post ? "post" : remove ? "delete" : "get"]: {
      operationId: action.name, summary: action.summary, parameters: [...parameters, ...fixed],
      ...(requestBody === undefined ? {} : { requestBody }),
      responses: { [post || remove ? (action.success_status ?? 200) : 200]: {
        description: "Successful response",
        ...(mediaType === undefined ? {} : { content: { [mediaType]: {} } }),
      } },
    } }
  }
  if (Object.keys(paths).length === 0) return null
  return {
    openapi: "3.1.0",
    info: { title: name, version: "catalog" },
    servers: [{ url: integrationUrl(api.base_url, settings, values).href }],
    paths,
  }
}
