export default {
    "format": 1,
    "id": "groq",
    "name": "Groq",
    "reference": {
        "domain": "groq.com",
        "kind": "direct",
        "speaks": [
            {
                "format": "openai-completions",
                "base_url": "https://api.groq.com/openai/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            }
        ],
        "models": {
            "request": "GET https://api.groq.com/openai/v1/models",
            "send": {
                "header": "Authorization",
                "value": "Bearer {key}"
            },
            "id": "{id}",
            "context_window": "{context_window}"
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Groq API key",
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
                    "https://console.groq.com/docs/openai",
                    "https://console.groq.com/docs/models"
                ]
            },
            "models": {
                "read": "2026-11-29",
                "from": [
                    "https://console.groq.com/docs/api-reference.md"
                ]
            }
        }
    }
};
