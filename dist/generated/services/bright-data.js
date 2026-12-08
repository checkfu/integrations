export default {
    "format": 1,
    "id": "bright-data",
    "name": "Bright Data",
    "reference": {
        "domain": "brightdata.com",
        "categories": [
            "infrastructure"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Bright Data API key",
                "permissions": "Bright Data can grant API keys different permissions by user. The catalog reads the active zone names and types available to the key.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Bright Data API key",
                        "secret": true,
                        "help": "Use a suitably scoped API key from the Bright Data account settings."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.brightdata.com/api-reference/account-management-api/Get_active_Zones.md",
                "base_url": "https://api.brightdata.com",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /zone/get_active_zones"
                },
                "actions": [
                    {
                        "name": "list_active_zones",
                        "request": "GET /zone/get_active_zones",
                        "summary": "Read the documented names and types of active Bright Data zones accessible to this key."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.brightdata.com/api-reference/authentication.md"
                ],
                "quote": "You can create additional API keys for different users and with different permissions."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.brightdata.com/api-reference/account-management-api/Get_active_Zones.md"
                ],
                "quote": "Return all active zones"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.brightdata.com/products/mcp-server/overview.md",
                    "https://docs.brightdata.com/llms.txt"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.bright_data_owner_active_zones_receipt",
                "detail": "An empty array meets the documented list response shape. An owner token and a positive zone listing remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.bright_data_credential_safe_remote_setup",
                "detail": "The hosted setup shows the API key in a URL query parameter. The catalog keeps bearer keys in request headers and has no preset for that remote URL."
            }
        ]
    }
};
