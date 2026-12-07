export default {
    "format": 1,
    "id": "openrouter",
    "name": "OpenRouter",
    "reference": {
        "domain": "openrouter.ai",
        "environment": "OPENROUTER_API_KEY",
        "key_prefix": "sk-or-v1-",
        "kind": "gateway",
        "speaks": [
            {
                "format": "openai-completions",
                "base_url": "https://openrouter.ai/api/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            },
            {
                "format": "openai-responses",
                "base_url": "https://openrouter.ai/api/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            },
            {
                "format": "anthropic-messages",
                "base_url": "https://openrouter.ai/api",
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
            "native_routes": {
                "read": "2026-12-07",
                "from": [
                    "https://openrouter.ai/docs/api/api-reference/responses/create-a-response",
                    "https://openrouter.ai/docs/api/api-reference/anthropic-messages/create-messages?explorer=true"
                ]
            },
            "credential_conventions": {
                "read": "2026-12-07",
                "from": [
                    "https://openrouter.ai/developers",
                    "https://openrouter.ai/docs/api/api-reference/o-auth/exchange-auth-code-for-api-key"
                ]
            },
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
