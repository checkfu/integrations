export default {
    "format": 1,
    "id": "klaviyo",
    "name": "Klaviyo",
    "reference": {
        "domain": "klaviyo.com",
        "categories": [
            "marketing"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.klaviyo.com/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/klaviyo/openapi/main/openapi/stable.json",
                "document_operations": [
                    "get_tags"
                ],
                "base_url": "https://a.klaviyo.com",
                "headers": {
                    "revision": "2026-10-15",
                    "Accept": "application/vnd.api+json"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Klaviyo-API-Key {token}"
                        }
                    },
                    {
                        "credential": "app"
                    }
                ],
                "check": {
                    "request": "GET /api/accounts",
                    "account": "{data.0.attributes.contact_information.organization_name}",
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "token": "pk_fixture_key"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://a.klaviyo.com/api/accounts",
                                "headers": {
                                    "accept": "application/vnd.api+json",
                                    "revision": "2026-10-15"
                                }
                            },
                            "auth_headers": {
                                "authorization": "Klaviyo-API-Key pk_fixture_key"
                            },
                            "response": {
                                "body": {
                                    "data": [
                                        {
                                            "type": "account",
                                            "id": "example",
                                            "attributes": {
                                                "contact_information": {
                                                    "organization_name": "Klaviyo Demo"
                                                }
                                            }
                                        }
                                    ]
                                },
                                "account": "Klaviyo Demo"
                            },
                            "refused_responses": [
                                {
                                    "data": []
                                }
                            ]
                        }
                    ]
                }
            },
            "poll": [
                {
                    "id": "new_event_metadata",
                    "summary": "Read new Klaviyo event identifiers and timestamps across the key's account. The request omits event properties and expanded profiles.",
                    "credential": "api_key",
                    "request": "GET /api/events",
                    "query": {
                        "sort": "datetime",
                        "fields[event]": "datetime",
                        "page[size]": 25
                    },
                    "page_size_parameter": "page[size]",
                    "items": "data",
                    "item_id": "id",
                    "occurred_at": {
                        "unit": "iso",
                        "value": "attributes.datetime"
                    },
                    "cursor": {
                        "kind": "watermark",
                        "parameter": "filter",
                        "value_template": "greater-or-equal(datetime,{watermark})",
                        "page_parameter": "page[cursor]",
                        "precision_ms": 1,
                        "next": {
                            "link_field": "links.next"
                        }
                    },
                    "examples": [
                        {
                            "source": "https://developers.klaviyo.com/en/reference/get_events",
                            "inputs": {},
                            "host": "a.klaviyo.com",
                            "request": {
                                "url": "https://a.klaviyo.com/api/events?sort=datetime&fields%5Bevent%5D=datetime&page%5Bsize%5D=25&filter=greater-or-equal%28datetime%2C2022-11-08T01%3A23%3A45.999Z%29",
                                "headers": {
                                    "accept": "application/vnd.api+json",
                                    "revision": "2026-10-15"
                                }
                            },
                            "start": "2022-11-08T01:23:46Z",
                            "body": {
                                "data": [
                                    {
                                        "type": "event",
                                        "id": "string",
                                        "attributes": {
                                            "datetime": "2022-11-08T01:23:45+00:00"
                                        }
                                    }
                                ],
                                "links": {
                                    "next": null
                                }
                            }
                        }
                    ]
                }
            ],
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "requires": "A private API key or OAuth app with the webhooks:write scope to create the webhook through the API.",
                "setup": [
                    "In Klaviyo, create a webhook (in the Webhooks section of your account, or with the Create Webhook API).",
                    "Endpoint URL: {events_url}",
                    "Choose the topics to send and enter a secret key.",
                    "Enter the same secret key in the box below."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "Klaviyo-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}{header.Klaviyo-Timestamp}"
                },
                "batch": "body.data",
                "event_type": "{event.topic}",
                "event_id": "{event.external_id}"
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Klaviyo",
                "permissions": "What the signed-in person can see and do in Klaviyo. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://mcp.klaviyo.com/mcp",
                "registration": "dynamic"
            },
            "api_key": {
                "type": "secret",
                "label": "Private API key",
                "permissions": "Whatever scopes were given to the private key when it was created in Klaviyo (for example read or write on profiles, lists or campaigns). The catalog poll requires events:read.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Private API key",
                        "secret": true,
                        "placeholder": "pk_...",
                        "help": "Create a private API key in your Klaviyo account settings and give it the scopes the agent needs, including accounts:read for the credential check and events:read for polling."
                    }
                ]
            },
            "app": {
                "type": "oauth",
                "label": "Sign in with your Klaviyo app",
                "permissions": "The scopes the app asks for, as approved by the person signing in. Only an owner, admin or manager can create the app.",
                "authorization_url": "https://www.klaviyo.com/oauth/authorize",
                "token_url": "https://a.klaviyo.com/oauth/token",
                "scopes": [
                    "accounts:read",
                    "webhooks:write",
                    "events:read"
                ],
                "client_auth": "client_secret_basic",
                "client": {
                    "setup": [
                        "In Klaviyo, create a public OAuth app (an owner, admin or manager can do this).",
                        "Add this redirect URL to the app's allowlist: {redirect_url}",
                        "Add the scopes the agent needs to the app.",
                        "Copy the app's client ID and client secret into the boxes below."
                    ]
                }
            },
            "signing_secret": {
                "type": "secret",
                "label": "Webhook secret key",
                "permissions": "Proves an event came from Klaviyo. Grants no access to Klaviyo.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Secret key",
                        "secret": true,
                        "help": "The secret key you enter when you create the webhook in Klaviyo."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.klaviyo.com/",
                    "https://www.klaviyo.com/about",
                    "https://www.klaviyo.com/newsroom",
                    "https://www.klaviyo.com/pricing",
                    "https://www.klaviyo.com/legal/intellectual-property-notices",
                    "https://developers.klaviyo.com/en",
                    "https://status.klaviyo.com/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.klaviyo.com/en/docs/set_up_oauth",
                    "https://developers.klaviyo.com/en/docs/authenticate_"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.klaviyo.com/en/docs/connect_to_the_klaviyo_mcp_server"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://raw.githubusercontent.com/klaviyo/openapi/main/openapi/stable.json"
                ]
            },
            "api_check": {
                "read": "2026-12-10",
                "from": [
                    "https://developers.klaviyo.com/en/reference/get_accounts",
                    "https://raw.githubusercontent.com/klaviyo/openapi/2026-10-15/openapi/stable/apis/get_accounts.json"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.klaviyo.com/en/docs/working_with_system_webhooks",
                    "https://developers.klaviyo.com/en/reference/create_webhook.md"
                ]
            },
            "poll": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.klaviyo.com/en/reference/get_events",
                    "https://developers.klaviyo.com/en/reference/events",
                    "https://developers.klaviyo.com/en/docs/guide_to_integrating_an_analytics_and_reporting_platform"
                ],
                "quote": "Get all events in an account"
            }
        },
        "gaps": [
            {
                "surface": "poll",
                "needs": "poll.klaviyo_owner_event_page_receipt",
                "detail": "The event route returned 401 without a private key. The poll uses event time and suppresses replay from before activation. Historical events imported with timestamps before the watermark are outside the trigger. An authenticated events:read and multi-page receipt remains unverified."
            }
        ]
    }
};
