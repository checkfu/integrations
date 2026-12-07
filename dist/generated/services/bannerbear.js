export default {
    "format": 1,
    "id": "bannerbear",
    "name": "Bannerbear",
    "reference": {
        "domain": "bannerbear.com",
        "categories": [
            "design",
            "video"
        ],
        "credentials": {
            "v5_api_key": {
                "type": "secret",
                "label": "Bannerbear V5 API key",
                "permissions": "A V5 key can be limited to specific resource actions. An unscoped key has full access. The named read returns the account quota and the key's scope and origin settings.",
                "fields": [
                    {
                        "id": "token",
                        "label": "V5 API key",
                        "secret": true,
                        "help": "Create a V5 key from the Bannerbear workspace API Keys page. Select only the permissions needed by your workflows."
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Bannerbear",
                "permissions": "The default hosted profile includes tools to manage templates, publications, generation, and workflows. Review the requested access before connecting.",
                "discover": "https://mcp.bannerbear.com/",
                "registration": "dynamic"
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.bannerbear.com/v5",
                "url": "https://developers.bannerbear.com/v5/",
                "accepts": [
                    {
                        "credential": "v5_api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /account",
                    "account": "{uid}",
                    "response_fields": [
                        "quota"
                    ]
                },
                "actions": [
                    {
                        "name": "get_account",
                        "request": "GET /account",
                        "summary": "Read the connected Bannerbear account's quota and the active V5 key's scope metadata."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.bannerbear.com/",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.bannerbear.com/v5/"
                ],
                "quote": "V5 API Keys are not compatible with V2 endpoints, and vice versa."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.bannerbear.com/v5/",
                    "https://api.bannerbear.com/v5/openapi.json"
                ],
                "quote": "To check your account status at any time you can use this endpoint."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://www.bannerbear.com/v5/help/articles/583-how-to-connect-an-ai-client-to-my-workspace/",
                    "https://mcp.bannerbear.com/.well-known/oauth-protected-resource",
                    "https://app.bannerbear.com/.well-known/oauth-authorization-server"
                ],
                "quote": "Your MCP client's connect flow handles the authorization for you"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.bannerbear.com/v5/",
                    "https://www.bannerbear.com/v5/developers/libraries-sdks/",
                    "https://www.bannerbear.com/v5/help/articles/499-how-to-set-webhooks/"
                ],
                "quote": "Each webhook has a signing key, and deliveries are signed with it."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.bannerbear_live_v5_key_and_full_import",
                "detail": "The V5 REST specification includes write operations and remains reference evidence. The named account read is available separately. An owner key remains untested."
            },
            {
                "surface": "mcp",
                "needs": "mcp.bannerbear_profile_scope_and_consent",
                "detail": "Public discovery at the default origin returned a resource-bound OAuth challenge and supports dynamic client registration. The workflow and account paths advertised the root resource, so scoped profiles remain unqualified for exact endpoint admission. Browser consent and tool access remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.bannerbear_v5_signed_fixture",
                "detail": "V5 create and delete use the webhook API, with the signing key returned by creation. A complete vendor-signed delivery fixture and automatic registration remain unqualified."
            }
        ]
    }
};
