export default {
    "format": 1,
    "id": "wrike",
    "name": "Wrike",
    "reference": {
        "domain": "wrike.com",
        "categories": [
            "project-management"
        ],
        "credentials": {
            "permanent_token": {
                "type": "secret",
                "label": "Wrike Permanent Access Token",
                "permissions": "The token inherits the permissions of the user who creates it. The REST credential check and account action use read endpoints.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Permanent Access Token",
                        "secret": true,
                        "help": "Create the token in the API tab under Apps & Integrations in your Wrike profile."
                    }
                ]
            }
        },
        "settings": [
            {
                "id": "api_host",
                "label": "Wrike account hostname",
                "help": "Copy the hostname from your Wrike account URL. Use the hostname where the token's account is hosted.",
                "placeholder": "www.wrike.com",
                "pattern": "^(?:www|app-(?:eu|us2|ap))\\.wrike\\.com$",
                "host": {
                    "suffixes": [
                        "wrike.com"
                    ]
                }
            }
        ],
        "surfaces": {
            "api": {
                "type": "openapi",
                "description": "https://developers.wrike.com/openapi/wrike_api_v4_ver154.yaml",
                "document_operations": [
                    "GET_account_empty"
                ],
                "base_url": "https://{api_host}/api/v4",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "permanent_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /contacts?me=true",
                    "expect": {
                        "kind": "contacts",
                        "data.0.me": true
                    },
                    "account": "{data.0.id}"
                },
                "actions": [
                    {
                        "name": "get_current_account",
                        "request": "GET /account",
                        "summary": "Read the current Wrike account."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.wrike.com/v2",
                "accepts": [
                    {
                        "credential": "permanent_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.wrike.com/docs/oauth-20-authorization.md",
                    "https://developers.wrike.com/docs/mcp-legacy-authentication-pat.md"
                ],
                "quote": "A Permanent Access Token belongs to an individual Wrike user and inherits that user's permissions."
            },
            "settings": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.wrike.com/docs/faq.md",
                    "https://developers.wrike.com/reference/getaccountempty.md"
                ]
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.wrike.com/reference/getcontactsempty.md",
                    "https://developers.wrike.com/reference/getaccountempty.md",
                    "https://developers.wrike.com/docs/oauth-20-authorization.md"
                ]
            },
            "openapi": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.wrike.com/changelog/thursday-july-03-2025.md",
                    "https://developers.wrike.com/openapi/wrike_api_v4_ver154.yaml"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.wrike.com/docs/webhooks.md"
                ],
                "quote": "hmacSha256(key: secret, value: request body)"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.wrike.com/docs/setup-other-mcp-clients-with-wrike-mcp.md",
                    "https://developers.wrike.com/docs/connect-wrike-mcp-as-a-custom-connector.md"
                ],
                "quote": "Authorization: Bearer YOUR_ACCESS_TOKEN"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.oauth_refresh_host",
                "detail": "Both read methods support the wsReadOnly OAuth scope. The vendor's refresh instructions specify the returned regional host in prose and use the central login host in request examples."
            },
            {
                "surface": "events",
                "needs": "events.signed_challenge",
                "detail": "Wrike signs the request body with HMAC-SHA256 in X-Hook-Signature. Registration requires verifying that signature and returning a second HMAC over the X-Hook-Secret challenge. The cited guide leaves the signature encoding unspecified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.wrike_preregistered_oauth",
                "detail": "The same MCP address also supports interactive OAuth after an administrator registers an app with the client callback. This entry uses the documented bearer token setup."
            }
        ]
    }
};
