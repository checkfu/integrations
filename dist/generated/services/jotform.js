export default {
    "format": 1,
    "id": "jotform",
    "name": "Jotform",
    "reference": {
        "domain": "jotform.com",
        "categories": [
            "forms"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.jotform.com",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Jotform",
                "permissions": "What you approve on Jotform's consent screen: access to your forms and submissions for the assistant you connect, governed by scopes. Protected health information is reachable only on a HIPAA-enabled plan, and only when the scopes granted include it. You can review or end each connection in your account under Connected Apps, Jotform MCP, Clients.",
                "discover": "https://mcp.jotform.com"
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.jotform.com",
                    "https://www.jotform.com/resources/",
                    "https://www.jotform.com/terms/",
                    "https://www.jotform.com/developers/",
                    "https://www.jotform.com/help/",
                    "https://api.jotform.com/docs/",
                    "https://status.jotform.com/",
                    "https://www.jotform.com/pricing/",
                    "https://www.jotform.com/contact/"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://www.jotform.com/developers/mcp/?format=md",
                    "https://api.jotform.com/mcp/documentation/servers/default"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://www.jotform.com/developers/mcp/?format=md"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://api.jotform.com/docs/",
                    "https://www.jotform.com/help/245-how-to-send-submission-data-via-a-webhook/"
                ]
            }
        }
    }
};
