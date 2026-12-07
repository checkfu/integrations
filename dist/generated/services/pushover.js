export default {
    "format": 1,
    "id": "pushover",
    "name": "Pushover",
    "reference": {
        "domain": "pushover.net",
        "categories": [
            "messaging"
        ],
        "credentials": {
            "app_token": {
                "type": "secret",
                "label": "Pushover application API token",
                "permissions": "The token can read message limits for the associated account and send notifications when a valid recipient key is supplied.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Application API token",
                        "secret": true,
                        "help": "Register an application in the Pushover dashboard and copy its API token."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "body": "form",
                "url": "https://pushover.net/api"
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://pushover.net/api"
                ],
                "quote": "Include an application's token as the token parameter."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://pushover.net/api",
                    "https://pushover.net/api/receipts"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://pushover.net/api/receipts",
                    "https://blog.pushover.net/posts/2026/2/webhooks"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://pushover.net/api/client"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.query_credential",
                "detail": "GET /1/apps/limits.json places the application token in the query string. The API credential contract does not yet support attaching this parameter at send time."
            },
            {
                "surface": "api",
                "needs": "api.form_credential",
                "detail": "POST /1/users/validate.json requires both an application token and a user or group key in the request body. These are separate credentials."
            },
            {
                "surface": "api",
                "needs": "api.vendor_openapi",
                "detail": "Pushover provides human-readable endpoint documentation. A first-party OpenAPI document remains unverified."
            },
            {
                "surface": "events",
                "needs": "events.receipt_proof",
                "detail": "Acknowledgement callbacks for individual emergency receipts include the receipt identifier, user key, and device. The vendor describes no callback signature. Pushover's webhook receivers instead turn incoming JSON into notifications."
            },
            {
                "surface": "mcp",
                "needs": "mcp.vendor_endpoint",
                "detail": "Pushover documents a device client API. A first-party MCP endpoint remains unverified."
            }
        ]
    }
};
