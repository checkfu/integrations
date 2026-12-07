export default {
    "format": 1,
    "id": "mistral",
    "name": "Mistral AI",
    "reference": {
        "domain": "mistral.ai",
        "environment": "MISTRAL_API_KEY",
        "key_prefix": null,
        "kind": "direct",
        "speaks": [
            {
                "format": "openai-completions",
                "base_url": "https://api.mistral.ai/openai/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            },
            {
                "format": "openai-responses",
                "base_url": "https://api.mistral.ai/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            }
        ],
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
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Mistral API key",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Create one in Mistral's Studio console, under API Keys."
                    }
                ]
            }
        },
        "sources": {
            "credential_conventions": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.mistral.ai/getting-started/quickstarts/studio/activate-and-generate-api-key"
                ]
            },
            "speaks": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.mistral.ai/llms/inference/conversations/chat-completion/llms.txt",
                    "https://docs.mistral.ai/llms/inference/conversations/responses/llms.txt",
                    "https://docs.mistral.ai/llms/getting-started/quickstarts/studio/activate-and-generate-api-key/llms.txt"
                ]
            },
            "models": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.mistral.ai/openapi.yaml"
                ]
            }
        }
    }
};
