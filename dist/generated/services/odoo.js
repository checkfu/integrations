export default {
    "format": 1,
    "id": "odoo",
    "name": "Odoo",
    "reference": {
        "domain": "odoo.com",
        "categories": [
            "commerce",
            "crm"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Odoo deployment hostname",
                "placeholder": "company.odoo.com",
                "help": "Enter the hostname of your Odoo HTTPS deployment without the scheme, port, or path.",
                "host": {
                    "owner_named": true
                }
            },
            {
                "id": "database",
                "label": "Odoo database name",
                "placeholder": "company-db",
                "help": "Enter the exact database name on the configured deployment. Requests use it for X-Odoo-Database routing."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Odoo External JSON-2 API key",
                "permissions": "The credential inherits the Odoo user's access rights, record rules, and field access in the selected database. JSON-2 uses the rpc scope for scoped keys. Use a dedicated bot user with only the permissions needed for the integration.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Odoo API key",
                        "secret": true,
                        "help": "In Odoo, open Preferences → Account Security → New API Key. Choose an expiration and save the key when it is first displayed. Use a database with External JSON-2 API access, available from Odoo 19 and on the Custom pricing plan for Odoo Online."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{host}",
                "headers": {
                    "Content-Type": "application/json",
                    "X-Odoo-Database": "{database}"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {key}"
                        }
                    }
                ],
                "check": {
                    "request": "POST /json/2/res.users/context_get",
                    "account": "{uid}"
                },
                "actions": [
                    {
                        "name": "find_one_contact_by_name",
                        "request": "POST /json/2/res.partner/name_search",
                        "summary": "Find up to one matching contact by display name and return its database-local ID and display name.",
                        "input": {
                            "name": {
                                "type": "string",
                                "in": "body",
                                "description": "Contact display name to search for.",
                                "required": true
                            },
                            "limit": {
                                "type": "integer",
                                "in": "body",
                                "description": "Maximum number of contacts to return.",
                                "required": true,
                                "enum": [
                                    1
                                ]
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
                    "https://www.odoo.com/documentation/20.0/developer/reference/external_api.html",
                    "https://raw.githubusercontent.com/odoo/odoo/20.0/addons/rpc/controllers/json2.py"
                ],
                "quote": "An API key must be set in the Authorization request header, as a bearer token."
            },
            "settings": {
                "read": "2026-12-07",
                "from": [
                    "https://www.odoo.com/documentation/19.0/developer/reference/external_api.html",
                    "https://raw.githubusercontent.com/odoo/odoo/20.0/odoo/http/router.py"
                ],
                "quote": "The X-Odoo-Database header is required when a single Odoo server hosts multiple databases and the dbfilter wasn’t configured to use the Host header."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://www.odoo.com/documentation/20.0/developer/reference/external_api.html",
                    "https://www.odoo.com/documentation/20.0/developer/reference/external_rpc_api.html",
                    "https://www.odoo.com/documentation/20.0/developer/reference/backend/orm.html",
                    "https://raw.githubusercontent.com/odoo/odoo/19.0/odoo/http.py",
                    "https://raw.githubusercontent.com/odoo/odoo/20.0/odoo/http/dispatcher.py",
                    "https://raw.githubusercontent.com/odoo/odoo/20.0/odoo/addons/base/models/res_users.py",
                    "https://raw.githubusercontent.com/odoo/odoo/20.0/addons/api_doc/controllers/api_doc.py"
                ],
                "quote": "the current user is extracted from the API key"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://www.odoo.com/documentation/20.0/applications/productivity/ai/mcp_server.html"
                ],
                "quote": "OAuth is only available to internal users. Portal users must authenticate using an API key."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://www.odoo.com/documentation/20.0/applications/studio/automated_actions.html",
                    "https://raw.githubusercontent.com/odoo/odoo/20.0/odoo/addons/base/models/ir_actions.py"
                ],
                "quote": "headers={'Content-Type': 'application/json'}"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.odoo_database_spec",
                "detail": "The authenticated /doc interface presents database-specific model and method metadata. The check identifies the key's user within the database supplied by the connection."
            },
            {
                "surface": "api",
                "needs": "api.odoo_legacy_rpc",
                "detail": "JSON-2 starts with Odoo 19. Legacy RPC uses a database, login and password or API key. Odoo 20 and Online 19.1 removed the database service. Odoo 22 and Online 21.1 are scheduled to remove the common and object services."
            },
            {
                "surface": "mcp",
                "needs": "mcp.odoo_database_endpoint",
                "detail": "Odoo 20 documents /mcp on each database's deployment. OAuth clients need owner approval through client metadata or an owner-enabled registration policy. API-key sign-in is also documented."
            },
            {
                "surface": "events",
                "needs": "events.odoo_unsigned_delivery",
                "detail": "An owner configures outbound Webhook Notification actions in Odoo Studio. The standard sender posts JSON with a Content-Type header. Vendor evidence does not establish a body signature or a signed delivery fixture."
            }
        ]
    }
};
