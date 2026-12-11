import { isOwnKey } from "./own-key.js"
import { providers } from "./generated/providers.js"
import { headersForCredential, integrationUrl } from "./templates.js"
import type {
	ProviderDefinition as CatalogProvider,
	ProviderFormat,
	ProviderRoute,
	SettingField,
} from "./definition.js"
import type { Values } from "./templates.js"

export { providers }
export { providerNames } from "./generated/provider-names.js"
export type { ProviderFormat }

export interface ProviderDefinition {
	readonly name: string
	readonly routes: Readonly<Partial<Record<ProviderFormat, ProviderRoute>>>
	readonly settings?: ReadonlyArray<SettingField>
	readonly environment: string
	readonly key_prefix: string | null
}

export type ProviderId = keyof typeof providers
export type ProviderInput = string | ProviderDefinition | CatalogProvider

export function providerRequest(
	source: ProviderInput,
	format: ProviderFormat,
	key: string,
	settings: Values = {},
) {
	let provider: ProviderDefinition | CatalogProvider
	if (typeof source === "string") {
		if (!isOwnKey(providers, source)) {
			throw new Error(`Unknown provider: ${source}`)
		}
		provider = providers[source]
	} else {
		provider = source
	}
	const route =
		"reference" in provider
			? provider.reference.speaks.find((route) => route.format === format)
			: Object.hasOwn(provider.routes, format)
				? provider.routes[format]
				: undefined
	if (route === undefined) {
		throw new Error(`${provider.name} does not expose the ${format} inference format.`)
	}
	const fields = "reference" in provider ? provider.reference.settings : provider.settings
	const address = integrationUrl(route.base_url, fields, settings)
	const baseURL =
		address.pathname === "/" && !route.base_url.endsWith("/") ? address.origin : address.href
	return { baseURL, headers: headersForCredential(route.send, { key, token: key }) } as const
}
