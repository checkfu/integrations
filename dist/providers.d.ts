import { providers } from "./generated/providers.js";
import type { ProviderDefinition as CatalogProvider, ProviderFormat, ProviderRoute, SettingField } from "./definition.js";
import type { Values } from "./templates.js";
export { providers };
export { providerNames } from "./generated/provider-names.js";
export type { ProviderFormat };
export interface ProviderDefinition {
    readonly name: string;
    readonly routes: Readonly<Partial<Record<ProviderFormat, ProviderRoute>>>;
    readonly settings?: readonly SettingField[];
    readonly environment: string;
    readonly key_prefix: string | null;
}
export type ProviderId = keyof typeof providers;
export type ProviderInput = string | ProviderDefinition | CatalogProvider;
export declare function providerRequest(source: ProviderInput, format: ProviderFormat, key: string, settings?: Values): {
    readonly baseURL: string;
    readonly headers: Headers;
};
