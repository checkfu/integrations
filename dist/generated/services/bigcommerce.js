export default {
    "format": 1,
    "id": "bigcommerce",
    "name": "BigCommerce",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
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
            },
            "signing_secret": {
                "type": "secret",
                "label": "BigCommerce app client secret",
                "permissions": "Verifies signed webhooks dispatched for that BigCommerce app. The client secret also belongs to the app's API credentials.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "App client secret",
                        "secret": true,
                        "help": "Paste the original client secret for the app that created the webhook, without base64 encoding."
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
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "requires": "Access to the app and its webhook configuration. The callback must use HTTPS on port 443.",
                "setup": [
                    "Create a webhook with the app's access token through the store's Webhooks API and select the listed scope.",
                    "Set its destination to {events_url}",
                    "Set the expected signed store identity to stores/ followed by the store hash, and enter the app's client secret."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "webhook-signature",
                    "header_format": "v1,{signature}",
                    "header_separator": " ",
                    "signing_id": "{header.webhook-id}",
                    "signed_content": "{header.webhook-id}.{header.webhook-timestamp}.{body}",
                    "timestamp": {
                        "value": "{header.webhook-timestamp}",
                        "unit": "s",
                        "tolerance_seconds": 300
                    }
                },
                "event_type": "{body.scope}",
                "event_account": "{body.producer}",
                "event_id": "{body.hash}",
                "field_formats": {
                    "id": "opaque_id"
                },
                "types": [
                    {
                        "type": "store/order/statusUpdated",
                        "summary": "An order changes status in the expected store."
                    }
                ]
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
                    "https://docs.bigcommerce.com/developer/docs/integrations/webhooks/https",
                    "https://docs.bigcommerce.com/developer/docs/integrations/webhooks/event-reference/events",
                    "https://docs.bigcommerce.com/developer/api-reference/rest/integrations/webhooks/create-webhooks",
                    "https://github.com/standard-webhooks/standard-webhooks/blob/main/spec/standard-webhooks.md"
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
                "needs": "events.bigcommerce_signed_delivery_and_owner_lifecycle",
                "detail": "The Standard Webhooks SDK fixture agrees with BigCommerce's documented client-secret handling and payload. Registration, a real delivery with Standard Webhooks headers, and cleanup remain to be exercised on a test store."
            }
        ]
    }
};
