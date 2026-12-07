export default {
    "format": 1,
    "id": "anthropic",
    "name": "Anthropic",
    "reference": {
        "domain": "anthropic.com",
        "environment": "ANTHROPIC_API_KEY",
        "key_prefix": "sk-ant-",
        "kind": "direct",
        "speaks": [
            {
                "format": "anthropic-messages",
                "base_url": "https://api.anthropic.com",
                "send": {
                    "header": "x-api-key",
                    "value": "{key}"
                }
            }
        ],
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
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Anthropic API key",
                "permissions": "Everything the key's workspace allows. Usage is billed to that workspace.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Create one in the Claude Console, under API keys."
                    }
                ]
            }
        },
        "sources": {
            "credential_conventions": {
                "read": "2026-12-07",
                "from": [
                    "https://platform.claude.com/docs/en/get-api-key"
                ]
            },
            "speaks": {
                "read": "2026-11-29",
                "from": [
                    "https://platform.claude.com/docs/en/api/overview",
                    "https://platform.claude.com/docs/en/api/models/list"
                ]
            },
            "models": {
                "read": "2026-11-29",
                "from": [
                    "https://platform.claude.com/docs/en/api/models/list.md"
                ]
            }
        }
    }
};
