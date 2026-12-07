export default {
    "format": 1,
    "id": "vercel-ai-gateway",
    "name": "Vercel AI Gateway",
    "reference": {
        "domain": "vercel.com",
        "environment": "AI_GATEWAY_API_KEY",
        "key_prefix": null,
        "kind": "gateway",
        "speaks": [
            {
                "format": "openai-completions",
                "base_url": "https://ai-gateway.vercel.sh/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            },
            {
                "format": "anthropic-messages",
                "base_url": "https://ai-gateway.vercel.sh",
                "send": {
                    "header": "x-api-key",
                    "value": "{key}"
                }
            }
        ],
        "models": {
            "request": "GET https://ai-gateway.vercel.sh/v1/models",
            "id": "{id}",
            "name": "{name}",
            "context_window": "{context_window}",
            "max_output": "{max_tokens}",
            "only": {
                "type": "language"
            }
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "AI Gateway API key",
                "permissions": "Calls to any model the gateway routes to, billed to the key's Vercel team.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Create one under AI Gateway, API keys, in your Vercel team."
                    }
                ]
            }
        },
        "sources": {
            "credential_conventions": {
                "read": "2026-12-07",
                "from": [
                    "https://vercel.com/docs/ai-gateway/authentication-and-byok"
                ]
            },
            "speaks": {
                "read": "2026-11-29",
                "from": [
                    "https://vercel.com/docs/ai-gateway/sdks-and-apis/openai-chat-completions",
                    "https://vercel.com/docs/ai-gateway/sdks-and-apis/anthropic-messages-api"
                ]
            }
        }
    }
};
