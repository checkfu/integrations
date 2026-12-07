declare const _default: {
    readonly format: 1;
    readonly id: "paypal";
    readonly name: "PayPal";
    readonly reference: {
        readonly domain: "paypal.com";
        readonly categories: readonly ["payments"];
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/notifications_webhooks_v1.json";
                readonly more_descriptions: readonly ["https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/checkout_orders_v2.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/payments_payment_v2.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/shipping_shipment_tracking_v1.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/catalogs_products_v1.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/customer_disputes_v1.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/invoicing_v2.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/customer_partner_referrals_v2.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/payment-experience_web_experience_profiles_v1.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/vault_payment_tokens_v3.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/payments_payouts_batch_v1.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/billing_subscriptions_v1.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/reporting_transactions_v1.json"];
                readonly base_url: "https://api-m.paypal.com";
                readonly accepts: readonly [{
                    readonly credential: "app";
                }];
                readonly check: {
                    readonly request: "GET /v1/notifications/webhooks";
                };
            };
        };
        readonly credentials: {
            readonly app: {
                readonly type: "client_credentials";
                readonly label: "PayPal app client ID and secret";
                readonly permissions: "Acts as your PayPal app on PayPal's live environment, with no person signing in: whatever the app was granted, which for the REST APIs can include creating orders, invoices and subscriptions and moving money. The token PayPal issues lasts expires_in seconds and is asked for again.";
                readonly token_url: "https://api-m.paypal.com/v1/oauth2/token";
                readonly scopes: readonly [];
                readonly client_auth: "client_secret_basic";
                readonly client: {
                    readonly setup: readonly ["Create a PayPal REST API app for the live environment, and copy its client ID and secret into the boxes below."];
                };
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://newsroom.paypal-corp.com/media-resources", "https://developer.paypal.com/", "https://developer.paypal.com/api/rest", "https://www.paypal.com/us/home"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.paypal.com/api/rest/authentication/"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.paypal.com/ai-tools/mcp-server"];
            };
            readonly api: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/notifications_webhooks_v1.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/README.md"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.paypal.com/api/rest/webhooks/rest/", "https://developer.paypal.com/api/rest/webhooks/event-names/"];
            };
        };
    };
};
export default _default;
