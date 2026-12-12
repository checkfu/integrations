import { hasControlCharacter } from "./control-characters.js"
import type { ProviderFormat, ProviderModels, ProviderRoute } from "./definition.js"
import type { IndexedProviderRecord } from "./index.js"
import { isOwnKey } from "./own-key.js"
import type { ProviderDefinition } from "./providers.js"
import { publicHttpsAddress } from "./public-address.js"
import { isMapping } from "./validation.js"

export type IndexedProviderFormat = Exclude<ProviderFormat, "gemini-generate-content">

export interface IndexedProvider extends ProviderDefinition {
	readonly id: string
	readonly tier: "indexed"
	/** The host of the base address. A key goes to this host only. */
	readonly domain: string
	readonly documentation?: string
}

export type IndexedModelInput = "text" | "image" | "audio" | "video" | "pdf"

export interface IndexedModel {
	readonly id: string
	readonly name?: string
	readonly contextWindow?: number
	readonly maxOutput?: number
	readonly toolCall?: boolean
	readonly reasoning?: boolean
	readonly input?: ReadonlyArray<IndexedModelInput>
	/** As the registry gives it: the price of one million input tokens. */
	readonly inputCost?: number
	/** As the registry gives it: the price of one million output tokens. */
	readonly outputCost?: number
	readonly deprecated?: boolean
}

const providerId = /^[a-z][a-z0-9-]{0,63}$/u
const environmentName = /^[A-Z][A-Z0-9_]{0,127}$/u
const basePath = /^(?:\/[A-Za-z0-9._~-]+)*$/u
const bearer = { header: "Authorization", value: "Bearer {key}" } as const
const anthropicKey = { header: "x-api-key", value: "{key}" } as const
const documentationLength = 300
const modelCount = 2000
const modelTextLength = 256
const modelInputs: ReadonlyArray<IndexedModelInput> = ["text", "image", "audio", "video", "pdf"]

// The registry names the client package an entry is used with. Only these three say which wire
// format the address speaks; every other package holds vendor-specific code.
const packages = {
	"@ai-sdk/openai-compatible": "openai-completions",
	"@ai-sdk/anthropic": "anthropic-messages",
	"@ai-sdk/openai": "openai-responses",
} as const satisfies Readonly<Record<string, IndexedProviderFormat>>
const formats: ReadonlyArray<string> = Object.values(packages)

// A copy holding the value's own fields only, so a read never reaches a prototype someone supplied.
const ownFields = (value: Record<string, unknown>) => ({ ...value })

function text(value: unknown, length: number): string | undefined {
	if (typeof value !== "string") {
		return undefined
	}
	const trimmed = value.trim()
	return trimmed === "" || trimmed.length > length || hasControlCharacter(trimmed)
		? undefined
		: trimmed
}

