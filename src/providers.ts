import { hasControlCharacter } from "./control-characters.js"
import { isOwnKey } from "./own-key.js"
import { providers } from "./generated/providers.js"
import { isList } from "./json.js"
import { readJson } from "./json-response.js"
import { isModelPath, modelTemplate } from "./model-fields.js"
import { headersForCredential, integrationUrl } from "./templates.js"
import { bodyValue } from "./webhook-values.js"
import type {
	ProviderDefinition as CatalogProvider,
	ProviderFormat,
	ProviderModels,
	ProviderRoute,
	SettingField,
} from "./definition.js"
import type { Values } from "./templates.js"

export { providers }
export { providerNames } from "./generated/provider-names.js"
export type { ProviderFormat, ProviderModels }
export { fromProviderEntry, indexedProvider, providerEntryModels } from "./registry-provider.js"
export type {
	IndexedModel,
	IndexedModelInput,
	IndexedProvider,
	IndexedProviderFormat,
} from "./registry-provider.js"

export interface ProviderDefinition {
	readonly name: string
	readonly routes: Readonly<Partial<Record<ProviderFormat, ProviderRoute>>>
	readonly settings?: ReadonlyArray<SettingField>
	readonly environment: string
	readonly key_prefix: string | null
	readonly models?: ProviderModels
}

export type ProviderId = keyof typeof providers
export type ProviderInput = string | ProviderDefinition | CatalogProvider

export interface ProviderModel {
	readonly id: string
	readonly name?: string
	readonly contextWindow?: number
	readonly maxOutput?: number
}

function providerOf(source: ProviderInput): ProviderDefinition | CatalogProvider {
	if (typeof source !== "string") {
		return source
	}
	if (!isOwnKey(providers, source)) {
		throw new Error(`Unknown provider: ${source}`)
	}
	return providers[source]
}

const settingsOf = (provider: ProviderDefinition | CatalogProvider) =>
	"reference" in provider ? provider.reference.settings : provider.settings

const modelsOf = (provider: ProviderDefinition | CatalogProvider) =>
	"reference" in provider ? provider.reference.models : provider.models

export function providerRequest(
	source: ProviderInput,
	format: ProviderFormat,
	key: string,
	settings: Values = {},
) {
	const provider = providerOf(source)
	const route =
		"reference" in provider
			? provider.reference.speaks.find((route) => route.format === format)
			: Object.hasOwn(provider.routes, format)
				? provider.routes[format]
				: undefined
	if (route === undefined) {
		throw new Error(`${provider.name} does not expose the ${format} inference format.`)
	}
	const address = integrationUrl(route.base_url, settingsOf(provider), settings)
	const baseURL =
		address.pathname === "/" && !route.base_url.endsWith("/") ? address.origin : address.href
	return { baseURL, headers: headersForCredential(route.send, { key, token: key }) } as const
}

/** Build the provider's documented model list request, or null when it declares none. */
export function modelsRequest(
	source: ProviderInput,
	key?: string,
	settings: Values = {},
): Request | null {
	const provider = providerOf(source)
	const models = modelsOf(provider)
	if (models?.request === undefined) {
		return null
	}
	const address = /^GET (https:\/\/.+)$/u.exec(models.request)?.[1]
	if (address === undefined) {
		throw new Error("A model list request is a GET to an HTTPS address.")
	}
	const url = integrationUrl(address, settingsOf(provider), settings)
	const headers = new Headers(models.headers)
	if (models.send !== undefined) {
		const value = key ?? ""
		for (const [name, header] of headersForCredential(models.send, { key: value, token: value })) {
			headers.set(name, header)
		}
	}
	headers.set("accept", "application/json")
	return new Request(url, { method: "GET", headers, redirect: "manual" })
}

const modelListBytes = 8 * 1024 * 1024
const modelListLength = 5000
const modelTextLength = 256

function modelText(item: unknown, template: string | undefined): string | undefined {
	const parts = template === undefined ? null : modelTemplate(template)
	const value = parts === null ? undefined : bodyValue(item, parts.path)
	if (parts === null || typeof value !== "string" || value === "") {
		return undefined
	}
	const text = parts.before + value + parts.after
	return text.length > modelTextLength || hasControlCharacter(text) ? undefined : text
}

function modelNumber(item: unknown, template: string | undefined): number | undefined {
	const parts = template === undefined ? null : modelTemplate(template)
	if (parts === null || parts.before !== "" || parts.after !== "") {
		return undefined
	}
	const value = bodyValue(item, parts.path)
	return typeof value === "number" && Number.isSafeInteger(value) && value > 0 ? value : undefined
}

/** Read the models a list response names. An item the declared fields do not fit is left out. */
export async function readModels(
	source: ProviderInput,
	response: Response,
): Promise<ReadonlyArray<ProviderModel>> {
	const models = modelsOf(providerOf(source)) ?? {}
	if (!response.ok || response.redirected) {
		await response.body?.cancel()
		throw new Error(`The model list request failed with status ${response.status}.`)
	}
	const body = await readJson(response, modelListBytes)
	const items =
		models.items === undefined && isList(body)
			? body
			: isModelPath(models.items ?? "data")
				? bodyValue(body, models.items ?? "data")
				: undefined
	if (!isList(items)) {
		throw new Error("The model list response did not hold a list of models.")
	}
	const only = Object.entries(models.only ?? {})
	const listed = new Map<string, ProviderModel>()
	for (const item of items) {
		if (listed.size === modelListLength) {
			break
		}
		const id = modelText(item, models.id ?? "{id}")
		if (
			id === undefined ||
			listed.has(id) ||
			only.some(([path, expected]) => !isModelPath(path) || bodyValue(item, path) !== expected)
		) {
			continue
		}
		const name = modelText(item, models.name)
		const contextWindow = modelNumber(item, models.context_window)
		const maxOutput = modelNumber(item, models.max_output)
		listed.set(id, {
			id,
			...(name === undefined ? {} : { name }),
			...(contextWindow === undefined ? {} : { contextWindow }),
			...(maxOutput === undefined ? {} : { maxOutput }),
		})
	}
	return [...listed.values()]
}
