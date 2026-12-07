export default {
    "format": 1,
    "id": "google-ads",
    "name": "Google Ads",
    "reference": {
        "domain": "ads.google.com",
        "categories": [
            "marketing",
            "analytics"
        ],
        "credentials": {
            "google_oauth": {
                "type": "oauth",
                "label": "Sign in to Google Ads",
                "authorization_url": "https://accounts.google.com/o/oauth2/v2/auth",
                "token_url": "https://oauth2.googleapis.com/token",
                "client_auth": "client_secret_post",
                "authorization_params": {
                    "access_type": "offline"
                },
                "scopes": [
                    "https://www.googleapis.com/auth/adwords"
                ],
                "permissions": "Acts within the signed-in person's Google Ads account roles. The scope allows reads and writes where those roles permit.",
                "client": {
                    "setup": [
                        "Enable the Google Ads API and create a Web application OAuth client in the Google Cloud project.",
                        "Check that the project has access to the intended test or production accounts.",
                        "Register this authorized redirect URI: {redirect_url}"
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://googleads.googleapis.com",
                "accepts": [
                    {
                        "credential": "google_oauth",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v26/customers:listAccessibleCustomers",
                    "response_fields": [
                        "resourceNames"
                    ]
                },
                "actions": [
                    {
                        "name": "list_accessible_customers",
                        "request": "GET /v26/customers:listAccessibleCustomers",
                        "summary": "List customer resource names directly accessible to the signed-in person."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/google-ads/api/docs/oauth/internals",
                    "https://developers.google.com/google-ads/api/docs/api-policy/developer-token",
                    "https://developers.google.com/google-ads/api/docs/oauth/access-model"
                ],
                "quote": "pass the access token through the HTTP header"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/google-ads/api/reference/rpc/v26/CustomerService/ListAccessibleCustomers",
                    "https://developers.google.com/google-ads/api/reference/rpc/v26/ListAccessibleCustomersResponse"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/google-ads/api/docs/developer-toolkit/mcp-server"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.checked_empty_customers",
                "detail": "The access check requires the documented resourceNames field. An empty protobuf list can omit that field."
            },
            {
                "surface": "mcp",
                "needs": "mcp.owner_deployed",
                "detail": "The vendor's MCP server runs locally with application credentials or on the owner's Cloud Run service. Its hosted address is specific to that deployment."
            }
        ]
    }
};
