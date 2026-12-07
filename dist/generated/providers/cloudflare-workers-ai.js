export default {
    "format": 1,
    "id": "cloudflare-workers-ai",
    "name": "Cloudflare Workers AI",
    "reference": {
        "domain": "cloudflare.com",
        "environment": "CLOUDFLARE_API_KEY",
        "key_prefix": null,
        "kind": "direct",
        "speaks": [
            {
                "format": "openai-completions",
                "base_url": "https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {token}"
                }
            }
        ],
        "settings": [
            {
                "id": "account_id",
                "label": "Cloudflare account ID",
                "help": "Shown on the Workers AI page of the Cloudflare dashboard."
            }
        ],
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Cloudflare API token",
                "permissions": "What the token was created with. Running models needs Workers AI access on the account.",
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
                    "https://developers.cloudflare.com/workers-ai/configuration/open-ai-compatibility/"
                ]
            },
            "speaks": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.cloudflare.com/workers-ai/configuration/open-ai-compatibility/",
                    "https://developers.cloudflare.com/api/resources/ai/subresources/models/methods/list/"
                ]
            }
        }
    }
};
