export default {
    "format": 1,
    "id": "rocket-chat",
    "name": "Rocket.Chat",
    "reference": {
        "domain": "rocket.chat",
        "categories": [
            "messaging",
            "customer-support"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Rocket.Chat workspace host",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentials": {
            "personal_access_token": {
                "type": "secret",
                "label": "Rocket.Chat personal access token",
                "permissions": "Acts as the user who created it and inherits that user's permissions.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true
                    },
                    {
                        "id": "user_id",
                        "label": "User ID",
                        "secret": false
                    }
                ]
            },
            "omnichannel_secret": {
                "type": "secret",
                "label": "Omnichannel webhook secret",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Secret Token",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{host}",
                "accepts": [
                    {
                        "credential": "personal_access_token",
                        "send": {
                            "header": "X-Auth-Token",
                            "value": "{token}",
                            "headers": {
                                "X-User-Id": "{user_id}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /api/v1/me",
                    "expect": {
                        "success": true
                    },
                    "account": "{_id}"
                },
                "actions": [
                    {
                        "name": "get_first_joined_channel",
                        "request": "GET /api/v1/channels.list.joined?count=1",
                        "summary": "Read one channel the signed-in user has joined."
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "omnichannel_secret"
                    }
                ],
                "requires": "The workspace's Omnichannel feature and permission to manage its webhook.",
                "verify": {
                    "type": "token",
                    "header": "X-RocketChat-Livechat-Token"
                },
                "event_type": "{body.type}"
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.rocket.chat/apidocs/authenticate-a-rest-client",
                    "https://developer.rocket.chat/apidocs/authentication-api"
                ],
                "quote": "Send the token as the X-Auth-Token header and your user ID as the X-User-Id header"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.rocket.chat/apidocs/get-profile-information",
                    "https://developer.rocket.chat/apidocs/get-list-of-joined-channels",
                    "https://github.com/RocketChat/Rocket.Chat-Open-API"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.rocket.chat/docs/mcp-server"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.rocket.chat/v1/docs/webhooks",
                    "https://docs.rocket.chat/docs/integrations"
                ],
                "quote": "This token is sent in the request header X-RocketChat-Livechat-Token"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.split_openapi_import",
                "detail": "Rocket.Chat publishes separate OpenAPI documents by resource. Verify import and workspace-specific routing before exposing the full documents."
            },
            {
                "surface": "mcp",
                "needs": "mcp.workspace_entitlement",
                "detail": "The alpha Streamable HTTP endpoint is https://{host}/api/v1/mcp. It needs Rocket.Chat 8.8 or newer, the AI add-on, MCP enabled, and access-mcp permission. Dynamic registration is separately opt-in from 9.0.0. A qualifying workspace is needed to verify the connection."
            },
            {
                "surface": "events",
                "needs": "events.omnichannel_payload_normalization",
                "detail": "Omnichannel callbacks can carry a visitor token in the payload. Establish safe payload normalization and delivery identity before turning this receiver on. Outgoing workspace integrations use a separate contract."
            }
        ]
    }
};
