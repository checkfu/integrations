declare const _default: {
    readonly format: 1;
    readonly id: "brex";
    readonly name: "Brex";
    readonly reference: {
        readonly domain: "brex.com";
        readonly categories: readonly ["payments"];
        readonly surfaces: {
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly setup: readonly ["Register the endpoint with the Brex Webhooks API: send a request to register a webhook (POST /v1/webhooks) with the URL {events_url} and the event types you want. Brex allows one webhook endpoint per customer, which may subscribe to several event types.", "Request the webhook signing secrets from the Webhooks API (GET /v1/webhooks/secrets) and copy the secret into the box below."];
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "Webhook-Signature";
                    readonly header_format: "v1,{signature}";
                    readonly header_separator: " ";
                    readonly signed_content: "{header.Webhook-Id}.{header.Webhook-Timestamp}.{body}";
                    readonly secret: {
                        readonly decode: "base64";
                    };
                    readonly timestamp: {
                        readonly value: "{header.Webhook-Timestamp}";
                        readonly unit: "s";
                        readonly tolerance_seconds: "host";
                    };
                };
                readonly event_type: "{body.event_type}";
                readonly event_id: "{header.Webhook-Id}";
                readonly types: readonly [{
                    readonly type: "REFERRAL_CREATED";
                    readonly summary: "Triggered once a referral is created, whether by API or mobile/web.";
                }, {
                    readonly type: "REFERRAL_ACTIVATED";
                    readonly summary: "Triggered when a referred contact signs up for Brex using your referral link.";
                }, {
                    readonly type: "REFERRAL_APPLICATION_STATUS_CHANGED";
                    readonly summary: "Triggered when the product application status is changed.";
                }, {
                    readonly type: "TRANSFER_PROCESSED";
                    readonly summary: "Triggered when a transfer is successfully received.";
                }, {
                    readonly type: "TRANSFER_FAILED";
                    readonly summary: "Triggered when a transfer fails.";
                }, {
                    readonly type: "USER_UPDATED";
                    readonly summary: "Triggered when a user is updated.";
                }];
            };
        };
        readonly credentials: {
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Webhook signing secret";
                readonly permissions: "Proves an event came from Brex. Grants no access to Brex.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly placeholder: "base64...";
                    readonly pattern: "^[A-Za-z0-9+/]+={0,2}$";
                    readonly help: "Returned by the Brex Webhooks API in a request for the webhook secrets (GET /v1/webhooks/secrets). During key rotation two secrets are returned; paste the one in use.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.brex.com", "https://www.brex.com/journal/press", "https://www.brex.com/pricing.md", "https://www.brex.com/legal/platform-agreement", "https://developer.brex.com/llms.txt", "https://status.brex.com"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.brex.com/guides/webhooks.md"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.brex.com/guides/webhooks.md"];
            };
        };
    };
};
export default _default;
