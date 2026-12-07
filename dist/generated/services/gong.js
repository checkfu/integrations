export default {
    "format": 1,
    "id": "gong",
    "name": "Gong",
    "reference": {
        "domain": "gong.io",
        "categories": [
            "sales"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.gong.io/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "actions",
                "base_url": "https://{host}",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "basic": {
                                "username": "{access_key}",
                                "password": "{access_key_secret}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /v2/users"
                },
                "actions": [
                    {
                        "name": "list_users",
                        "request": "GET /v2/users",
                        "summary": "List the company's Gong users, including inactive users, up to 100 per response.",
                        "input": {
                            "cursor": {
                                "type": "string",
                                "description": "The `records.cursor` value from the previous response. Provide it to get the next page of results."
                            },
                            "includeAvatars": {
                                "type": "boolean",
                                "description": "Set to true to return avatars."
                            }
                        }
                    }
                ]
            }
        },
        "settings": [
            {
                "id": "host",
                "label": "Gong API host",
                "placeholder": "company-17.api.gong.io",
                "help": "The host of your company's API base address, shown in Gong at https://app.gong.io/company/api-authentication?currentTab=MY_API_TAB (a technical administrator can open it). If the base URL is https://company-17.api.gong.io, enter company-17.api.gong.io.",
                "host": {
                    "suffixes": [
                        "api.gong.io"
                    ]
                }
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Gong API access key",
                "permissions": "Full use of the Gong API for the company that issued the key, as the key's creator granted it; Gong says API keys are not limited by scope. Used for the API only, not the MCP server.",
                "two_secrets": {
                    "fields": [
                        "access_key",
                        "access_key_secret"
                    ],
                    "reason": "Gong sends the Access Key and the Access Key Secret, joined by a colon and Base64-encoded, in an HTTP Basic Authorization header.",
                    "join": "basic_pair"
                },
                "fields": [
                    {
                        "id": "access_key",
                        "label": "Access Key",
                        "secret": true,
                        "help": "Created by a technical administrator at https://app.gong.io/company/api with \"Create\"."
                    },
                    {
                        "id": "access_key_secret",
                        "label": "Access Key Secret",
                        "secret": true,
                        "help": "Shown with the Access Key when it is created; copy both then."
                    }
                ]
            },
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Gong",
                "permissions": "Lets the agent use the Gong MCP server as the person who signs in: find calls, read call transcripts and get AI-generated insights about accounts, deals and contacts. Gong says the server is read-only. With personal access it sees only what that person may view in Gong; with shared access it sees all the company's Gong data, through fewer tools.",
                "discover": "https://mcp.gong.io/mcp"
            }
        },
        "sources": {
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://help.gong.io/docs/create-an-integration-to-connect-to-the-mcp-server",
                    "https://help.gong.io/docs/about-gong-mcp-server",
                    "https://mcp.gong.io/.well-known/oauth-protected-resource/mcp"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://help.gong.io/docs/about-gong-mcp-server"
                ]
            },
            "api": {
                "read": "2026-11-30",
                "from": [
                    "https://help.gong.io/apidocs/introduction",
                    "https://help.gong.io/apidocs/list-all-users",
                    "https://help.gong.io/docs/receive-access-to-the-api",
                    "https://help.gong.io/docs/create-an-app-for-gong"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://help.gong.io/docs/introduction-to-automation-rules",
                    "https://help.gong.io/docs/create-a-webhook-rule",
                    "https://help.gong.io/docs/prepare-your-receiving-application-to-receive-a-webhook-jwt-header",
                    "https://help.gong.io/docs/payload-sent-to-webhooks"
                ]
            }
        }
    }
};
