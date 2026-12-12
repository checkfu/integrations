// Generated from catalog/providers/ by bun run generate.
import type { ProviderDefinition } from "../providers.js"

export const providers = {
  "anthropic": {
    "name": "Anthropic",
    "routes": {
      "anthropic-messages": {
        "base_url": "https://api.anthropic.com",
        "send": {
          "header": "x-api-key",
          "value": "{key}"
        }
      }
    },
    "environment": "ANTHROPIC_API_KEY",
    "key_prefix": "sk-ant-",
    "models": {
      "request": "GET https://api.anthropic.com/v1/models",
      "send": {
        "header": "x-api-key",
        "value": "{key}"
      },
      "headers": {
        "anthropic-version": "2026-10-21"
      },
      "id": "{id}",
      "name": "{display_name}",
      "context_window": "{max_input_tokens}",
      "max_output": "{max_tokens}"
    }
  },
  "cloudflare-ai-gateway": {
    "name": "Cloudflare AI Gateway",
    "routes": {
      "openai-completions": {
        "base_url": "https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/compat",
        "send": {
          "header": "cf-aig-authorization",
          "value": "Bearer {token}"
        }
      },
      "anthropic-messages": {
        "base_url": "https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/anthropic",
        "send": {
          "header": "cf-aig-authorization",
          "value": "Bearer {token}"
        }
      }
    },
    "settings": [
      {
        "id": "account_id",
        "label": "Cloudflare account ID"
      },
      {
        "id": "gateway_id",
        "label": "Gateway name",
        "help": "The name of the gateway in the AI Gateway section of the Cloudflare dashboard."
      }
    ],
    "environment": "CLOUDFLARE_API_TOKEN",
    "key_prefix": null
  },
  "cloudflare-workers-ai": {
    "name": "Cloudflare Workers AI",
    "routes": {
      "openai-completions": {
        "base_url": "https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/v1",
        "send": {
          "header": "Authorization",
          "value": "Bearer {token}"
        }
      }
    },
    "settings": [
      {
        "id": "account_id",
        "label": "Cloudflare account ID",
        "help": "Shown on the Workers AI page of the Cloudflare dashboard."
      }
    ],
    "environment": "CLOUDFLARE_API_KEY",
    "key_prefix": null
  },
  "deepseek": {
    "name": "DeepSeek",
    "routes": {
      "openai-completions": {
        "base_url": "https://api.deepseek.com",
        "send": {
          "header": "Authorization",
          "value": "Bearer {key}"
        }
      },
      "anthropic-messages": {
        "base_url": "https://api.deepseek.com/anthropic",
        "send": {
          "header": "x-api-key",
          "value": "{key}"
        }
      }
    },
    "environment": "DEEPSEEK_API_KEY",
    "key_prefix": null,
    "models": {
      "request": "GET https://api.deepseek.com/models",
      "send": {
        "header": "Authorization",
        "value": "Bearer {key}"
      },
      "id": "{id}",
      "name": "{name}",
      "context_window": "{context_window}",
      "max_output": "{max_output_tokens}"
    }
  },
  "google-gemini": {
    "name": "Google Gemini API",
    "routes": {
      "gemini-generate-content": {
        "base_url": "https://generativelanguage.googleapis.com/v1beta",
        "send": {
          "header": "x-goog-api-key",
          "value": "{key}"
        }
      },
      "openai-completions": {
        "base_url": "https://generativelanguage.googleapis.com/v1beta/openai",
        "send": {
          "header": "Authorization",
          "value": "Bearer {key}"
        }
      }
    },
    "environment": "GEMINI_API_KEY",
    "key_prefix": null,
    "models": {
      "request": "GET https://generativelanguage.googleapis.com/v1beta/openai/models",
      "send": {
        "header": "Authorization",
        "value": "Bearer {key}"
      },
      "id": "{id}"
    }
  },
  "groq": {
    "name": "Groq",
    "routes": {
      "openai-completions": {
        "base_url": "https://api.groq.com/openai/v1",
        "send": {
          "header": "Authorization",
          "value": "Bearer {key}"
        }
      }
    },
    "environment": "GROQ_API_KEY",
    "key_prefix": "gsk_",
    "models": {
      "request": "GET https://api.groq.com/openai/v1/models",
      "send": {
        "header": "Authorization",
        "value": "Bearer {key}"
      },
      "id": "{id}",
      "context_window": "{context_window}"
    }
  },
  "mistral": {
    "name": "Mistral AI",
    "routes": {
      "openai-completions": {
        "base_url": "https://api.mistral.ai/openai/v1",
        "send": {
          "header": "Authorization",
          "value": "Bearer {key}"
        }
      },
      "openai-responses": {
        "base_url": "https://api.mistral.ai/v1",
        "send": {
          "header": "Authorization",
          "value": "Bearer {key}"
        }
      }
    },
    "environment": "MISTRAL_API_KEY",
    "key_prefix": null,
    "models": {
      "request": "GET https://api.mistral.ai/v1/models",
      "send": {
        "header": "Authorization",
        "value": "Bearer {key}"
      },
      "id": "{id}",
      "name": "{name}",
      "context_window": "{max_context_length}",
      "only": {
        "capabilities.completion_chat": true
      }
    }
  },
  "openai": {
    "name": "OpenAI",
    "routes": {
      "openai-responses": {
        "base_url": "https://api.openai.com/v1",
        "send": {
          "header": "Authorization",
          "value": "Bearer {key}"
        }
      },
      "openai-completions": {
        "base_url": "https://api.openai.com/v1",
        "send": {
          "header": "Authorization",
          "value": "Bearer {key}"
        }
      }
    },
    "environment": "OPENAI_API_KEY",
    "key_prefix": null,
    "models": {
      "request": "GET https://api.openai.com/v1/models",
      "send": {
        "header": "Authorization",
        "value": "Bearer {key}"
      },
      "id": "{id}"
    }
  },
  "openrouter": {
    "name": "OpenRouter",
    "routes": {
      "openai-completions": {
        "base_url": "https://openrouter.ai/api/v1",
        "send": {
          "header": "Authorization",
          "value": "Bearer {key}"
        }
      },
      "openai-responses": {
        "base_url": "https://openrouter.ai/api/v1",
        "send": {
          "header": "Authorization",
          "value": "Bearer {key}"
        }
      },
      "anthropic-messages": {
        "base_url": "https://openrouter.ai/api",
        "send": {
          "header": "Authorization",
          "value": "Bearer {key}"
        }
      }
    },
    "environment": "OPENROUTER_API_KEY",
    "key_prefix": "sk-or-v1-",
    "models": {
      "request": "GET https://openrouter.ai/api/v1/models",
      "id": "{id}",
      "name": "{name}",
      "context_window": "{context_length}",
      "max_output": "{top_provider.max_completion_tokens}"
    }
  },
  "together": {
    "name": "Together AI",
    "routes": {
      "openai-completions": {
        "base_url": "https://api.together.ai/v1",
        "send": {
          "header": "Authorization",
          "value": "Bearer {key}"
        }
      }
    },
    "environment": "TOGETHER_API_KEY",
    "key_prefix": null
  },
  "vercel-ai-gateway": {
    "name": "Vercel AI Gateway",
    "routes": {
      "openai-completions": {
        "base_url": "https://ai-gateway.vercel.sh/v1",
        "send": {
          "header": "Authorization",
          "value": "Bearer {key}"
        }
      },
      "anthropic-messages": {
        "base_url": "https://ai-gateway.vercel.sh",
        "send": {
          "header": "x-api-key",
          "value": "{key}"
        }
      }
    },
    "environment": "AI_GATEWAY_API_KEY",
    "key_prefix": null,
    "models": {
      "request": "GET https://ai-gateway.vercel.sh/v1/models",
      "id": "{id}",
      "name": "{name}",
      "context_window": "{context_window}",
      "max_output": "{max_tokens}",
      "only": {
        "type": "language"
      }
    }
  },
  "xai": {
    "name": "xAI",
    "routes": {
      "openai-responses": {
        "base_url": "https://api.x.ai/v1",
        "send": {
          "header": "Authorization",
          "value": "Bearer {key}"
        }
      }
    },
    "environment": "XAI_API_KEY",
    "key_prefix": null,
    "models": {
      "request": "GET https://api.x.ai/v1/language-models",
      "send": {
        "header": "Authorization",
        "value": "Bearer {key}"
      },
      "items": "models",
      "id": "{id}"
    }
  }
} as const satisfies Readonly<Record<string, ProviderDefinition>>
