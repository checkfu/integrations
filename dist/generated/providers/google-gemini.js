export default {
    "format": 1,
    "id": "google-gemini",
    "name": "Google Gemini API",
    "reference": {
        "domain": "google.com",
        "environment": "GEMINI_API_KEY",
        "key_prefix": null,
        "kind": "direct",
        "speaks": [
            {
                "format": "gemini-generate-content",
                "base_url": "https://generativelanguage.googleapis.com/v1beta",
                "send": {
                    "header": "x-goog-api-key",
                    "value": "{key}"
                }
            },
            {
                "format": "openai-completions",
                "base_url": "https://generativelanguage.googleapis.com/v1beta/openai",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            }
        ],
        "models": {
            "request": "GET https://generativelanguage.googleapis.com/v1beta/openai/models",
            "send": {
                "header": "Authorization",
                "value": "Bearer {key}"
            },
            "id": "{id}"
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Gemini API key",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Create one in Google AI Studio."
                    }
                ]
            }
        },
        "sources": {
            "credential_conventions": {
                "read": "2026-12-07",
                "from": [
                    "https://aistudio.google.com/docs/get-started"
                ]
            },
            "speaks": {
                "read": "2026-11-29",
                "from": [
                    "https://aistudio.google.com/docs/openai.md"
                ]
            },
            "native": {
                "read": "2026-11-29",
                "from": [
                    "https://aistudio.google.com/api-reference.md",
                    "https://aistudio.google.com/api-reference/generate-content/generate-content.md"
                ]
            },
            "models": {
                "read": "2026-11-29",
                "from": [
                    "https://aistudio.google.com/api-reference/models.md",
                    "https://aistudio.google.com/docs/api-key.md"
                ]
            }
        }
    }
};
