export default {
    "format": 1,
    "id": "strapi",
    "name": "Strapi",
    "reference": {
        "domain": "strapi.io",
        "categories": [
            "cms"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Strapi instance host",
                "placeholder": "cms.example.com",
                "help": "Enter the public hostname of your Strapi installation.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentials": {
            "user_token": {
                "type": "secret",
                "label": "Strapi end-user JWT",
                "permissions": "Uses the permissions of the signed-in user's role in the Users & Permissions plugin.",
                "fields": [
                    {
                        "id": "token",
                        "label": "End-user JWT",
                        "secret": true,
                        "help": "Use a JWT from your instance's Users & Permissions plugin for a role with permission to read its own user."
                    }
                ]
            },
            "docs_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Strapi Docs MCP",
                "permissions": "Grants access to the hosted documentation search and carries no permission to your Strapi instance.",
                "discover": "https://strapi-docs.mcp.kapa.ai/",
                "registration": "dynamic"
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.strapi.io/cms/features/users-permissions/rest-api",
                "base_url": "https://{host}/api",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "user_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "user_token",
                            "settings": {
                                "host": "cms.example.com"
                            },
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://cms.example.com/api/users/me"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "id": 56
                                },
                                "account": "56"
                            }
                        }
                    ],
                    "request": "GET /users/me",
                    "account": "{id}"
                }
            },
            "mcp": {
                "url": "https://strapi-docs.mcp.kapa.ai/",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "docs_sign_in"
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.strapi.io/cms/features/users-permissions/rest-api",
                    "https://docs.strapi.io/cms/features/api-tokens"
                ]
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.strapi.io/cms/ai/docs-mcp-server",
                    "https://strapi-docs.mcp.kapa.ai/.well-known/oauth-protected-resource",
                    "https://mcp.kapa.ai/.well-known/oauth-authorization-server/auth/public"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.strapi_owner_instance_receipt",
                "detail": "Confirm the JWT and expected account on a workspace-owned Strapi instance. Content API tokens use a separate contract."
            },
            {
                "surface": "mcp",
                "needs": "mcp.strapi_owner_consent",
                "detail": "Complete OAuth consent and documentation tool discovery. The instance MCP requires independent qualification."
            }
        ]
    }
};
