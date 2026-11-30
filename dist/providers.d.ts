import { providers } from "./generated/providers.js";
export { providers };
export type ProviderFormat = "anthropic-messages" | "openai-responses" | "openai-completions";
export type ProviderAuth = {
    readonly kind: "bearer";
} | {
    readonly kind: "api_key_header";
    readonly header: string;
};
export interface ProviderDefinition {
    readonly name: string;
    readonly endpoints: Readonly<Partial<Record<ProviderFormat, string>>>;
    readonly auth: ProviderAuth;
}
export type ProviderId = keyof typeof providers;
