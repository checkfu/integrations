export default {
    "format": 1,
    "id": "miro",
    "name": "Miro",
    "reference": {
        "domain": "miro.com",
        "categories": [
            "whiteboards"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.miro.com/",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/miroapp/api-clients/main/packages/generator/spec.json",
                "document_operations": [
                    "listUsers"
                ],
                "base_url": "https://api.miro.com",
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v1/oauth-token",
                    "account": "{user.name}"
                }
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Miro",
                "permissions": "The boards the signed-in person can open in the team they choose during sign-in. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://mcp.miro.com/",
                "registration": "dynamic"
            },
            "access_token": {
                "type": "secret",
                "label": "Access token",
                "permissions": "The boards and teams the token's app was installed on, limited to the scopes ticked on that app in Miro (for example boards:read and boards:write).",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "In Miro open Settings, then Your apps, choose your app, and use Install app and get OAuth token at the bottom of the app settings page."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://miro.com/",
                    "https://miro.com/pricing/",
                    "https://miro.com/legal/terms-of-service/",
                    "https://developers.miro.com/llms.txt",
                    "https://developers.miro.com/docs/introduction",
                    "https://status.miro.com/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.miro.com/docs/connecting-to-miro-mcp",
                    "https://developers.miro.com/docs/miro-mcp",
                    "https://developers.miro.com/docs/rest-api-build-your-first-hello-world-app",
                    "https://developers.miro.com/reference/exchange-authorization-code-with-access-token.md",
                    "https://raw.githubusercontent.com/miroapp/api-clients/main/packages/generator/spec.json"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.miro.com/docs/connecting-to-miro-mcp",
                    "https://developers.miro.com/docs/miro-mcp"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.miro.com/reference/get-access-token-context.md",
                    "https://developers.miro.com/reference/overview.md",
                    "https://raw.githubusercontent.com/miroapp/api-clients/main/packages/generator/spec.json"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.miro.com/changelog/removed-experimental-webhooks-support",
                    "https://developers.miro.com/docs/set-up-a-test-endpoint-for-webhooks"
                ]
            }
        }
    }
};
