export default {
    "format": 1,
    "id": "cloudflare-ai-gateway",
    "name": "Cloudflare AI Gateway",
    "reference": {
        "domain": "cloudflare.com",
        "environment": "CLOUDFLARE_API_TOKEN",
        "key_prefix": null,
        "kind": "gateway",
        "speaks": [
            {
                "format": "openai-completions",
                "base_url": "https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/compat",
                "send": {
                    "header": "cf-aig-authorization",
                    "value": "Bearer {token}"
                }
            },
            {
                "format": "anthropic-messages",
                "base_url": "https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/anthropic",
                "send": {
                    "header": "cf-aig-authorization",
                    "value": "Bearer {token}"
                }
            }
        ],
        "settings": [
            {
                "id": "account_id",
                "label": "Cloudflare account ID"
            },
            {
                "id": "gateway_id",
                "label": "Gateway name",
                "help": "The name of the gateway in the AI Gateway section of the Cloudflare dashboard."
            }
        ],
        "credentials": {
            "gateway_token": {
                "type": "secret",
                "label": "Cloudflare API token for the gateway",
                "permissions": "Lets requests through an authenticated gateway. What the upstream model costs is paid by the keys stored in the gateway or by Cloudflare's unified billing, not by this token.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true
                    }
                ]
            }
        },
        "sources": {
            "credential_conventions": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.cloudflare.com/ai-gateway/configuration/authentication/"
                ]
            },
            "speaks": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.cloudflare.com/ai-gateway/usage/chat-completion/",
                    "https://developers.cloudflare.com/ai-gateway/configuration/authentication/",
                    "https://developers.cloudflare.com/ai-gateway/usage/providers/anthropic/"
                ]
            }
        }
    }
};
