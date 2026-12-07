export default {
    "format": 1,
    "id": "campaign-monitor",
    "name": "Campaign Monitor",
    "reference": {
        "domain": "campaignmonitor.com",
        "categories": [
            "email"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Campaign Monitor account API key",
                "permissions": "The key grants API access to the Campaign Monitor account. The credential check and stats action read only the selected list.",
                "fields": [
                    {
                        "id": "api_key",
                        "label": "API key",
                        "secret": true,
                        "help": "Find the key under API keys in your Campaign Monitor account settings."
                    }
                ]
            }
        },
        "settings": [
            {
                "id": "list_id",
                "label": "Subscriber list ID",
                "help": "The ID of the subscriber list to check and read statistics for."
            }
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.createsend.com/api/v3.3",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "basic": {
                                "username": "{api_key}",
                                "password": ""
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /lists/{list_id}.json",
                    "account": "{ListID}"
                },
                "actions": [
                    {
                        "name": "get_list_stats",
                        "request": "GET /lists/{list_id}/stats.json",
                        "summary": "Read aggregate subscriber, unsubscribe, deletion, and bounce counts for the configured list."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://www.campaignmonitor.com/api/v3-3/getting-started/"
                ],
                "quote": "you provide your API key as the username and the password portion can be blank or a dummy value"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://www.campaignmonitor.com/api/v3-3/lists/"
                ]
            },
            "openapi": {
                "read": "2026-12-07",
                "from": [
                    "https://www.campaignmonitor.com/api/",
                    "https://www.campaignmonitor.com/api/v3-3/wrappers/"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://www.campaignmonitor.com/api/v3-3/lists/#creating-a-webhook",
                    "https://www.campaignmonitor.com/api/v3-3/webhooks/"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://help.campaignmonitor.com/s/article/connecting-an-ai-assistant-to-campaign-monitor"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.openapi_description",
                "detail": "The vendor publishes REST reference pages and client libraries. A vendor OpenAPI document remains unverified."
            },
            {
                "surface": "events",
                "needs": "events.delivery_authentication",
                "detail": "List webhooks support Subscribe, Deactivate, and Update callbacks. The vendor documents registration and payloads, with delivery authentication unspecified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.client_registration",
                "detail": "An administrator enables MCP under API & Integrations. The endpoint is https://{account_subdomain}.createsend.com/mcp. The guide documents Claude, browser approval, and Account admin or Full access roles. Client registration metadata remains unverified."
            }
        ]
    }
};
