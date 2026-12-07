export default {
    "format": 1,
    "id": "bigcommerce",
    "name": "BigCommerce",
    "reference": {
        "domain": "bigcommerce.com",
        "categories": [
            "commerce"
        ],
        "settings": [
            {
                "id": "store_hash",
                "label": "BigCommerce store hash",
                "pattern": "^[A-Za-z0-9]+$",
                "help": "Copy the permanent store ID from the API Path in the store-level API account. Enter only the segment after /stores/."
            }
        ],
        "credentials": {
            "store_token": {
                "type": "secret",
                "label": "BigCommerce store-level API access token",
                "permissions": "Use a store-level V2/V3 API token with Information & Settings set to read-only (store_v2_information_read_only). The token may read other settings allowed by that scope. The catalog reads only the global locale configuration for the configured store.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Store API access token",
                        "secret": true,
                        "help": "In the merchant control panel, open Settings, then API accounts, create a store-level V2/V3 API token, and copy its access token."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.bigcommerce.com/developer/api-reference/rest/admin/management/settings/store-locale/get-settings-locale",
                "base_url": "https://api.bigcommerce.com/stores/{store_hash}/v3",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "store_token",
                        "send": {
                            "header": "X-Auth-Token",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /settings/store/locale",
                    "response_fields": [
                        "data.default_shopper_language",
                        "data.store_country"
                    ]
                },
                "actions": [
                    {
                        "name": "get_store_locale",
                        "request": "GET /settings/store/locale",
                        "response_media_type": "application/json",
                        "summary": "Read the store's global shopper language, store country, and language selection method where the store still returns it."
                    }
                ]
            },
            "mcp": {
                "url": "https://docs.bigcommerce.com/mcp"
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.bigcommerce.com/developer/api-reference/rest/admin/overview",
                    "https://docs.bigcommerce.com/developer/docs/overview/api-fundamentals/api-accounts"
                ],
                "quote": "X-Auth-Token: {access_token}"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.bigcommerce.com/developer/api-reference/rest/admin/management/settings/store-locale/get-settings-locale",
                    "https://docs.bigcommerce.com/developer/docs/admin/store-configuration/settings/locales-configuration"
                ],
                "quote": "store_v2_information_read_only"
            },
            "external_apps": {
                "read": "2026-12-07",
                "from": [
                    "https://support.bigcommerce.com/s/article/Store-API-Accounts?language=en_US",
                    "https://docs.bigcommerce.com/developer/docs/integrations/apps/quick-start"
                ],
                "quote": "exchanges the code for a token"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.bigcommerce.com/developer/api-reference/mcp/overview",
                    "https://docs.bigcommerce.com/developer/changelog/2026/12/3",
                    "https://docs.bigcommerce.com/developer/api-reference/mcp/store-management/"
                ],
                "quote": "https://docs.bigcommerce.com/mcp"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.bigcommerce.com/developer/docs/integrations/webhooks/https"
                ],
                "quote": "We recommend validating the signature and timestamp before processing any webhook event."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.bigcommerce_locale_owner_receipt",
                "detail": "An anonymous request for a synthetic store hash returned a gateway HTML 404. That did not establish the rejection behavior for an existing store. The locale response contains no stable store or token-owner identity. An owner-authorized read-only token remains unverified. The catalog uses the single locale operation."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.bigcommerce_marketplace_app_install",
                "detail": "This preset uses a merchant's store-level token. Marketplace apps use the separate BigCommerce OAuth installation flow. App approval, merchant consent, and host token exchange remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.bigcommerce_store_owner_grants",
                "detail": "The current documentation server initialized anonymously, and its conventional OAuth resource metadata returned 404. The old /_mcp/server address returned 404. The current server lists documentation search, documentation files, and documentation feedback submission. Feedback can send input to the vendor. The documentation connector does not authenticate to merchant stores. Store Management MCP at https://api.bigcommerce.com/mcp is early access with store-owner enrollment and per-user scope grants. Storefront and WebMCP act with shopper context. Those surfaces and tenant tool access remain unqualified."
            },
            {
                "surface": "events",
                "needs": "events.bigcommerce_signed_vector_and_owner_cleanup",
                "detail": "BigCommerce documents HTTPS webhook registration and Standard Webhooks verification using the app client secret. The payload hash supports repeated-event detection. Configured static headers are a separate sender check. A complete vendor-signed delivery vector and owner-authorized registration and cleanup remain unverified."
            }
        ]
    }
};
