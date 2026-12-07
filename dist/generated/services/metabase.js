export default {
    "format": 1,
    "id": "metabase",
    "name": "Metabase",
    "reference": {
        "domain": "metabase.com",
        "categories": [
            "analytics"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Metabase hostname",
                "placeholder": "company.metabaseapp.com",
                "help": "Enter the hostname from your Metabase Site URL, without the scheme, port, or path. Use your Metabase Cloud hostname, custom domain, or reachable self-hosted HTTPS hostname.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Metabase API key",
                "permissions": "Use a dedicated key in a group with View access to the saved card's collection. Metabase also assigns the key principal to All Users. Collection access can expose the saved query definition, including SQL.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "In your Metabase instance, open Admin, Settings, Authentication, and manage API Keys. Create a key, assign its group, and copy the generated value."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://www.metabase.com/docs/latest/api",
                "base_url": "https://{host}/api",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-API-Key",
                            "value": "{key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /user/current",
                    "account": "{id}"
                },
                "actions": [
                    {
                        "name": "get_saved_card",
                        "request": "GET /card/{card_id}",
                        "summary": "Read the definition and metadata of one saved question, model, or metric without running its query.",
                        "input": {
                            "card_id": {
                                "type": "integer",
                                "required": true,
                                "description": "Numeric ID of the saved question, model, or metric."
                            }
                        }
                    }
                ]
            }
        },
        "sources": {
            "settings": {
                "read": "2026-12-07",
                "from": [
                    "https://www.metabase.com/docs/latest/cloud/custom-domain",
                    "https://www.metabase.com/docs/latest/configuring-metabase/settings"
                ]
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://www.metabase.com/docs/latest/people-and-groups/api-keys"
                ],
                "quote": "X-API-Key: YOUR_API_KEY"
            },
            "permissions": {
                "read": "2026-12-07",
                "from": [
                    "https://www.metabase.com/docs/latest/people-and-groups/api-keys",
                    "https://www.metabase.com/docs/latest/permissions/collections",
                    "https://raw.githubusercontent.com/metabase/metabase/master/src/metabase/api_keys/models/api_key.clj"
                ],
                "quote": "The key will have the same permissions granted to that group."
            },
            "session": {
                "read": "2026-12-07",
                "from": [
                    "https://www.metabase.com/articles/set-up-metabase-from-code-with-the-api"
                ],
                "quote": "that you send in the X-Metabase-Session header"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://www.metabase.com/docs/latest/api",
                    "https://raw.githubusercontent.com/metabase/metabase/master/test/metabase/api_keys/api_test.clj",
                    "https://www.metabase.com/docs/latest/developers-guide/api-changelog",
                    "https://raw.githubusercontent.com/metabase/metabase/master/src/metabase/queries_rest/api/card.clj",
                    "https://github.com/metabase/metabase-cli"
                ]
            },
            "openapi": {
                "read": "2026-12-07",
                "from": [
                    "https://www.metabase.com/docs/latest/api.json"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://www.metabase.com/docs/latest/ai/mcp"
                ],
                "quote": "MCP clients authenticate with Metabase using OAuth 2.0."
            },
            "mcp_registration": {
                "read": "2026-12-07",
                "from": [
                    "https://www.metabase.com/docs/latest/ai/mcp"
                ],
                "quote": "Metabase supports dynamic client registration"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://www.metabase.com/docs/latest/configuring-metabase/webhooks",
                    "https://www.metabase.com/docs/latest/questions/alerts",
                    "https://raw.githubusercontent.com/metabase/metabase/master/test/metabase/channel/impl/http_test.clj"
                ],
                "quote": "Bearer: Include a secret token."
            },
            "event_registration": {
                "read": "2026-12-07",
                "from": [
                    "https://www.metabase.com/docs/latest/configuring-metabase/webhooks",
                    "https://raw.githubusercontent.com/metabase/metabase/master/src/metabase/channel/rest/api/channel.clj"
                ],
                "quote": "Only admins and people with settings access can set up webhooks and send alerts to them."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.metabase_deployment_credential_check",
                "detail": "The check returns the instance-local API key principal ID. Acceptance on the owner deployment remains pending. Browser login uses a separate session returned by POST /api/session and sent in X-Metabase-Session."
            },
            {
                "surface": "api",
                "needs": "api.metabase_full_openapi_import",
                "detail": "The public OpenAPI 3.1 document defaults to localhost. The importer accepts the two selected read operations get_api_user_current and get_api_card_id with an explicit HTTPS instance base. An unfiltered import exceeds the per-operation schema limit."
            },
            {
                "surface": "mcp",
                "needs": "mcp.metabase_instance_discovery",
                "detail": "The first-party server is at /api/metabase-mcp on the owner's enabled deployment. Its embedded OAuth server uses dynamic client registration and the connecting user's scopes and permissions. Public discovery and consent on the configured deployment remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.metabase_authenticated_alert_fixture",
                "detail": "An admin or a user with settings access can create an HTTP channel through POST /api/channel and select it on a saved question alert. Delivery supports a static bearer token, Basic authentication, or an API key in a header or query parameter. A complete authenticated alert delivery fixture and body signature remain unverified."
            }
        ]
    }
};
