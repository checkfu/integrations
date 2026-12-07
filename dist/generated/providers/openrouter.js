export default {
    "format": 1,
    "id": "openrouter",
    "name": "OpenRouter",
    "endpoints": {
        "anthropic-messages": "https://openrouter.ai/api",
        "openai-completions": null
    },
    "auth": {
        "kind": "bearer"
    },
    "reference": {
        "domain": "openrouter.ai",
        "kind": "gateway",
        "speaks": [
            {
                "format": "openai-completions",
                "base_url": "https://openrouter.ai/api/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            }
        ],
        "models": {
            "request": "GET https://openrouter.ai/api/v1/models",
            "id": "{id}",
            "name": "{name}",
            "context_window": "{context_length}",
            "max_output": "{top_provider.max_completion_tokens}"
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "OpenRouter API key",
                "permissions": "Calls to any model OpenRouter routes to, paid from the key's credits.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true
                    }
                ]
            }
        },
        "sources": {
            "speaks": {
                "read": "2026-11-29",
                "from": [
                    "https://openrouter.ai/docs/api_reference/authentication",
                    "https://openrouter.ai/docs/api/api-reference/api-keys/get-current-api-key"
                ]
            }
        }
    }
};
