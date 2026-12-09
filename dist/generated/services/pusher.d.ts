declare const _default: {
    readonly format: 1;
    readonly id: "pusher";
    readonly name: "Pusher Channels";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "pusher.com";
        readonly categories: readonly ["communications", "infrastructure"];
        readonly credentials: {
            readonly app_secret: {
                readonly type: "secret";
                readonly label: "Channels app secret";
                readonly permissions: "Verifies webhook bodies for this Channels app. The same app secret can authorize Channels API operations.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Channels app secret";
                    readonly secret: true;
                    readonly help: "Use the active token's secret from the Channels app dashboard.";
                }];
            };
        };
        readonly surfaces: {
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "app_secret";
                }];
                readonly requires: "A Pusher Channels app and permission to configure its webhooks.";
                readonly setup: readonly ["In the Channels app dashboard, open Webhooks and add the URL {events_url}.", "Choose the event types to deliver. Use the secret of the app token that signs the deliveries."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-Pusher-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                    readonly timestamp: {
                        readonly unit: "ms";
                        readonly value: "{body.time_ms}";
                        readonly tolerance_seconds: 300;
                    };
                };
                readonly batch: "body.events";
                readonly event_type: "{event.name}";
                readonly deliveries_repeat: true;
                readonly types: readonly [{
                    readonly type: "channel_occupied";
                    readonly summary: "A channel gained its first subscriber.";
                }, {
                    readonly type: "channel_vacated";
                    readonly summary: "A channel lost its last subscriber.";
                }, {
                    readonly type: "cache_miss";
                    readonly summary: "A subscriber joined an empty cache channel.";
                }, {
                    readonly type: "member_added";
                    readonly summary: "A member joined a presence channel.";
                }, {
                    readonly type: "member_removed";
                    readonly summary: "A member left a presence channel.";
                }, {
                    readonly type: "client_event";
                    readonly summary: "A client sent an event to a private or presence channel.";
                }, {
                    readonly type: "subscription_count";
                    readonly summary: "A channel reported a change in subscriber count.";
                }];
                readonly examples: readonly [{
                    readonly name: "Node SDK signed channel event";
                    readonly source: "https://github.com/pusher/pusher-http-node/blob/076bc1ffa80e4b8ad969bc4505b314ebb70dcf9b/tests/integration/webhook.js";
                    readonly at: "2014-06-19T10:58:30.755Z";
                    readonly secret: "tofu";
                    readonly headers: {
                        readonly "Content-Type": "application/json";
                        readonly "X-Pusher-Key": "123456789";
                        readonly "X-Pusher-Signature": "c17257e92037cd7de407ebc1ed174ceb7b2e518db127f44411b9ffc4f5b28cc5";
                    };
                    readonly body: "{\"time_ms\":1403175510755,\"events\":[{\"channel\":\"test_channel\",\"name\":\"channel_vacated\"}]}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: null;
                        readonly id: null;
                        readonly account: null;
                        readonly events: readonly [{
                            readonly event: "channel_vacated";
                            readonly id: null;
                            readonly account: null;
                        }];
                    };
                }];
            };
        };
        readonly sources: {
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://pusher.com/docs/channels/server_api/webhooks/", "https://github.com/pusher/pusher-http-node/blob/076bc1ffa80e4b8ad969bc4505b314ebb70dcf9b/tests/integration/webhook.js"];
                readonly quote: "A HMAC SHA256 hex digest formed by signing the POST payload (body) with the token’s secret.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.owner_app_delivery";
            readonly detail: "Check an owner app's mixed event batch, token rotation and retry handling. The app key header is unsigned and the provider does not supply per-event IDs.";
        }, {
            readonly surface: "api";
            readonly needs: "api.signed_query_credential";
            readonly detail: "The Channels HTTP API requires a timestamped request signature. The catalog does not prepare that authorization.";
        }];
    };
};
export default _default;
