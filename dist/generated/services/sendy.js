export default {
    "format": 1,
    "id": "sendy",
    "name": "Sendy",
    "reference": {
        "domain": "sendy.co",
        "categories": [
            "email",
            "marketing"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Sendy API key",
                "permissions": "The key can authenticate campaign and subscriber operations at the Sendy installation that issued it.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Copy the API key from Settings in your Sendy installation."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://sendy.co/api"
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://sendy.co/api"
                ],
                "quote": "your API key, available in Settings."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://sendy.co/get-started",
                    "https://sendy.co/",
                    "https://sendy.co/get-updated"
                ]
            },
            "hosting": {
                "read": "2026-12-07",
                "from": [
                    "https://sendy.co/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.sendy_form_key",
                "detail": "Sendy documents a POST to the installation's /api/subscribers/active-subscriber-count.php with the list ID and api_key as body fields. Authenticated transport for body credentials remains unqualified."
            },
            {
                "surface": "events",
                "needs": "events.sendy_delivery_proof",
                "detail": "Sendy's Rules & Webhooks feature can trigger outbound callbacks. Amazon SNS separately handles bounce and complaint notifications. The outbound payload authentication, programmatic registration, and vendor delivery fixture remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.sendy_vendor_endpoint",
                "detail": "A first-party hosted MCP endpoint remains unverified."
            }
        ]
    }
};
