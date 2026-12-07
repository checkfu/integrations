declare const _default: {
    readonly format: 1;
    readonly id: "bigcommerce";
    readonly name: "BigCommerce";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "bigcommerce.com";
        readonly categories: readonly ["commerce"];
        readonly settings: readonly [{
            readonly id: "store_hash";
            readonly label: "BigCommerce store hash";
            readonly pattern: "^[A-Za-z0-9]+$";
            readonly help: "Copy the permanent store ID from the API Path in the store-level API account. Enter only the segment after /stores/.";
        }];
        readonly credentials: {
            readonly store_token: {
                readonly type: "secret";
                readonly label: "BigCommerce store-level API access token";
                readonly permissions: "Use a store-level V2/V3 API token with Information & Settings set to read-only (store_v2_information_read_only). The token may read other settings allowed by that scope. The catalog reads only the global locale configuration for the configured store.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Store API access token";
                    readonly secret: true;
                    readonly help: "In the merchant control panel, open Settings, then API accounts, create a store-level V2/V3 API token, and copy its access token.";
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "BigCommerce app client secret";
                readonly permissions: "Verifies signed webhooks dispatched for that BigCommerce app. The client secret also belongs to the app's API credentials.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "App client secret";
                    readonly secret: true;
                    readonly help: "Paste the original client secret for the app that created the webhook, without base64 encoding.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.bigcommerce.com/developer/api-reference/rest/admin/management/settings/store-locale/get-settings-locale";
                readonly base_url: "https://api.bigcommerce.com/stores/{store_hash}/v3";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "store_token";
                    readonly send: {
                        readonly header: "X-Auth-Token";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /settings/store/locale";
                    readonly response_fields: readonly ["data.default_shopper_language", "data.store_country"];
                };
                readonly actions: readonly [{
                    readonly name: "get_store_locale";
                    readonly request: "GET /settings/store/locale";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read the store's global shopper language, store country, and language selection method where the store still returns it.";
                }];
            };
            readonly mcp: {
                readonly url: "https://docs.bigcommerce.com/mcp";
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly requires: "Access to the app and its webhook configuration. The callback must use HTTPS on port 443.";
                readonly setup: readonly ["Create a webhook with the app's access token through the store's Webhooks API and select the listed scope.", "Set its destination to {events_url}", "Set the expected signed store identity to stores/ followed by the store hash, and enter the app's client secret."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "webhook-signature";
                    readonly header_format: "v1,{signature}";
                    readonly header_separator: " ";
                    readonly signing_id: "{header.webhook-id}";
                    readonly signed_content: "{header.webhook-id}.{header.webhook-timestamp}.{body}";
                    readonly timestamp: {
                        readonly value: "{header.webhook-timestamp}";
                        readonly unit: "s";
                        readonly tolerance_seconds: 300;
                    };
                };
                readonly event_type: "{body.scope}";
                readonly event_account: "{body.producer}";
                readonly event_id: "{body.hash}";
                readonly field_formats: {
                    readonly id: "opaque_id";
                };
                readonly types: readonly [{
                    readonly type: "store/order/statusUpdated";
                    readonly summary: "An order changes status in the expected store.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.bigcommerce.com/developer/api-reference/rest/admin/overview", "https://docs.bigcommerce.com/developer/docs/overview/api-fundamentals/api-accounts"];
                readonly quote: "X-Auth-Token: {access_token}";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.bigcommerce.com/developer/api-reference/rest/admin/management/settings/store-locale/get-settings-locale", "https://docs.bigcommerce.com/developer/docs/admin/store-configuration/settings/locales-configuration"];
                readonly quote: "store_v2_information_read_only";
            };
            readonly external_apps: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.bigcommerce.com/s/article/Store-API-Accounts?language=en_US", "https://docs.bigcommerce.com/developer/docs/integrations/apps/quick-start"];
                readonly quote: "exchanges the code for a token";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.bigcommerce.com/developer/api-reference/mcp/overview", "https://docs.bigcommerce.com/developer/changelog/2026/12/3", "https://docs.bigcommerce.com/developer/api-reference/mcp/store-management/"];
                readonly quote: "https://docs.bigcommerce.com/mcp";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.bigcommerce.com/developer/docs/integrations/webhooks/https", "https://docs.bigcommerce.com/developer/docs/integrations/webhooks/event-reference/events", "https://docs.bigcommerce.com/developer/api-reference/rest/integrations/webhooks/create-webhooks", "https://github.com/standard-webhooks/standard-webhooks/blob/main/spec/standard-webhooks.md"];
                readonly quote: "We recommend validating the signature and timestamp before processing any webhook event.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.bigcommerce_locale_owner_receipt";
            readonly detail: "An anonymous request for a synthetic store hash returned a gateway HTML 404. That did not establish the rejection behavior for an existing store. The locale response contains no stable store or token-owner identity. An owner-authorized read-only token remains unverified. The catalog uses the single locale operation.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.bigcommerce_marketplace_app_install";
            readonly detail: "This preset uses a merchant's store-level token. Marketplace apps use the separate BigCommerce OAuth installation flow. App approval, merchant consent, and host token exchange remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.bigcommerce_store_owner_grants";
            readonly detail: "The current documentation server initialized anonymously, and its conventional OAuth resource metadata returned 404. The old /_mcp/server address returned 404. The current server lists documentation search, documentation files, and documentation feedback submission. Feedback can send input to the vendor. The documentation connector does not authenticate to merchant stores. Store Management MCP at https://api.bigcommerce.com/mcp is early access with store-owner enrollment and per-user scope grants. Storefront and WebMCP act with shopper context. Those surfaces and tenant tool access remain unqualified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.bigcommerce_signed_delivery_and_owner_lifecycle";
            readonly detail: "The Standard Webhooks SDK fixture agrees with BigCommerce's documented client-secret handling and payload. Registration, a real delivery with Standard Webhooks headers, and cleanup remain to be exercised on a test store.";
        }];
    };
};
export default _default;
