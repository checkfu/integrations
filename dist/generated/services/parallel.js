export default {
    "format": 1,
    "id": "parallel",
    "name": "Parallel",
    "reference": {
        "domain": "parallel.ai",
        "categories": [
            "infrastructure"
        ],
        "credentials": {
            "account_oauth": {
                "type": "oauth",
                "label": "Parallel Account API balance access",
                "authorization_url": "https://platform.parallel.ai/getServiceKeys/authorize",
                "token_url": "https://platform.parallel.ai/getServiceKeys/token",
                "client_auth": "none",
                "authorization_params": {
                    "resource": "https://api.parallel.ai/account/service"
                },
                "scopes": [
                    "balance:read"
                ],
                "refresh": {
                    "url": "https://platform.parallel.ai/getServiceKeys/token",
                    "rotates": true
                },
                "permissions": "Read the consenting organization's balance with an OAuth token for the Account API resource. The balance scope does not add credit or authorize Product API calls.",
                "client": {
                    "setup": [
                        "Register a public OAuth client for authorization code with S256 PKCE and reuse its client ID.",
                        "Register this exact callback URL: {redirect_url}",
                        "During consent, select the intended organization and request only balance:read for the Account API resource."
                    ]
                }
            },
            "product_api_key": {
                "type": "secret",
                "label": "Parallel Product API key",
                "permissions": "Product routes can perform billed web searches, extraction, and research. The Account API balance check requires its separate scoped OAuth token.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Product API key",
                        "secret": true,
                        "help": "Create an API key in the intended Parallel organization and app for Product API use."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.parallel.ai/account/service/v1",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "account_oauth",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /balance",
                    "expect": {
                        "will_invoice": [
                            true,
                            false
                        ]
                    },
                    "response_fields": [
                        "org_id",
                        "credit_balance_cents",
                        "pending_debit_balance_cents"
                    ],
                    "account": "{org_id}"
                },
                "actions": [
                    {
                        "name": "get_organization_balance",
                        "request": "GET /balance",
                        "summary": "Read the authenticated organization's ID, available and pending prepaid balances in cents, and whether it is invoiced."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.parallel.ai/integrations/oauth-provider.md",
                    "https://platform.parallel.ai/getServiceKeys/.well-known/openid-configuration"
                ],
                "quote": "https://platform.parallel.ai/getServiceKeys/token"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.parallel.ai/service-api/balance/get-balance.md",
                    "https://api.parallel.ai/account/service/openapi.json",
                    "https://docs.parallel.ai/service-api/balance/add-to-balance.md"
                ],
                "quote": "This must be an account API access token minted via a supported Parallel OAuth grant"
            },
            "product_api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.parallel.ai/public-openapi.json",
                    "https://docs.parallel.ai/resources/faqs.md",
                    "https://docs.parallel.ai/integrations/oauth-provider.md"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.parallel.ai/integrations/mcp/quickstart.md",
                    "https://docs.parallel.ai/integrations/mcp/task-mcp.md",
                    "https://mcp.parallel.ai/.well-known/oauth-protected-resource/mcp?login",
                    "https://task-mcp.parallel.ai/.well-known/oauth-protected-resource/mcp",
                    "https://platform.parallel.ai/getServiceKeys/.well-known/openid-configuration"
                ],
                "quote": "Calls made with OAuth sign-in or an API key are billed to your Parallel account at the same rates as the underlying API"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.parallel.ai/resources/webhook-setup.md",
                    "https://docs.parallel.ai/task-api/webhooks.md",
                    "https://docs.parallel.ai/findall-api/features/findall-webhook.md",
                    "https://docs.parallel.ai/monitor-api/monitor-webhooks.md"
                ],
                "quote": "Webhook requests are signed using HMAC-SHA256"
            },
            "event_signed_input": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.parallel.ai/resources/webhook-setup.md"
                ],
                "quote": "const payload = `${webhookId}.${webhookTimestamp}.${body.toString()}`"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.parallel_owner_balance_receipt",
                "detail": "The anonymous balance route returns 401 with Missing bearer token. A positive receipt identifies the OAuth organization by org_id. Invoice-billed organizations can have zero prepaid and pending balances. An owner-authorized positive receipt remains unverified."
            },
            {
                "surface": "api",
                "needs": "api.parallel_bounded_openapi_and_execution",
                "detail": "Parallel publishes separate Account and Product OpenAPI documents. The Account document includes API key changes and a separate operation that charges the saved payment method to add balance. The fixed GET reads the balance. Search, extraction, and asynchronous job operations can spend credits and remain outside the callable catalog."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.parallel_account_catalog_setup",
                "detail": "The guided catalog API connection currently accepts key-based credentials. A host must complete Parallel client registration and consent, mint a token for the exact Account API audience with balance:read, and handle rotating refresh tokens. The account action remains available to SDK callers that attach a compatible token. The guided OpenAPI tools preset is unavailable because it cannot attach this account OAuth grant. The public discovery documents and an anonymous challenge are verified. Owner consent and authorization exchange remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.parallel_metered_tool_admission",
                "detail": "The public unified server at https://mcp.parallel.ai/mcp supports rate-limited anonymous tools. The OAuth URL with ?login and the separate Task MCP returned 401 with protected-resource metadata and the Product API wildcard scope. The unified server documents API-key headers and OAuth with metered tools after any free allowance. The Account API balance grant is separate. An owner tool inventory and enforced spending limits remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.parallel_task_delivery_and_registration",
                "detail": "Parallel documents webhook IDs, timestamps and Standard Webhooks signatures for tasks, FindAll and Monitor. Older subscriptions can use a legacy signing key layout. Task and FindAll callbacks are selected when starting metered runs, with Monitor setup separate. A matching vendor-signed body and headers, owner delivery, and standalone registration lifecycle remain unverified."
            }
        ]
    }
};
