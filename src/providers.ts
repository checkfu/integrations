export type ProviderFormat =
  | "anthropic-messages"
  | "openai-responses"
  | "openai-completions"

export type ProviderAuth =
  | { readonly kind: "bearer" }
  | { readonly kind: "api_key_header"; readonly header: string }

export interface ProviderDefinition {
  readonly name: string
  readonly endpoints: Readonly<Partial<Record<ProviderFormat, string>>>
  readonly auth: ProviderAuth
}

// Base URLs follow the corresponding SDK conventions. The Messages client appends
// /v1/messages, while the OpenAI clients expect /v1 to be part of the base URL.
export const providers = {
  openai: {
    name: "OpenAI",
    endpoints: {
      "openai-responses": "https://api.openai.com/v1",
    },
    auth: { kind: "bearer" },
  },
  anthropic: {
    name: "Anthropic",
    endpoints: {
      "anthropic-messages": "https://api.anthropic.com",
    },
    auth: { kind: "api_key_header", header: "x-api-key" },
  },
  openrouter: {
    name: "OpenRouter",
    endpoints: {
      "anthropic-messages": "https://openrouter.ai/api",
      "openai-completions": "https://openrouter.ai/api/v1",
    },
    auth: { kind: "bearer" },
  },
} as const satisfies Readonly<Record<string, ProviderDefinition>>

export type ProviderId = keyof typeof providers
