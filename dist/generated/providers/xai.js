export default {
    "format": 1,
    "id": "xai",
    "name": "xAI",
    "reference": {
        "domain": "x.ai",
        "environment": "XAI_API_KEY",
        "key_prefix": null,
        "kind": "direct",
        "speaks": [
            {
                "format": "openai-responses",
                "base_url": "https://api.x.ai/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            }
        ],
        "models": {
            "request": "GET https://api.x.ai/v1/language-models",
            "send": {
                "header": "Authorization",
                "value": "Bearer {key}"
            },
            "items": "models",
            "id": "{id}"
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "xAI API key",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Create one in the xAI console."
                    }
                ]
            }
        },
        "sources": {
            "credential_conventions": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.grok.com/developers/quickstart"
                ]
            },
            "speaks": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.x.ai/developers/rest-api-reference/inference/responses"
                ]
            },
            "models": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.x.ai/developers/rest-api-reference/inference/models.md"
                ]
            }
        }
    }
};
