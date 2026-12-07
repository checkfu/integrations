export default {
    "format": 1,
    "id": "freshsales",
    "name": "Freshsales",
    "reference": {
        "domain": "freshworks.com",
        "categories": [
            "crm",
            "sales"
        ],
        "settings": [
            {
                "id": "crm_host",
                "label": "Freshsales CRM hostname",
                "placeholder": "your-company.myfreshworks.com",
                "help": "Enter the hostname from the Bundle alias shown under Profile Settings, then API Settings. This setup covers the documented /crm/sales bundle and accepts myfreshworks.com and freshworks.com tenant hostnames.",
                "host": {
                    "suffixes": [
                        "myfreshworks.com",
                        "freshworks.com"
                    ]
                },
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.(?:myfreshworks|freshworks)\\.com$"
            }
        ],
        "credentials": {
            "user_key": {
                "type": "secret",
                "label": "Freshsales user API key",
                "permissions": "Uses the Freshsales user's permissions and record scope. The check and action need deal view access within the selected CRM account.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Freshsales API key",
                        "secret": true,
                        "help": "Open your profile picture, Profile Settings, then API Settings. Copy Your API key and use the Bundle alias shown beneath it to select the corresponding CRM hostname."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{settings.crm_host}/crm/sales/api",
                "accepts": [
                    {
                        "credential": "user_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Token token={token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /deals/filters",
                    "expect": {
                        "filters.0.model_class_name": "Deal"
                    },
                    "response_fields": [
                        "filters.0.id"
                    ]
                },
                "actions": [
                    {
                        "name": "get_deal",
                        "request": "GET /deals/{deal_id}",
                        "summary": "Retrieve one Freshsales deal by its numeric ID.",
                        "input": {
                            "deal_id": {
                                "type": "integer",
                                "in": "path",
                                "required": true,
                                "description": "The numeric ID of the deal to retrieve."
                            }
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.freshworks.com/crm/api/#api-authentication",
                    "https://crmsupport.freshworks.com/support/solutions/articles/50000002503-how-to-find-my-api-key-"
                ],
                "quote": "Authorization: Token token="
            },
            "permissions": {
                "read": "2026-12-07",
                "from": [
                    "https://crmsupport.freshworks.com/support/solutions/articles/50000002412-how-to-configure-roles-and-manage-user-permissions-"
                ],
                "quote": "Scope is defined as the subset of records that the user can access inside the system."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.freshworks.com/crm/api/#list_all_deals",
                    "https://developers.freshworks.com/crm/api/#view_a_deal",
                    "https://developers.freshworks.com/crm/"
                ]
            },
            "oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.freshworks.com/docs/app-sdk/v3.0/lead/oauth-implementation-in-apps/oauth-in-external-apps/"
                ],
                "quote": "The format of the token will be the base64 encoding of client_id:client_secret."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://crmsupport.freshworks.com/support/solutions/articles/50000002418-how-to-use-workflows-with-webhooks-",
                    "https://crmsupport.freshworks.com/support/solutions/articles/50000002143-how-to-configure-a-workflow-"
                ],
                "quote": "A custom header has to be entered as a header-value pair"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.freshworks.com/docs/agentic-dev-tools/mcp-server/",
                    "https://crmsupport.freshworks.com/support/solutions/articles/50000014407-mcp-integration-frequently-asked-questions-faq-"
                ],
                "quote": "The Freshworks Developer MCP server provides a standardized interface for managing the app lifecycle and submissions."
            }
        },
        "gaps": [
            {
                "surface": "settings",
                "needs": "api.alternate_bundle_alias",
                "detail": "This definition uses the documented /crm/sales alias path. A different alias path or a Freshsales Classic deployment needs its own verified route."
            },
            {
                "surface": "api",
                "needs": "api.authenticated_identity",
                "detail": "The credential check verifies access to deal view metadata when a filter is visible. The response identifies filters, so a user or tenant identity cannot be derived from it."
            },
            {
                "surface": "api",
                "needs": "api.first_party_openapi",
                "detail": "The Freshsales developer portal publishes a REST reference and code examples. A first-party importable OpenAPI document remains unverified."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.organization_endpoints_and_scopes",
                "detail": "Freshworks documents an external-app authorization-code flow on its organization URL. Its examples use /org/oauth/v2 paths and the prose uses /oauth/v2 paths. A registered-app round trip and the read scopes for this integration remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.vendor_delivery_fixture",
                "detail": "Freshsales can send a user-configured JSON POST as a workflow action and supports optional receiver credentials or static custom headers. A static header can prove possession of a shared value. A vendor fixture for qualified verification and a signed standard event envelope remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.registration_api",
                "detail": "The vendor documents configuring and testing the callback in a workflow. A REST lifecycle for creating and removing these workflow callbacks remains unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.freshsales_tenant_endpoint",
                "detail": "Freshworks' Developer MCP is for app development and submission. The MCP FAQ on the CRM support portal applies to Freshdesk products. A Freshsales CRM tenant endpoint remains unverified."
            }
        ]
    }
};
