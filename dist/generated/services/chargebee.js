export default {
    "format": 1,
    "id": "chargebee",
    "name": "Chargebee",
    "reference": {
        "domain": "chargebee.com",
        "categories": [
            "payments"
        ],
        "settings": [
            {
                "id": "site_host",
                "label": "Chargebee site hostname",
                "placeholder": "your-site-test.chargebee.com",
                "help": "Enter your Chargebee Billing site's hostname, including its test suffix if applicable. Use the API key from that same site.",
                "host": {
                    "suffixes": [
                        "chargebee.com"
                    ]
                },
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.chargebee\\.com$"
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Chargebee Billing read-only API key",
                "permissions": "A Read-only All key can read the site's Chargebee Billing data. Chargebee issues keys at site scope and supplies separate keys for test and live sites.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Chargebee API key",
                        "secret": true,
                        "help": "In the selected Chargebee site, go to Settings, Configure Chargebee, API Keys and Webhooks, then API Keys. Create a Read-only All key for the configuration check and the catalog action."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{settings.site_host}/api/v2",
                "body": "form",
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
                    "request": "GET /configurations",
                    "expect": {
                        "configurations.0.object": "configuration"
                    },
                    "account": "{configurations.0.domain}",
                    "response_fields": [
                        "configurations.0.domain"
                    ]
                },
                "actions": [
                    {
                        "name": "list_product_catalog_items",
                        "request": "GET /items?limit=2",
                        "summary": "List up to two of the most recently created items on a Chargebee Product Catalog 2.0 site."
                    }
                ]
            },
            "poll": [
                {
                    "id": "new_subscriptions",
                    "summary": "Read new subscription-created events for the selected Chargebee site. Event bodies can contain customer and billing details.",
                    "credential": "api_key",
                    "request": "GET /events",
                    "query": {
                        "event_type[is]": "subscription_created",
                        "sort_by[asc]": "occurred_at",
                        "limit": 10
                    },
                    "page_size_parameter": "limit",
                    "items": "list",
                    "item_id": "event.id",
                    "occurred_at": {
                        "unit": "s",
                        "value": "event.occurred_at"
                    },
                    "cursor": {
                        "kind": "watermark",
                        "parameter": "occurred_at[after]",
                        "page_parameter": "offset",
                        "precision_ms": 1000,
                        "unit": "s",
                        "settle_seconds": 300,
                        "next": {
                            "token_field": "next_offset"
                        }
                    },
                    "examples": [
                        {
                            "source": "https://apidocs.chargebee.com/docs/api/events/list-events.md",
                            "inputs": {},
                            "settings": {
                                "site_host": "sample-test.chargebee.com"
                            },
                            "host": "sample-test.chargebee.com",
                            "request": {
                                "url": "https://sample-test.chargebee.com/api/v2/events?event_type%5Bis%5D=subscription_created&sort_by%5Basc%5D=occurred_at&limit=10&occurred_at%5Bafter%5D=1702645901"
                            },
                            "start": "2023-12-15T13:11:42Z",
                            "body": {
                                "list": [
                                    {
                                        "event": {
                                            "id": "ev_16BPgETyVrQbiGhA",
                                            "occurred_at": 1702645601,
                                            "event_type": "subscription_created"
                                        }
                                    }
                                ]
                            }
                        }
                    ]
                }
            ]
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://apidocs.chargebee.com/docs/api/getting-started.md"
                ],
                "quote": "Use your API key as the username. Leave the password empty."
            },
            "permissions": {
                "read": "2026-12-07",
                "from": [
                    "https://www.chargebee.com/docs/billing/2.0/site-configuration/api_keys.md"
                ],
                "quote": "This type of key allows you to perform any read-only API call in Chargebee."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://apidocs.chargebee.com/docs/api/configurations/list-site-configurations.md",
                    "https://apidocs.chargebee.com/docs/api/configurations/configuration-object.md",
                    "https://apidocs.chargebee.com/docs/api/items/list-items.md",
                    "https://apidocs.chargebee.com/docs/api/v2/pcv-1/upgrade.md"
                ]
            },
            "openapi": {
                "read": "2026-12-07",
                "from": [
                    "https://raw.githubusercontent.com/chargebee/openapi/main/README.md"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://apidocs.chargebee.com/docs/api/events.md",
                    "https://www.chargebee.com/docs/billing/2.0/site-configuration/webhook_settings"
                ],
                "quote": "The webhook call is an HTTP POST with the content type application/json"
            },
            "event_auth": {
                "read": "2026-12-07",
                "from": [
                    "https://www.chargebee.com/docs/billing/2.0/site-configuration/events_and_webhooks"
                ],
                "quote": "HMAC (Hash-based Message Authentication Code) signing for webhook authentication is not supported at this time."
            },
            "event_lifecycle": {
                "read": "2026-12-07",
                "from": [
                    "https://apidocs.chargebee.com/docs/api/webhook_endpoints/create-a-webhook-endpoint.md",
                    "https://apidocs.chargebee.com/docs/api/webhook_endpoints/update-a-webhook-endpoint.md"
                ]
            },
            "poll": {
                "read": "2026-12-07",
                "from": [
                    "https://apidocs.chargebee.com/docs/api/events/list-events.md",
                    "https://apidocs.chargebee.com/docs/api/list-ops.md",
                    "https://apidocs.chargebee.com/docs/api/read-consistency.md"
                ],
                "quote": "set `offset` to the value of `next_offset`"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://www.chargebee.com/docs/billing/2.0/ai-in-chargebee/chargebee-mcp.md",
                    "https://www.chargebee.com/docs/billing/2.0/ai-in-chargebee/knowledge-base-agent.md",
                    "https://www.chargebee.com/docs/billing/2.0/ai-in-chargebee/data-lookup-agent.md"
                ],
                "quote": "Authorization: Bearer YOUR-API-KEY"
            }
        },
        "gaps": [
            {
                "surface": "poll",
                "needs": "poll.chargebee_site_receipt",
                "detail": "The subscription-created list is eventually consistent. The recipe holds back the latest five minutes, based on Chargebee's suggested synchronization overlap. A site-scoped key and a live multi-page receipt remain unverified. An event that becomes visible after its timestamp has been passed can be missed."
            },
            {
                "surface": "api",
                "needs": "api.product_catalog_v1_read",
                "detail": "The configuration response includes the product catalog version, while the check confirms the site domain. The named item read requires Product Catalog 2.0. Product Catalog 1.0 has separate plans and addons resources."
            },
            {
                "surface": "api",
                "needs": "api.scoped_openapi_import",
                "detail": "Chargebee publishes separate API v2 OpenAPI documents for Product Catalog 1.0 and 2.0. The Product Catalog 2.0 document uses variable server addresses and includes billing writes. A scoped host import remains unqualified."
            },
            {
                "surface": "events",
                "needs": "events.basic_auth_delivery_fixture",
                "detail": "Chargebee sends a JSON POST and supports receiver HTTP Basic authentication with a configured username and password. Basic authentication does not sign the body. A vendor delivery fixture with the Authorization header and a compatible verifier are needed to qualify a trigger."
            },
            {
                "surface": "events",
                "needs": "events.form_registration",
                "detail": "The API creates a webhook with a form POST to /api/v2/webhook_endpoints. It can disable that endpoint with a form POST to /api/v2/webhook_endpoints/{id} and disabled=true. An empty event selection enables all events. The catalog registration path needs form encoding and an explicit event selection rule before this can be enabled."
            },
            {
                "surface": "mcp",
                "needs": "mcp.provisioned_site_endpoint",
                "detail": "Chargebee gives an enabled site an MCP hostname under mcp.chargebee.com, mcp.eu.chargebee.com, or mcp.au.chargebee.com. The /knowledge_base_agent endpoint serves public information without credentials. The /data_lookup_agent endpoint uses an MCP bearer key or user OAuth, with OAuth unavailable on Multi-Business Entity sites. A provisioned endpoint is needed to test initialization and OAuth discovery."
            }
        ]
    }
};
