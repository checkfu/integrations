export default {
    "format": 1,
    "id": "adyen",
    "name": "Adyen",
    "reference": {
        "domain": "adyen.com",
        "categories": [
            "payments"
        ],
        "settings": [
            {
                "id": "merchant_id",
                "label": "Adyen test merchant ID",
                "placeholder": "TestMerchant",
                "pattern": "^[A-Za-z0-9_-]{1,80}$",
                "help": "Enter the account code from the Adyen test Customer Area. This setting accepts ASCII letters, digits, hyphens, and underscores."
            }
        ],
        "credentials": {
            "test_account_reader": {
                "type": "secret",
                "label": "Adyen test Management API key",
                "permissions": "Use a test credential with the Management API Account read role and access to the selected merchant. The operation returns merchant configuration and legal entity metadata. It does not read card, payment, or customer records.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Test Management API key",
                        "secret": true,
                        "help": "Generate an API key for the test environment in the Customer Area."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://management-test.adyen.com/v3",
                "url": "https://docs.adyen.com/api-explorer/Management/3/get/merchants/(merchantId)",
                "accepts": [
                    {
                        "credential": "test_account_reader",
                        "send": {
                            "header": "X-API-Key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /merchants/{merchant_id}",
                    "account": "{id}",
                    "response_fields": [
                        "id",
                        "status"
                    ]
                },
                "actions": [
                    {
                        "name": "get_test_merchant",
                        "request": "GET /merchants/{merchant_id}",
                        "summary": "Read the selected test merchant's status and configuration, including its associated legal entity name, merchant city, and settlement currency when available.",
                        "response_media_type": "application/json"
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.adyen.com/api-explorer/Management/3/get/merchants/(merchantId)",
                    "https://docs.adyen.com/api-explorer/Management/latest/overview",
                    "https://docs.adyen.com/development-resources/api-credentials/roles"
                ],
                "quote": "Your API credential must have access to the merchant account."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.adyen.com/development-resources/webhooks/secure-webhooks/verify-hmac-signatures",
                    "https://docs.adyen.com/api-explorer/Management/3/get/merchants/(merchantId)/webhooks/(webhookId)"
                ],
                "quote": "Each secret HMAC key is linked to one webhook endpoint."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.adyen.com/development-resources/mcp-server"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.adyen_owner_test_merchant_receipt",
                "detail": "The documented test merchant route returned 401 anonymously. A successful owner-issued test key receipt is pending. Live uses a separate key and host. Broader Management API import, payments, and writes are outside this action."
            },
            {
                "surface": "events",
                "needs": "events.adyen_standard_item_and_header_variants",
                "detail": "The vendor publishes a signed standard notification item. Its nested HMAC covers a fixed sequence of fields, so fields outside that sequence cannot select or authorize a run. Nonstandard header-signed events sign the raw body with a hexadecimal key. Runtime verification and exact registration and removal must be qualified separately for each protocol."
            },
            {
                "surface": "mcp",
                "needs": "mcp.adyen_local_account_and_tool_policy",
                "detail": "The vendor documents a locally installed server using the owner's API key. Available tools include Checkout and Management mutations. The hosted setup, scoped owner authentication, and tool policy remain unqualified."
            }
        ]
    }
};
