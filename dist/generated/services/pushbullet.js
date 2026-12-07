export default {
    "format": 1,
    "id": "pushbullet",
    "name": "Pushbullet",
    "reference": {
        "domain": "pushbullet.com",
        "categories": [
            "messaging"
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Pushbullet access token",
                "permissions": "The token has full access to its Pushbullet account. The credential check and subscription action use read endpoints.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "Find the token in your Pushbullet Account Settings."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.pushbullet.com/v2",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Access-Token",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /users/me",
                    "account": "{iden}"
                },
                "actions": [
                    {
                        "name": "list_channel_subscriptions",
                        "request": "GET /subscriptions?active=true&limit=5",
                        "summary": "Read up to five active channel subscriptions for the current user."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.pushbullet.com/"
                ],
                "quote": "Access-Token: <your_access_token_here>"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.pushbullet.com/"
                ]
            },
            "oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.pushbullet.com/"
                ],
                "quote": "https://api.pushbullet.com/oauth2/token"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.pushbullet.com/"
                ],
                "quote": "wss://stream.pushbullet.com/websocket/<your_access_token_here>"
            },
            "limits": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.pushbullet.com/"
                ],
                "quote": "Free accounts (without a Pro subscription) are limited to 500 pushes per month."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.oauth_json_exchange",
                "detail": "The vendor documents a JSON authorization-code token exchange. This definition uses the documented personal access token header."
            },
            {
                "surface": "api",
                "needs": "api.openapi_description",
                "detail": "The vendor publishes the REST reference and examples. A first-party OpenAPI document remains unverified."
            },
            {
                "surface": "events",
                "needs": "events.websocket_client",
                "detail": "Pushbullet delivers realtime notifications over a WSS connection authenticated by an access token in the path. Normal pushes generate tickles, and clients can use modified_after to sync changed REST objects. A verifiable HTTP webhook remains unqualified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.vendor_endpoint",
                "detail": "A first-party Pushbullet MCP endpoint remains unverified."
            }
        ]
    }
};
