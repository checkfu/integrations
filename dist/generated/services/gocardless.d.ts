declare const _default: {
    readonly format: 1;
    readonly id: "gocardless";
    readonly name: "GoCardless";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "gocardless.com";
        readonly categories: readonly ["payments"];
        readonly settings: readonly [{
            readonly id: "environment";
            readonly label: "GoCardless environment";
            readonly default: "live";
            readonly choices: readonly [{
                readonly value: "live";
                readonly label: "Live";
                readonly hosts: {
                    readonly api: "api.gocardless.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "sandbox";
                readonly label: "Sandbox";
                readonly hosts: {
                    readonly api: "api-sandbox.gocardless.com";
                };
                readonly surfaces: readonly ["api"];
            }];
        }, {
            readonly id: "event_id";
            readonly label: "GoCardless event ID";
            readonly placeholder: "EV123";
            readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
            readonly help: "Select one existing event in this environment to check read access.";
        }];
        readonly credentials: {
            readonly token: {
                readonly type: "secret";
                readonly label: "GoCardless API access token";
                readonly permissions: "Use a read-only access token for the intended account and environment. The check reads one event visible to that token.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API access token";
                    readonly secret: true;
                    readonly help: "Create a read-only access token in Developers in the intended dashboard.";
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "GoCardless webhook endpoint secret";
                readonly permissions: "Verifies only deliveries signed for the configured webhook endpoint.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook endpoint secret";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{environment.api}";
                readonly headers: {
                    readonly "GoCardless-Version": "2015-07-06";
                };
                readonly accepts: readonly [{
                    readonly credential: "token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /events/{event_id}";
                    readonly response_fields: readonly ["events.id"];
                };
                readonly actions: readonly [{
                    readonly name: "get_event";
                    readonly request: "GET /events/{event_id}";
                    readonly summary: "Read one event with its cause, resource links, and metadata. Event content depends on the underlying payment, mandate, refund, or customer activity.";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly by_hand: true;
                readonly setup: readonly ["In Developers, open Webhooks and add the HTTPS endpoint: {events_url}", "Open the endpoint and copy the endpoint secret."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "Webhook-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly batch: "body.events";
                readonly event_type: "{event.resource_type}.{event.action}";
                readonly event_id: "{event.id}";
                readonly event_account: "{event.links.organisation}";
                readonly field_formats: {
                    readonly id: "opaque_id";
                    readonly account: "opaque_id";
                };
                readonly examples: readonly [{
                    readonly name: "Synthetic two-event batch based on the documented delivery";
                    readonly source: "https://docs.gocardless.com/docs/getting-started/stay-up-to-date-with-webhooks#build-a-webhook-handler";
                    readonly at: "2026-12-08T00:00:00Z";
                    readonly secret: "fixture-gocardless-signing-secret";
                    readonly headers: {
                        readonly "Webhook-Signature": "25d59225e41ddd1b2292be82529c38fb6e37ad577e55097623d82539e9e06148";
                    };
                    readonly body: "{\"events\":[{\"id\":\"EV123\",\"created_at\":\"2014-08-04T12:00:00.000Z\",\"action\":\"cancelled\",\"resource_type\":\"mandates\",\"links\":{\"mandate\":\"MD123\",\"organisation\":\"OR123\"}},{\"id\":\"EV124\",\"created_at\":\"2014-08-04T12:01:00.000Z\",\"action\":\"failed\",\"resource_type\":\"payments\",\"links\":{\"payment\":\"PM123\"}}]}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: null;
                        readonly id: null;
                        readonly account: null;
                        readonly events: readonly [{
                            readonly event: "mandates.cancelled";
                            readonly id: "EV123";
                            readonly account: "OR123";
                        }, {
                            readonly event: "payments.failed";
                            readonly id: "EV124";
                            readonly account: null;
                        }];
                    };
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.gocardless.com/docs/api-reference", "https://docs.gocardless.com/docs/api-reference/event", "https://docs.gocardless.com/docs/getting-started/set-up"];
                readonly quote: "GoCardless-Version: 2015-07-06";
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.gocardless.com/docs/getting-started/stay-up-to-date-with-webhooks", "https://docs.gocardless.com/docs/api-reference/webhooks"];
                readonly quote: "Compute the signature yourself using the POST body and your webhook endpoint secret";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.gocardless_owner_event";
            readonly detail: "Verify a read-only token against one event in the token’s account and environment.";
        }, {
            readonly surface: "events";
            readonly needs: "events.gocardless_owner_batch";
            readonly detail: "Verify live batch delivery and deduplication by the documented event ID across repeat deliveries. A verified item can lack an organisation ID, so check which event families supply the routing key.";
        }];
    };
};
export default _default;
