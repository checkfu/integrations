declare const _default: {
    readonly format: 1;
    readonly id: "razorpay";
    readonly name: "Razorpay";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "razorpay.com";
        readonly categories: readonly ["payments"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.razorpay.com";
                readonly accepts: readonly [{
                    readonly credential: "api_keys";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{key_id}";
                            readonly password: "{key_secret}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/payments?count=1";
                };
                readonly actions: readonly [{
                    readonly name: "list_payments";
                    readonly request: "GET /v1/payments";
                    readonly summary: "List payments, with optional from and to (Unix seconds), count (default 10, maximum 100) and skip.";
                }, {
                    readonly name: "get_payment";
                    readonly request: "GET /v1/payments/{id}";
                    readonly summary: "Fetch one payment by its ID.";
                }, {
                    readonly name: "list_orders";
                    readonly request: "GET /v1/orders";
                    readonly summary: "List orders, with optional authorized, receipt, from, to, count (default 10, maximum 100) and skip.";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly by_hand: true;
                readonly requires: "Access to Accounts & Settings, Webhooks in the Razorpay Dashboard.";
                readonly setup: readonly ["In the Razorpay Dashboard, go to Accounts & Settings, then under Website and app settings click Webhooks.", "Click Add New Webhook.", "In the Webhook Setup pop-up, enter this as the URL: {events_url}", "Enter a Secret (optional on Razorpay's side, but needed here to verify deliveries) and paste the same value into the box below.", "Enter an Alert Email, which receives notices of failures and deactivation.", "Under Active Events, select the events you want.", "Click Create Webhook."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-Razorpay-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly examples: readonly [{
                    readonly name: "published Node SDK HMAC fixture";
                    readonly source: "https://raw.githubusercontent.com/razorpay/razorpay-node/master/test/utils/razorpay-utils.spec.js";
                    readonly at: "2026-12-07T00:00:00Z";
                    readonly secret: "123456";
                    readonly headers: {
                        readonly "X-Razorpay-Signature": "2fe04e22977002e6c7cb553adab8b460cb9e2a4970d5953cb27a8472752e3bbc";
                    };
                    readonly body: "{\"a\":1,\"b\":2,\"c\":{\"d\":3}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: null;
                        readonly id: null;
                        readonly account: null;
                    };
                }];
                readonly event_type: "{body.event}";
                readonly event_id: "{header.x-razorpay-event-id}";
                readonly occurred_at: {
                    readonly value: "{body.created_at}";
                    readonly unit: "s";
                };
            };
        };
        readonly credentials: {
            readonly api_keys: {
                readonly type: "secret";
                readonly label: "Razorpay API key";
                readonly permissions: "Full use of the Razorpay API for one account and one mode: Razorpay gives separate Test and Live key sets, and Test keys do not accept customer payments.";
                readonly two_secrets: {
                    readonly fields: readonly ["key_id", "key_secret"];
                    readonly reason: "Razorpay authenticates every API request with HTTP Basic, the Key ID as the username and the Key secret as the password.";
                    readonly join: "basic_pair";
                };
                readonly fields: readonly [{
                    readonly id: "key_id";
                    readonly label: "Key ID";
                    readonly secret: true;
                    readonly help: "Generated in the Razorpay Dashboard under Account & Settings, API Keys. Test and Live modes have separate keys.";
                }, {
                    readonly id: "key_secret";
                    readonly label: "Key secret";
                    readonly secret: true;
                    readonly help: "Shown only when the key is generated, so save it then.";
                }];
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Webhook secret";
                readonly permissions: "Proves an event came from Razorpay. Grants no access to Razorpay.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook secret";
                    readonly secret: true;
                    readonly help: "The Secret you typed when adding the webhook in the Dashboard. It does not need to be your API key secret. If you change it, use the old one to validate retries of older requests.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://razorpay.com/us/", "https://razorpay.com/docs/us/home.md", "https://razorpay.com/terms/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://razorpay.com/docs/us/api/authentication", "https://razorpay.com/docs/us/webhooks/setup-edit-payments", "https://razorpay.com/docs/us/webhooks/validate-test"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://razorpay.com/docs/us/api/payments/fetch-all-payments", "https://razorpay.com/docs/us/api/payments/fetch-with-id", "https://razorpay.com/docs/us/api/orders/fetch-all"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://razorpay.com/docs/us/webhooks/validate-test", "https://razorpay.com/docs/us/webhooks/setup-edit-payments", "https://razorpay.com/docs/us/webhooks/best-practices", "https://razorpay.com/docs/webhooks/payments.md", "https://razorpay.com/docs/us/webhooks.md", "https://razorpay.com/docs/webhooks/partners/onboarding-apis.md", "https://raw.githubusercontent.com/razorpay/razorpay-node/master/lib/utils/razorpay-utils.js", "https://raw.githubusercontent.com/razorpay/razorpay-node/master/test/utils/razorpay-utils.spec.js"];
                readonly quote: "The hash signature is calculated using HMAC with SHA256 algorithm";
            };
        };
    };
};
export default _default;
