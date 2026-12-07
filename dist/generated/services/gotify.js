export default {
    "format": 1,
    "id": "gotify",
    "name": "Gotify",
    "reference": {
        "domain": "gotify.net",
        "categories": [
            "communications",
            "messaging"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Gotify hostname",
                "help": "Use the public HTTPS hostname of your Gotify instance on port 443.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentials": {
            "client": {
                "type": "secret",
                "label": "Gotify client token",
                "permissions": "A client token can receive and manage messages belonging to the same user. On Gotify 3 it can also send as that user’s application. Sensitive client or application changes require elevation. Use a dedicated non-admin account.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Client token",
                        "secret": true,
                        "help": "Sign in to your Gotify server and create a client. Use its token for reads."
                    }
                ]
            },
            "application": {
                "type": "secret",
                "label": "Gotify application token",
                "permissions": "The MCP endpoint permits the application to send messages. It grants no read or management permissions.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Application token",
                        "secret": true,
                        "help": "Create an application in the target Gotify instance and save the token shown at creation."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://gotify.net/api-docs",
                "base_url": "https://{host}",
                "accepts": [
                    {
                        "credential": "client",
                        "send": {
                            "header": "X-Gotify-Key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /message?limit=1",
                    "response_fields": [
                        "messages",
                        "paging"
                    ]
                },
                "actions": [
                    {
                        "name": "read_latest_message",
                        "request": "GET /message?limit=1",
                        "summary": "Read at most one recent message visible to the authenticated Gotify client."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://raw.githubusercontent.com/gotify/server/master/docs/spec.json",
                    "https://gotify.net/docs/",
                    "https://gotify.net/docs/migrate-to-3"
                ],
                "quote": "The token can be transmitted in a header named `X-Gotify-Key`"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://gotify.net/api-docs",
                    "https://raw.githubusercontent.com/gotify/server/master/docs/spec.json"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://gotify.net/docs/",
                    "https://raw.githubusercontent.com/gotify/server/master/docs/spec.json"
                ],
                "quote": "Websocket, return newly created messages."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://gotify.net/docs/mcp"
                ],
                "quote": "The endpoint only accepts application tokens."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.swagger_import",
                "detail": "Gotify publishes Swagger 2.0. An OpenAPI 3 description remains unverified."
            },
            {
                "surface": "events",
                "needs": "events.gotify_websocket",
                "detail": "Gotify delivers live messages to a client over GET /stream over a persistent socket. A documented signed inbound webhook remains unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.gotify_instance",
                "detail": "Gotify provides Streamable HTTP at the deployment-specific /mcp path. It offers a send_message action using a Gotify application token. A working owner deployment remains to be verified."
            }
        ]
    }
};
