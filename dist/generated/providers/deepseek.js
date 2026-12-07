export default {
    "format": 1,
    "id": "deepseek",
    "name": "DeepSeek",
    "reference": {
        "domain": "deepseek.com",
        "environment": "DEEPSEEK_API_KEY",
        "key_prefix": null,
        "kind": "direct",
        "speaks": [
            {
                "format": "openai-completions",
                "base_url": "https://api.deepseek.com",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            },
            {
                "format": "anthropic-messages",
                "base_url": "https://api.deepseek.com/anthropic",
                "send": {
                    "header": "x-api-key",
                    "value": "{key}"
                }
            }
        ],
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
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "DeepSeek API key",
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
            "credential_conventions": {
                "read": "2026-12-07",
                "from": [
                    "https://api-docs.deepseek.com/"
                ]
            },
            "speaks": {
                "read": "2026-11-29",
                "from": [
                    "https://api-docs.deepseek.com/",
                    "https://api-docs.deepseek.com/api/list-models"
                ]
            },
            "models": {
                "read": "2026-11-29",
                "from": [
                    "https://api-docs.deepseek.com/api/list-models"
                ]
            }
        }
    }
};
