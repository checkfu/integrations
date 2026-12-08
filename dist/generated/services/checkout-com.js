export default {
    "format": 1,
    "id": "checkout-com",
    "name": "Checkout.com",
    "reference": {
        "domain": "checkout.com",
        "categories": [
            "payments"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Checkout.com merchant API hostname",
                "placeholder": "abcdefgh.api.sandbox.checkout.com",
                "pattern": "^[a-z0-9]{8}\\.api(?:\\.sandbox)?\\.checkout\\.com$",
                "host": {
                    "suffixes": [
                        "api.checkout.com",
                        "api.sandbox.checkout.com"
                    ]
                },
                "help": "Copy the unique API hostname from Developer overview for the same merchant and environment as the secret key. Enter the hostname without a scheme, port, or path."
            }
        ],
        "credentials": {
            "secret_api_key": {
                "type": "secret",
                "label": "Checkout.com secret API key",
                "permissions": "Use a dedicated server-side key for the selected merchant and environment, with only the permissions available for the Workflows event-type catalog. Keep the key in host custody. A Workflows key can authorize operations beyond this catalog's metadata read.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Secret API key",
                        "secret": true,
                        "help": "Create or retrieve the secret key for the selected environment in the Checkout.com Dashboard."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{host}",
                "url": "https://api-reference.checkout.com/tag/workflows",
                "accepts": [
                    {
                        "credential": "secret_api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /workflows/event-types",
                    "response_fields": [
                        "0.id",
                        "0.display_name",
                        "0.events"
                    ]
                },
                "actions": [
                    {
                        "name": "list_workflow_event_types",
                        "request": "GET /workflows/event-types",
                        "summary": "Read the catalog of workflow event sources and event types, including their identifiers, names, and descriptions.",
                        "response_media_type": "application/json"
                    }
                ]
            }
        },
        "sources": {
            "hosts": {
                "read": "2026-12-07",
                "from": [
                    "https://support.checkout.com/hc/en-us/articles/31223173227794-What-is-the-API-s-base-URL",
                    "https://support.checkout.com/hc/en-us/articles/31223852975762-Migrate-to-unique-API-base-URLs"
                ],
                "quote": "Your production and sandbox environments have different client_id values."
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://api-reference.checkout.com/description/authentication",
                    "https://api-reference.checkout.com/v1/swagger.json",
                    "https://support.checkout.com/hc/en-us/articles/14327325708562-Access-API-secret-and-public-keys"
                ],
                "quote": "When specifying your secret key, use the format Bearer {{SecretApiKey}}"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://api-reference.checkout.com/tag/workflows",
                    "https://api-reference.checkout.com/v1/swagger.json",
                    "https://api-reference.checkout.com/tag/payment-methods"
                ],
                "quote": "Get a list of sources and their events for building new workflows"
            },
            "oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://api-reference.checkout.com/description/authentication",
                    "https://api-reference.checkout.com/v1/swagger.json"
                ],
                "quote": "https://{prefix}.access.checkout.com/connect/token"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://github.com/checkout/checkout-mcp",
                    "https://mcp.checkout.com/.well-known/oauth-protected-resource",
                    "https://access.mcp.checkout.com/.well-known/oauth-authorization-server/payment-operations-v2",
                    "https://checkout.mcp.sbox.cko.tech/.well-known/oauth-protected-resource",
                    "https://access.mcp.sandbox.checkout.com/.well-known/oauth-authorization-server/payment-operations-v2"
                ],
                "quote": "The agent inherits your permissions and nothing more."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://support.checkout.com/hc/en-us/articles/29686673313426-Verify-a-webhook-was-sent-by-Checkout-com",
                    "https://support.checkout.com/hc/en-us/articles/29686817111954-Webhook-signature-verification-failures",
                    "https://api-reference.checkout.com/tag/workflows"
                ],
                "quote": "Webhooks sent by Checkout.com always include a Cko-Signature header."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.checkout_workflow_catalog_owner_receipt",
                "detail": "The vendor's Workflows reference requires authentication and documents a 401, plus a top-level array of event-source metadata on success. Source identifiers are catalog labels and do not identify the merchant. A live positive receipt with an owner-issued key remains pending. The separate payment-methods listing is labeled Beta. The published OpenAPI description covers payment and other writes and uses variable merchant servers; it is evidence only."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.checkout_tenant_specific_token_custody",
                "detail": "OAuth client credentials exchange on the merchant's separate access host for the matching environment. The Workflows event-type operation documents flow and flow:workflows for OAuth, and also accepts a secret API key. A managed tenant-specific token exchange and permission check remain unqualified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.checkout_dashboard_scope_and_consent",
                "detail": "The official production and sandbox servers require Dashboard OAuth and offer payment operations, including operations that can move money, subject to the user's permissions. Both anonymous initialize requests returned 401 without a WWW-Authenticate challenge. Each standard protected-resource document names its matching payment-operations-v2 issuer. Both issuers advertise S256, client metadata documents, dynamic registration, and mcp_full_access. Catalog registration, consent, and a qualified read-restricted tool set remain pending."
            },
            {
                "surface": "events",
                "needs": "events.checkout_signed_fixture_and_registration",
                "detail": "Workflows webhook actions document HMACSHA256 with a configured signing key and Cko-Signature. Checkout.com warns that modifying the raw request body breaks verification. A vendor-signed example with its exact bytes, encoding, and signing key is needed before activation. The credentials for registration and the create, delivery, and removal lifecycle remain unqualified."
            }
        ]
    }
};
