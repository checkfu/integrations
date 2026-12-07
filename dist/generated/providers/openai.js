export default {
    "format": 1,
    "id": "openai",
    "name": "OpenAI",
    "reference": {
        "domain": "openai.com",
        "environment": "OPENAI_API_KEY",
        "key_prefix": null,
        "kind": "direct",
        "speaks": [
            {
                "format": "openai-responses",
                "base_url": "https://api.openai.com/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            },
            {
                "format": "openai-completions",
                "base_url": "https://api.openai.com/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            }
        ],
        "models": {
            "request": "GET https://api.openai.com/v1/models",
            "send": {
                "header": "Authorization",
                "value": "Bearer {key}"
            },
            "id": "{id}"
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "OpenAI API key",
                "permissions": "Everything the key's project allows. Usage is billed to that project.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Create one on the API keys page of the OpenAI platform."
                    }
                ]
            }
        },
        "sources": {
            "credential_conventions": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.openai.com/api/docs/quickstart"
                ]
            },
            "speaks": {
                "read": "2026-11-29",
                "from": [
                    "https://platform.openai.com/docs/api-reference/authentication",
                    "https://raw.githubusercontent.com/openai/openai-openapi/refs/heads/manual_spec/openapi.yaml"
                ]
            }
        }
    }
};
