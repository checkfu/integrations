export default {
    "format": 1,
    "id": "insightly",
    "name": "Insightly CRM",
    "reference": {
        "domain": "insightly.com",
        "categories": [
            "crm"
        ],
        "settings": [
            {
                "id": "pod",
                "label": "Insightly API pod",
                "placeholder": "na1",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$",
                "help": "Open User Settings and find the API URL beneath the API key. For api.na1.insightly.com, enter na1."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Insightly API key",
                "permissions": "Calls use the Insightly user's existing permissions. A CRM administrator can enable or disable the user's API access.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Copy the API key from User Settings in Insightly CRM."
                    }
                ]
            },
            "mcp_login": {
                "type": "oauth_discovered",
                "label": "Sign in to Insightly CRM MCP",
                "discover": "https://mcp.insightly.com/mcp",
                "registration": "dynamic",
                "permissions": "Access follows the signed-in user's permissions in the selected CRM instance. The server can read, create, and update records within those permissions."
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.{pod}.insightly.com/v3.1",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "basic": {
                                "username": "{key}",
                                "password": ""
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /Users/Me",
                    "response_fields": [
                        "USER_ID"
                    ]
                },
                "actions": [
                    {
                        "name": "list_one_contact",
                        "request": "GET /Contacts?top=1&brief=true",
                        "summary": "Read the top-level properties of at most one visible contact."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.insightly.com/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_login"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://documentation.insightly.com/hc/en-us/articles/51917461499156-Insightly-Web-API",
                    "https://api.insightly.com/v3.1/Help"
                ],
                "quote": "Enter your Insightly API key as the username and leave the password blank."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://api.insightly.com/v3.1/Help",
                    "https://api.na1.insightly.com/v3.1/swagger/docs/v3.1"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://documentation.insightly.com/hc/en-us/articles/53666895075476-What-Is-the-Insightly-CRM-MCP-Server",
                    "https://documentation.insightly.com/hc/en-us/articles/53666894886164-Security-Data-and-Privacy-for-the-Insightly-CRM-MCP-Server",
                    "https://mcp.insightly.com/.well-known/oauth-protected-resource/mcp",
                    "https://login.insightly.com/.well-known/oauth-authorization-server"
                ],
                "quote": "Under OAuth client, select automatic registration, then select Add."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://documentation.insightly.com/hc/en-us/articles/51917542744980-Automation-Workflow-Guide"
                ],
                "quote": "Insightly’s webhooks use Basic authentication, so you can pass base64-encoded usernames and passwords."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.insightly_swagger_import",
                "detail": "The Swagger 2.0 document names a generic host, reuses operation IDs, and models Authorization as an ordinary header on operations. The catalog exposes two explicit reads against the user's pod."
            },
            {
                "surface": "events",
                "needs": "events.basic_auth_delivery",
                "detail": "Professional and Enterprise users add outbound POST callbacks in CRM Workflow Automation. The guide documents Basic authentication and gives no signed request example or subscription registration endpoint."
            }
        ]
    }
};
