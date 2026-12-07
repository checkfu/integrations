export default {
    "format": 1,
    "id": "together",
    "name": "Together AI",
    "reference": {
        "domain": "together.ai",
        "environment": "TOGETHER_API_KEY",
        "key_prefix": null,
        "kind": "gateway",
        "speaks": [
            {
                "format": "openai-completions",
                "base_url": "https://api.together.ai/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Together API key",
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
                    "https://docs.together.ai/docs/quickstart"
                ]
            },
            "speaks": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.together.ai/docs/inference/openai-compatibility"
                ]
            },
            "models": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.together.ai/docs/inference/messages-api.md",
                    "https://docs.together.ai/openapi.yaml"
                ]
            }
        }
    }
};
