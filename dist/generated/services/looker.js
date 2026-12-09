export default {
    "format": 1,
    "id": "looker",
    "name": "Looker",
    "reference": {
        "domain": "looker.com",
        "categories": [
            "analytics"
        ],
        "settings": [
            {
                "id": "endpoint",
                "label": "Hosted Looker API hostname",
                "host": {
                    "suffixes": [
                        "looker.com",
                        "looker.app"
                    ]
                },
                "pattern": "^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+looker\\.(?:com|app)$",
                "placeholder": "fixture.looker.app",
                "help": "In the Looker instance, find the API host URL and copy only its hostname. This setup uses HTTPS on the default port."
            }
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Short-lived Looker API access token",
                "permissions": "The token has the permissions of the Looker user that owns its API key. The connection check requests only that user's ID.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "Use the access token returned by your instance's Looker API login. Exchange a minimal-permission user's client ID and secret in the request body."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{endpoint}/api/4.0",
                "url": "https://docs.cloud.google.com/looker/docs/reference/looker-api/latest/methods/User/me",
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "token {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /user?fields=id",
                    "account": "{id}",
                    "examples": [
                        {
                            "credential": "access_token",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://fixture.looker.app/api/4.0/user?fields=id"
                            },
                            "auth_headers": {
                                "Authorization": "token fixture"
                            },
                            "response": {
                                "body": {
                                    "id": "123"
                                },
                                "account": "123"
                            },
                            "settings": {
                                "endpoint": "fixture.looker.app"
                            },
                            "refused_responses": [
                                {
                                    "id": null
                                }
                            ],
                            "rejected_settings": [
                                {
                                    "setting": "endpoint",
                                    "value": "fixture.looker.app.other.example"
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_current_user_id",
                        "request": "GET /user?fields=id",
                        "response_media_type": "application/json",
                        "summary": "Get the current Looker API user's ID."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.cloud.google.com/looker/docs/api-auth",
                    "https://docs.cloud.google.com/looker/docs/reference/looker-api/latest/methods/ApiAuth/login"
                ],
                "quote": "must be included exactly as shown"
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.cloud.google.com/looker/docs/reference/looker-api/latest/methods/User/me",
                    "https://docs.cloud.google.com/looker/docs/api-troubleshooting",
                    "https://docs.cloud.google.com/looker/docs/best-practices/how-to-change-the-looker-instance-url",
                    "https://docs.cloud.google.com/looker/docs/admin-panel-general-settings"
                ],
                "quote": "the user account currently calling the API"
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.cloud.google.com/looker/docs/2612/mcp"
                ],
                "quote": "Dynamic Client Registration is not supported in the preview."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.looker_hosted_owner_and_managed_login",
                "detail": "The check uses an already exchanged access token and fixes the field projection to ID. Verify the response on an owned hosted instance. The hosted login exchange, custom domains, nonstandard API ports and customer-hosted instances need separate qualification."
            },
            {
                "surface": "mcp",
                "needs": "mcp.looker_preregistered_owner_and_tool_allowlist",
                "detail": "Managed preview runs at the hosted instance's /mcp endpoint. The instance admin manually registers each OAuth client and enables tools; all tools start disabled. Fine-grained OAuth scopes are unavailable in preview. Access follows the global tool allowlist and the user's permissions. Verify discovery, a registered callback, consent and a minimal tool allowlist on an eligible instance."
            }
        ]
    }
};
