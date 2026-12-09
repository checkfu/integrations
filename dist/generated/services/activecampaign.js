export default {
    "format": 1,
    "id": "activecampaign",
    "name": "ActiveCampaign",
    "reference": {
        "domain": "activecampaign.com",
        "categories": [
            "crm",
            "email",
            "marketing"
        ],
        "settings": [
            {
                "id": "api_host",
                "label": "ActiveCampaign API host",
                "placeholder": "youraccount.api-us1.com",
                "help": "Copy the API URL from Settings → Developer and enter its hostname without https:// or a path. Use the host shown for your account.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "ActiveCampaign API key",
                "permissions": "The key belongs to one ActiveCampaign user and can read or change data according to that user's account permissions.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Copy the API key shown with the API URL in Settings → Developer."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "openapi",
                "description": "https://developers.activecampaign.com/openapi/v3.json",
                "document_operations": [
                    "retrieve_all_tags"
                ],
                "base_url": "https://{api_host}/api/3",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Api-Token",
                            "value": "{key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /users/me",
                    "account": "{user.id}"
                },
                "actions": [
                    {
                        "name": "list_one_contact_tag",
                        "request": "GET /tags?limit=1",
                        "summary": "Read at most one contact tag definition and its subscriber count."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.activecampaign.com/reference/authentication",
                    "https://help.activecampaign.com/hc/en-us/articles/207317590-Getting-started-with-the-API",
                    "https://help.activecampaign.com/hc/en-us/articles/115000090164-Set-user-permissions-in-ActiveCampaign"
                ],
                "quote": "The API key should be provided as an HTTP header named Api-Token."
            },
            "settings": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.activecampaign.com/reference/url"
                ],
                "quote": "The Base URL in the \"Developer\" tab will always be the source of truth for that user."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.activecampaign.com/reference/get-user-loggedin",
                    "https://developers.activecampaign.com/reference/retrieve-all-tags",
                    "https://developers.activecampaign.com/openapi/v3.json"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://help.activecampaign.com/hc/en-us/articles/22566179229596-Get-started-with-the-ActiveCampaign-MCP-Server",
                    "https://developers.activecampaign.com/page/mcp-available-tools"
                ],
                "quote": "Copy your Remote MCP URL. This URL is unique to your account."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.activecampaign.com/reference/webhooks",
                    "https://developers.activecampaign.com/reference/create-webhook",
                    "https://developers.activecampaign.com/reference/delete-webhook",
                    "https://developers.activecampaign.com/page/webhooks"
                ],
                "quote": "used as a secret to generate an HMAC-SHA256 signature from the webhook request body"
            }
        },
        "gaps": [
            {
                "surface": "mcp",
                "needs": "mcp.account_endpoint",
                "detail": "The official remote MCP URL is unique to the account and is issued in Settings → Developer. Its tool set includes writes."
            },
            {
                "surface": "events",
                "needs": "events.signed_delivery_fixture",
                "detail": "POST /api/3/webhooks accepts an optional signing header configured with is_signature. The public registration example documents its secret and header name. Qualifying deliveries requires the digest encoding and an exact vendor-signed delivery fixture. The separate Automation Webhook action sends a configured static authorization header."
            }
        ]
    }
};
