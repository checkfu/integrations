export default {
    "format": 1,
    "id": "freshservice",
    "name": "Freshservice",
    "reference": {
        "domain": "freshservice.com",
        "categories": [
            "it-service-management",
            "customer-support"
        ],
        "settings": [
            {
                "id": "subdomain",
                "label": "Freshservice subdomain",
                "placeholder": "acme",
                "pattern": "^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$",
                "help": "Enter the first label of your original Freshservice hostname. For acme.freshservice.com, enter acme."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Freshservice API key",
                "permissions": "API requests inherit the agent or integration user's permissions. Use an identity with permission to view only the intended tickets and workspaces.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Copy an agent's API key from Profile Settings. For a dedicated integration user, an administrator can configure workspace access and copy the key under Global Settings, User Management, Integration Users."
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Freshservice",
                "discover": "https://{subdomain}.freshservice.com/mcp",
                "registration": "dynamic",
                "permissions": "Available on Growth, Pro, and Enterprise. MCP tools use the signed-in role and the server configuration selected by an administrator. Enabled tools can read or write the account.",
                "client": {
                    "setup": [
                        "Use a Freshworks Developer account. Ask your organization administrator to provision one if needed.",
                        "In Freshservice, open Admin Settings, MCP, MCP Details and confirm the server URL and enabled tools."
                    ]
                }
            },
            "mcp_agent_key": {
                "type": "secret",
                "label": "Freshservice individual agent API key",
                "permissions": "For agents using clients without OAuth. Requesters use OAuth.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Individual API key",
                        "secret": true,
                        "help": "Copy your own Freshservice agent API key from Profile Settings."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://api.freshservice.com/v2/",
                "base_url": "https://{subdomain}.freshservice.com/api/v2",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "basic": {
                                "username": "{key}",
                                "password": "X"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /tickets?per_page=1&page=1",
                    "response_fields": [
                        "tickets"
                    ]
                },
                "actions": [
                    {
                        "name": "get_ticket",
                        "request": "GET /tickets/{ticket_id}",
                        "summary": "Read one ticket by its numeric ID without requesting expanded resources.",
                        "input": {
                            "ticket_id": {
                                "type": "integer",
                                "required": true,
                                "description": "Numeric ID of the ticket."
                            }
                        }
                    }
                ]
            },
            "mcp": {
                "url": "https://{subdomain}.freshservice.com/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    },
                    {
                        "credential": "mcp_agent_key",
                        "send": {
                            "header": "Authorization",
                            "value": "{key}"
                        }
                    }
                ]
            }
        },
        "sources": {
            "settings": {
                "read": "2026-12-07",
                "from": [
                    "https://api.freshservice.com/v2/"
                ]
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://api.freshservice.com/v2/",
                    "https://support.freshservice.com/support/solutions/articles/50000000306-where-do-i-find-my-api-key-"
                ],
                "quote": "-u api_key:X"
            },
            "integration_users": {
                "read": "2026-12-07",
                "from": [
                    "https://support.freshservice.com/support/solutions/articles/50000014413"
                ],
                "quote": "Permissions are limited to Workspace or Account-wide roles."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://api.freshservice.com/v2/"
                ],
                "quote": "This can be adjusted by adding the per_page parameter to the query string."
            },
            "api_oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.freshworks.com/docs/app-sdk/v3.0/service_ticket/oauth-implementation-in-apps/oauth-in-external-apps/",
                    "https://api.freshservice.com/v2/"
                ],
                "quote": "fws-dname.com is your Freshworks org URL."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://support.freshservice.com/support/solutions/articles/50000012678",
                    "https://support.freshservice.com/support/solutions/articles/50000014410-freshworks-mcp-security"
                ],
                "quote": "Currently, custom domains are not supported for MCP endpoints."
            },
            "mcp_oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://support.freshservice.com/support/solutions/articles/50000014409-mcp-integration-frequently-asked-questions-faqs-"
                ],
                "quote": "OAuth 2.0 with Dynamic Client Registration (DCR)"
            },
            "mcp_api_key": {
                "read": "2026-12-07",
                "from": [
                    "https://support.freshservice.com/support/solutions/articles/50000014409-mcp-integration-frequently-asked-questions-faqs-",
                    "https://support.freshservice.com/support/solutions/articles/50000012678"
                ],
                "quote": "API key authentication is available only for agents who use AI tools that don't support OAuth."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://support.freshservice.com/support/solutions/articles/157143-using-webhooks-with-the-workflow-automator",
                    "https://support.freshservice.com/support/solutions/articles/50000011845-manage-workflows-for-service-desk"
                ],
                "quote": "You can use either a Username/Password or an API key for authentication."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.freshservice_live_key",
                "detail": "The credential check requests only the first page of one ticket under the authenticated identity's default ticket-list scope. An empty ticket array is valid. The response supplies no account identifier. Live credential acceptance remains unverified."
            },
            {
                "surface": "api",
                "needs": "api.freshservice_oauth_app",
                "detail": "External REST OAuth apps can request freshservice.tickets.view. The Freshworks guide uses the organization URL and shows different authorize and token path prefixes in its prose and samples. OAuth client registration and the owner organization's endpoints remain unverified."
            },
            {
                "surface": "api",
                "needs": "api.freshservice_openapi_document",
                "detail": "The catalog uses the vendor's HTML REST v2 reference. A first-party downloadable OpenAPI document remains unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.freshservice_tenant_discovery",
                "detail": "Freshservice documents HTTP MCP on the tenant's freshservice.com hostname with /mcp as the base example. The catalog uses the vendor's documented tenant /mcp endpoint. Confirm the URL in Admin Settings, MCP, MCP Details and enter it manually if your named configuration uses a different route. Tenant discovery, consent and a scoped tool call are unverified."
            },
            {
                "surface": "events",
                "needs": "events.freshservice_delivery_proof",
                "detail": "Configure and activate a Trigger Webhook action in Workflow Automator with a callback URL, event conditions and a payload. Callback authentication can use a username and password or a configured API key. A signed request fixture, body-signature protocol, and public webhook registration API remain unverified."
            }
        ]
    }
};
