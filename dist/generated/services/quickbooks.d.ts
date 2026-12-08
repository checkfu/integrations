declare const _default: {
    readonly format: 1;
    readonly id: "quickbooks";
    readonly name: "QuickBooks Online";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "intuit.com";
        readonly categories: readonly ["accounting"];
        readonly surfaces: {
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "verifier_token";
                }];
                readonly requires: "An app in an Intuit developer account. Notifications arrive only for QuickBooks Online companies connected and authorized to the app through OAuth 2.0.";
                readonly setup: readonly ["Sign in to your Intuit developer account, choose My Hub, then App dashboard, and open the app.", "In the left navigation pane choose Webhooks, then Production for a live app or Development for sandbox and testing.", "Enter this as the Endpoint URL: {events_url}", "Open the Show webhooks dropdown, review the events and operations, and select the ones you want.", "Choose Save. The first notification can take up to five minutes to arrive.", "Copy the Verifier Token shown on the same page into the box below."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "intuit-signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly examples: readonly [{
                    readonly name: "Two CloudEvents signed using the published signature procedure";
                    readonly source: "https://developer.intuit.com/app/developer/qbo/docs/develop/webhooks/configure-webhooks";
                    readonly at: "2026-12-07T00:00:00Z";
                    readonly secret: "fixture-qbo-webhook-token";
                    readonly headers: {
                        readonly "intuit-signature": "4xkCJcYSn9vrLAGCnMcJnWyyeIPOwqrwUwuVoEMU8GY=";
                    };
                    readonly body: "[{\"specversion\":\"1.0\",\"id\":\"88cd52aa-33b6-4351-9aa4-47572edbd068\",\"source\":\"intuit.fixture\",\"type\":\"qbo.customer.created.v1\",\"datacontenttype\":\"application/json\",\"time\":\"2025-09-10T21:31:25.179Z\",\"intuitentityid\":\"1234\",\"intuitaccountid\":\"310687\",\"data\":{}},{\"specversion\":\"1.0\",\"id\":\"88cd52aa-33b6-4351-9aa4-47572edbd069\",\"source\":\"intuit.fixture\",\"type\":\"qbo.customer.created.v1\",\"datacontenttype\":\"application/json\",\"time\":\"2025-09-10T21:31:25.179Z\",\"intuitentityid\":\"1235\",\"intuitaccountid\":\"310688\",\"data\":{}}]";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: null;
                        readonly id: null;
                        readonly account: null;
                        readonly events: readonly [{
                            readonly event: "qbo.customer.created.v1";
                            readonly id: "88cd52aa-33b6-4351-9aa4-47572edbd068";
                            readonly account: "310687";
                        }, {
                            readonly event: "qbo.customer.created.v1";
                            readonly id: "88cd52aa-33b6-4351-9aa4-47572edbd069";
                            readonly account: "310688";
                        }];
                    };
                }];
                readonly batch: "body";
                readonly event_type: "{event.type}";
                readonly event_id: "{event.id}";
                readonly event_account: "{event.intuitaccountid}";
                readonly occurred_at: {
                    readonly value: "{event.time}";
                    readonly unit: "iso";
                };
                readonly by_hand: true;
                readonly types: readonly [{
                    readonly type: "qbo.customer.created.v1";
                    readonly summary: "A customer record was created in a connected QuickBooks company.";
                }];
            };
        };
        readonly credentials: {
            readonly verifier_token: {
                readonly type: "secret";
                readonly label: "Webhook verifier token";
                readonly permissions: "Shows that a notification came from Intuit for your app. Grants no access to QuickBooks. Anyone who holds the token can send notifications that are accepted.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Verifier token";
                    readonly secret: true;
                    readonly help: "In the Intuit developer account, open the app, choose Webhooks, then Development or Production, and copy the Verifier Token field. Sandbox and live apps have separate tokens.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://quickbooks.intuit.com/", "https://quickbooks.intuit.com/pricing/", "https://www.intuit.com/company/press-room/logos/", "https://www.intuit.com/legal/trademark", "https://digitalasset.intuit.com/render/content/dam/intuit/sa/en_us/quickbooks/brand-design-guidelines/quickbooks-brand-partners-design-guidelines.pdf", "https://developer.intuit.com/app/developer/qbo/docs/get-started", "https://status.quickbooks.intuit.com"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.intuit.com/app/developer/qbo/docs/develop/webhooks/configure-webhooks"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.intuit.com/app/developer/qbo/docs/develop/webhooks/configure-webhooks"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.intuit.com/app/developer/qbo/docs/develop/authentication-and-authorization/oauth-2.0"];
            };
        };
    };
};
export default _default;
