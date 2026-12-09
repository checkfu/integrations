export default {
    "format": 1,
    "id": "snapchat-ads",
    "name": "Snapchat Ads",
    "reference": {
        "domain": "snapchat.com",
        "categories": [
            "marketing"
        ],
        "credentials": {
            "marketing_token": {
                "type": "secret",
                "label": "Snapchat Marketing OAuth access token",
                "permissions": "Acts in the organizations and ad accounts granted to the user who authorized the Marketing API application.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Marketing OAuth access token",
                        "secret": true,
                        "help": "Obtain a fresh access token from an authorized Marketing API application using the snapchat-marketing-api scope."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://www.developers.snap.com/marketing-api/Ads-API/organizations",
                "base_url": "https://adsapi.snapchat.com/v1",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "marketing_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /me/organizations",
                    "response_fields": [
                        "organizations"
                    ],
                    "expect": {
                        "request_status": "success"
                    }
                },
                "actions": [
                    {
                        "name": "list_organizations",
                        "request": "GET /me/organizations",
                        "summary": "List organizations the authorized Snapchat Marketing API user can access.",
                        "response_media_type": "application/json"
                    }
                ]
            }
        },
        "sources": {
            "key": {
                "read": "2026-12-08",
                "from": [
                    "https://www.developers.snap.com/marketing-api/Ads-API/authentication"
                ]
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://www.developers.snap.com/marketing-api/Ads-API/organizations"
                ],
                "quote": "Get All Organizations"
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.snap.com/marketing-api/Ads-MCP/Introduction",
                    "https://developers.snap.com/marketing-api/Ads-MCP/connect-an-agent",
                    "https://mcp.snapchat.com/.well-known/oauth-protected-resource/ads",
                    "https://mcp.snapchat.com/.well-known/oauth-authorization-server/ads"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.snapchat_ads_owner_organizations",
                "detail": "Verify the authorized organization response with an owner-approved Marketing API application and current token."
            },
            {
                "surface": "mcp",
                "needs": "mcp.snapchat_ads_registered_client",
                "detail": "Snap permits only its allowlisted agent client IDs and their registered callbacks. An additional agent needs a vendor-approved client and organization approval."
            }
        ]
    }
};