function baseAddress(value: unknown, format: IndexedProviderFormat): URL | null {
	const url = publicHttpsAddress(value)
	// Read the path as written: a parsed address has already resolved dot segments and escapes.
	const written =
		typeof value === "string" ? /^https:\/\/[^/]+(.*?)\/*$/u.exec(value)?.[1] : undefined
	if (url === null || written === undefined) {
		return null
	}
	let path = url.pathname.replace(/\/+$/u, "")
	if (path !== written || !basePath.test(path) || /\/\.{1,2}(?:\/|$)/u.test(path)) {
		return null
	}
	if (format === "anthropic-messages") {
		// The registry's address ends with the version segment; a route here does not.
		if (!path.endsWith("/v1")) {
			return null
		}
		path = path.slice(0, -"/v1".length)
	}
	return URL.parse(url.origin + path)
}

function build(
	id: string,
	name: string,
	base: URL,
	format: IndexedProviderFormat,
	environment: string,
	documentation: string | undefined,
): IndexedProvider {
	const base_url = base.pathname === "/" ? base.origin : base.href
	const send: ProviderRoute["send"] = format === "anthropic-messages" ? anthropicKey : bearer
	const models: ProviderModels | undefined =
		format === "anthropic-messages"
			? undefined
			: { request: `GET ${base_url}/models`, send, items: "data", id: "{id}" }
	return {
		id,
		name,
		tier: "indexed",
		domain: base.hostname,
		routes: { [format]: { base_url, send } },
		environment,
		key_prefix: null,
		...(models === undefined ? {} : { models }),
		...(documentation === undefined ? {} : { documentation }),
	}
}

const derivedEnvironment = (id: string) => `${id.toUpperCase().replaceAll("-", "_")}_API_KEY`

function documentationOf(value: unknown): string | undefined {
	if (typeof value !== "string" || value.length > documentationLength) {
		return undefined
	}
	return publicHttpsAddress(value, { query: true })?.href
}

/**
 * Convert one provider from the models.dev feed into a runnable definition. Returns null unless
 * the entry names a fixed public HTTPS address and a package whose wire format is known. The
 * registry is community-maintained: the result is unreviewed, and the key goes to `domain` only.
 */
export function fromProviderEntry(entry: unknown): IndexedProvider | null {
	if (!isMapping(entry)) {
		return null
	}
	const { id, name: title, npm, api, env, doc } = ownFields(entry)
	const name = text(title, 128)
	if (
		typeof id !== "string" ||
		!providerId.test(id) ||
		name === undefined ||
		typeof npm !== "string" ||
		!isOwnKey(packages, npm)
	) {
		return null
	}
	const format = packages[npm]
	const base = baseAddress(api, format)
	if (base === null) {
		return null
	}
	const listed = Array.isArray(env)
		? env
				.slice(0, 16)
				.find((item): item is string => typeof item === "string" && environmentName.test(item))
		: undefined
	return build(id, name, base, format, listed ?? derivedEnvironment(id), documentationOf(doc))
}

/** Rebuild the runnable definition from an `indexedProviders` record. */
export function indexedProvider(record: IndexedProviderRecord): IndexedProvider {
	const base = publicHttpsAddress(record.base_url)
	const header = record.format === "anthropic-messages" ? anthropicKey.header : bearer.header
	if (
		!providerId.test(record.id) ||
		base === null ||
		base.hostname !== record.domain ||
		!formats.includes(record.format) ||
		record.header !== header ||
		(record.environment !== undefined && !environmentName.test(record.environment))
	) {
		throw new Error("Expected an indexed provider record.")
	}
	return build(
		record.id,
		record.name,
		base,
		record.format,
		record.environment ?? derivedEnvironment(record.id),
		record.documentation,
	)
}

const wholeNumber = (value: unknown): number | undefined =>
	typeof value === "number" && Number.isSafeInteger(value) && value > 0 ? value : undefined

const cost = (value: unknown): number | undefined =>
	typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : undefined

const flag = (value: unknown): boolean | undefined =>
	typeof value === "boolean" ? value : undefined

function mappingAt(value: Record<string, unknown>, key: string): Record<string, unknown> {
	const found = value[key]
	return isMapping(found) ? ownFields(found) : {}
}

function modelOf(value: unknown): IndexedModel | null {
	if (!isMapping(value)) {
		return null
	}
	const fields = ownFields(value)
	const { id } = fields
	if (
		typeof id !== "string" ||
		id === "" ||
		id.length > modelTextLength ||
		hasControlCharacter(id)
	) {
		return null
	}
	const limit = mappingAt(fields, "limit")
	const price = mappingAt(fields, "cost")
	const accepted = mappingAt(fields, "modalities").input
	const kinds = Array.isArray(accepted) ? accepted.slice(0, 32) : []
	const input = modelInputs.filter((kind) => kinds.includes(kind))
	const name = text(fields.name, modelTextLength)
	const contextWindow = wholeNumber(limit.context)
	const maxOutput = wholeNumber(limit.output)
	const toolCall = flag(fields.tool_call)
	const reasoning = flag(fields.reasoning)
	const inputCost = cost(price.input)
	const outputCost = cost(price.output)
	return {
		id,
		...(name === undefined ? {} : { name }),
		...(contextWindow === undefined ? {} : { contextWindow }),
		...(maxOutput === undefined ? {} : { maxOutput }),
		...(toolCall === undefined ? {} : { toolCall }),
		...(reasoning === undefined ? {} : { reasoning }),
		...(input.length === 0 ? {} : { input }),
		...(inputCost === undefined ? {} : { inputCost }),
		...(outputCost === undefined ? {} : { outputCost }),
		...(fields.status === "deprecated" ? { deprecated: true } : {}),
	}
}

/**
 * Read the model metadata a models.dev provider entry carries, so a host can join it with a live
 * model list. Reads at most 2,000 models; a model the fields do not fit is left out.
 */
export function providerEntryModels(entry: unknown): ReadonlyArray<IndexedModel> {
	if (!isMapping(entry)) {
		return []
	}
	const { models } = ownFields(entry)
	if (!isMapping(models)) {
		return []
	}
	const listed = new Map<string, IndexedModel>()
	for (const key of Object.keys(models)) {
		if (listed.size === modelCount) {
			break
		}
		const model = modelOf(models[key])
		if (model !== null && !listed.has(model.id)) {
			listed.set(model.id, model)
		}
	}
	return [...listed.values()]
}
