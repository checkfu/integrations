// Generated from catalog/providers/ by bun run generate.
import type { ProviderDefinition } from "../providers.js"

export const providers = {
  "anthropic": {
    "name": "Anthropic",
    "endpoints": {
      "anthropic-messages": "https://api.anthropic.com"
    },
    "auth": {
      "kind": "api_key_header",
      "header": "x-api-key"
    }
  },
  "openai": {
    "name": "OpenAI",
    "endpoints": {
      "openai-responses": "https://api.openai.com/v1"
    },
    "auth": {
      "kind": "bearer"
    }
  },
  "openrouter": {
    "name": "OpenRouter",
    "endpoints": {
      "anthropic-messages": "https://openrouter.ai/api",
      "openai-completions": "https://openrouter.ai/api/v1"
    },
    "auth": {
      "kind": "bearer"
    }
  }
} as const satisfies Readonly<Record<string, ProviderDefinition>>
