export default {
    "format": 1,
    "id": "braintree",
    "name": "Braintree",
    "reference": {
        "domain": "braintreepayments.com",
        "categories": [
            "payments"
        ],
        "settings": [
            {
                "id": "environment",
                "label": "Braintree environment",
                "help": "Choose the environment that issued the server API keys. Sandbox and production use separate keys.",
                "choices": [
                    {
                        "value": "sandbox",
                        "label": "Sandbox",
                        "hosts": {
                            "api": "payments.sandbox.braintree-api.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "production",
                        "label": "Production",
                        "hosts": {
                            "api": "payments.braintree-api.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            }
        ],
        "credentials": {
            "server_keys": {
                "type": "secret",
                "label": "Braintree server API keys",
                "permissions": "Use an API-enabled Braintree user for the selected gateway and grant only the roles and merchant-account access the owner needs. The viewer query requires server credentials. The queries below read only merchant metadata or API availability. The key pair can also authorize other Braintree operations within the user's permissions.",
                "fields": [
                    {
                        "id": "public_key",
                        "label": "Public API key",
                        "secret": false,
                        "help": "In the matching Braintree Control Panel, open the gear menu and select API. Under API Keys, copy the public key or generate a pair if needed."
                    },
                    {
                        "id": "private_key",
                        "label": "Private API key",
                        "secret": true,
                        "help": "In the same API Keys row, select View in the Private Key column to retrieve the matching private key."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "graphql",
                "url": "https://developer.paypal.com/braintree/graphql/guides/making_api_calls/",
                "base_url": "https://{environment.api}",
                "headers": {
                    "Braintree-Version": "2019-01-01"
                },
                "accepts": [
                    {
                        "credential": "server_keys",
                        "send": {
                            "basic": {
                                "username": "{public_key}",
                                "password": "{private_key}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "POST /graphql",
                    "body": {
                        "query": "query { ping }"
                    },
                    "expect": {
                        "data.ping": "pong"
                    },
                    "examples": [
                        {
                            "credential": "server_keys",
                            "setup_credentials": [],
                            "credential_values": {
                                "public_key": "fixture_public",
                                "private_key": "fixture_private"
                            },
                            "settings": {
                                "environment": "sandbox"
                            },
                            "request": {
                                "method": "POST",
                                "url": "https://payments.sandbox.braintree-api.com/graphql",
                                "headers": {
                                    "Content-Type": "application/json",
                                    "Braintree-Version": "2019-01-01"
                                },
                                "body": {
                                    "query": "query { ping }"
                                }
                            },
                            "auth_headers": {
                                "Authorization": "Basic Zml4dHVyZV9wdWJsaWM6Zml4dHVyZV9wcml2YXRl"
                            },
                            "response": {
                                "body": {
                                    "data": {
                                        "ping": "pong"
                                    }
                                },
                                "account": null
                            },
                            "refused_responses": [
                                {
                                    "data": null,
                                    "errors": [
                                        {
                                            "extensions": {
                                                "errorClass": "AUTHENTICATION"
                                            }
                                        }
                                    ]
                                }
                            ],
                            "rejected_settings": [
                                {
                                    "setting": "environment",
                                    "value": "another.example"
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "ping",
                        "request": "POST /graphql",
                        "summary": "Run the fixed Braintree ping query. The documented result is data.ping equal to pong and carries no merchant identity.",
                        "input": {
                            "query": {
                                "type": "string",
                                "required": true,
                                "enum": [
                                    "query { ping }"
                                ]
                            }
                        }
                    },
                    {
                        "name": "get_merchant_metadata",
                        "request": "POST /graphql",
                        "summary": "Read the authenticated merchant's GraphQL ID, country name, and time zone. The query reads no payments, customers, or user profile fields.",
                        "input": {
                            "query": {
                                "type": "string",
                                "required": true,
                                "enum": [
                                    "query { viewer { merchant { id countryName timezone } } }"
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
                    "https://developer.paypal.com/braintree/graphql/guides/making_api_calls/",
                    "https://developer.paypal.com/braintree/articles/control-panel/important-gateway-credentials/",
                    "https://developer.paypal.com/braintree/articles/control-panel/users-roles/managing-users-roles/"
                ],
                "quote": "Authorization: Basic BASE64_ENCODED(PUBLIC_KEY:PRIVATE_KEY)"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.paypal.com/braintree/graphql/reference/queries/ping",
                    "https://developer.paypal.com/braintree/graphql/reference/queries/viewer",
                    "https://developer.paypal.com/braintree/graphql/reference/types/merchant"
                ],
                "quote": "Details about the authenticated merchant."
            },
            "sign_in": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.paypal.com/braintree/docs/reference/general/webhooks/oauth/node/"
                ],
                "quote": "OAuth is in closed beta in production, and open beta in sandbox."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.paypal.com/braintree/articles/control-panel/webhooks",
                    "https://developer.paypal.com/braintree/docs/guides/webhooks/create/node/",
                    "https://developer.paypal.com/braintree/docs/guides/webhooks/parse/node/"
                ],
                "quote": "This payload is signed to ensure that the message originated from Braintree and was not modified in transit."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.paypal.com/ai-tools/mcp-server/"
                ],
                "quote": "PayPal supports using your PayPal client credentials to connect to the remote MCP server."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.braintree_graphql_check",
                "detail": "The fixed ping query requires a credential. The sandbox returned HTTP 200 with a GraphQL authentication error without one. A successful pong carries no merchant identity. An owner-issued server key pair is still needed for a live success receipt. The package plans the fixed actions but does not project them to OpenAPI."
            },
            {
                "surface": "sign-in",
                "needs": "signin.braintree_oauth_beta",
                "detail": "Braintree's merchant OAuth is documented as open beta in sandbox and closed beta in production. Beta eligibility, registration, and consent remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.braintree_signed_form",
                "detail": "An authorized user with Manage Webhooks configures the HTTPS destination and triggers in the Braintree Control Panel. The endpoint receives form fields bt_signature and bt_payload and the vendor parser verifies and decodes the notification. The form signature and decoded event shape have no qualified verifier or public registration recipe in this catalog."
            },
            {
                "surface": "mcp",
                "needs": "mcp.braintree_hosted_endpoint",
                "detail": "PayPal's remote MCP uses PayPal client credentials. A Braintree-specific hosted MCP endpoint for these server keys remains unverified."
            }
        ]
    }
};
