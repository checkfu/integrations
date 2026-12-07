export default {
    "format": 1,
    "id": "podio",
    "name": "Podio",
    "reference": {
        "domain": "podio.com",
        "categories": [
            "productivity",
            "project-management"
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Podio user access token",
                "permissions": "Use a user token granted user:read and org:read for the selected organizations.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "Obtain a user access token through the registered Podio app. Podio documents an eight-hour lifetime."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.podio.com",
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "OAuth2 {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /user/status",
                    "account": "{user.user_id}"
                },
                "actions": [
                    {
                        "name": "get_organization",
                        "request": "GET /org/{org_id}",
                        "summary": "Read metadata about the selected organization.",
                        "input": {
                            "org_id": {
                                "type": "integer",
                                "required": true,
                                "description": "Podio organization ID."
                            }
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.podio.com/authentication",
                    "https://developers.podio.com/authentication/scopes",
                    "https://developers.podio.com/authentication/server_side"
                ],
                "quote": "Authorization: OAuth2 ACCESS_TOKEN"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.podio.com/doc/users/get-user-status-22480",
                    "https://developers.podio.com/doc/organizations/get-organization-22383"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://www.progress.com/podio/documentation/using-podio/ai-and-mcp/podio-mcp-server-integration-guide",
                    "https://mcp.podio.com/.well-known/oauth-protected-resource/mcp",
                    "https://mcp.podio.com/.well-known/oauth-authorization-server"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.podio.com/doc/hooks",
                    "https://developers.podio.com/examples/webhooks"
                ]
            }
        },
        "gaps": [
            {
                "surface": "mcp",
                "needs": "mcp.broad_scope_consent",
                "detail": "The beta MCP server at https://mcp.podio.com/mcp advertises global:all and supports writes. Its shared credentials are for evaluation. Qualify production client registration and explicit consent for that broader grant."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.json_token_exchange",
                "detail": "The server-side flow posts JSON to the versioned token endpoint and needs an app-owned callback domain. Validate app registration, consent and refresh before exposing managed sign-in."
            },
            {
                "surface": "events",
                "needs": "events.podio_lifecycle",
                "detail": "Hook activation requires a separate vendor API call with the callback code. Define delivery authentication separately from the setup challenge."
            }
        ]
    }
};
