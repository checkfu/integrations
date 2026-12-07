declare const _default: {
    readonly format: 1;
    readonly id: "toggl-track";
    readonly name: "Toggl Track";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "toggl.com";
        readonly categories: readonly ["productivity", "project-management"];
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Toggl Track API token";
                readonly permissions: "The personal token acts as the Toggl Track user. The user's workspace role also limits which events a subscription can receive.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Toggl Track API token";
                    readonly secret: true;
                    readonly help: "Copy the API token at the bottom of your Toggl Track Profile page.";
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Toggl Track webhook signing secret";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook signing secret";
                    readonly secret: true;
                    readonly help: "Use the signing secret for this subscription. Use a different secret for each webhook endpoint.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.track.toggl.com/api/v9";
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{token}";
                            readonly password: "api_token";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /me?with_related_data=false";
                    readonly account: "{id}";
                };
                readonly actions: readonly [{
                    readonly name: "read_current_time_entry";
                    readonly request: "GET /me/time_entries/current";
                    readonly summary: "Read the authenticated user's single running time entry when one exists.";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly setup: readonly ["In Toggl Track, open Integrations → Webhooks and select the workspace and events for the subscription.", "Use this callback URL: {events_url}", "Enter a signing secret or copy the generated Signing Secret for this subscription.", "Complete Toggl Track's asynchronous validation using the validation code from the PING delivery."];
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-Webhook-Signature-256";
                    readonly header_format: "sha256={signature}";
                    readonly signed_content: "{body}";
                };
                readonly examples: readonly [{
                    readonly name: "Toggl Track published signed PING code example";
                    readonly source: "https://engineering.toggl.com/docs/track/webhooks_start/validating_received_events/";
                    readonly at: "2022-06-25T03:58:10.207Z";
                    readonly secret: "PGuRrhCFajIyEvFlreKL";
                    readonly headers: {
                        readonly "Content-Type": "application/json";
                        readonly "X-Webhook-Signature-256": "sha256=bf829606cda0ca6923defb5ca70a43135adc7e8887486a201a19cb50ca6006b1";
                    };
                    readonly body: "{\"event_id\":0,\"created_at\":\"2022-06-25T03:58:10.207820267Z\",\"creator_id\":6,\"metadata\":{\"request_type\":\"POST\",\"event_user_id\":6},\"payload\":\"ping\",\"subscription_id\":6,\"timestamp\":\"2022-06-25T03:58:10.207820267Z\",\"url_callback\":\"https://callback-url.com\"}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: null;
                        readonly id: null;
                        readonly account: null;
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://engineering.toggl.com/docs/authentication/", "https://engineering.toggl.com/docs/track/webhooks_start/authentication/", "https://support.toggl.com/en-us/article/where-is-my-api-key-located-e9ki6p/"];
                readonly quote: "Authorization: Basic base64_encode(<user api token>:api_token)";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://engineering.toggl.com/docs/track/api/me/", "https://engineering.toggl.com/docs/track/api/time_entries/", "https://engineering.toggl.com/docs/track/openapi/", "https://engineering.toggl.com/assets/files/api-414f9f190521537886c5a022ac20b92d.json"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://engineering.toggl.com/docs/track/webhooks_start/validating_received_events/"];
                readonly quote: "Signature has the form of sha256={value} where value is a HMAC hash based on SHA256 algorithm + secret + full body.";
            };
            readonly registration: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://engineering.toggl.com/docs/track/webhooks_start/authentication/", "https://engineering.toggl.com/docs/track/webhooks/subscriptions/", "https://engineering.toggl.com/docs/track/webhooks_start/request_examples/", "https://engineering.toggl.com/docs/track/webhooks_start/event_filters/", "https://engineering.toggl.com/assets/files/webhooks-479d375ba167e9f885df9356e34a7c4e.json", "https://support.toggl.com/en-us/article/toggl-track-webhooks-115x8oi/"];
                readonly quote: "You must authenticate to the Webhooks API using the HTTP Basic Auth mechanism.";
            };
            readonly activation: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://engineering.toggl.com/docs/track/webhooks_start/url_endpoint_validation/", "https://engineering.toggl.com/docs/track/webhooks/validate/"];
                readonly quote: "{\"validation_code\": \"<validation_code>\"}";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.toggl.com/toggl-mcp-and-cli", "https://docs.toggl.com/which-toggl-app-should-i-use"];
                readonly quote: "Toggl Track is a separate product.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.toggl_swagger_import";
            readonly detail: "Toggl publishes Swagger 2.0 for Track and webhooks. The current importer expects OpenAPI 3.0 or 3.1. The check and action use the documented Track API host.";
        }, {
            readonly surface: "events";
            readonly needs: "events.toggl_callback_validation";
            readonly detail: "POST /webhooks/api/v1/subscriptions/{workspace_id} creates a subscription and DELETE on its subscription ID removes it. Activation requires a JSON response echoing validation_code or a separate validation request with the code from the PING. The catalog verifies delivery signatures and documents activation by hand.";
        }, {
            readonly surface: "events";
            readonly needs: "events.toggl_delivery_metadata";
            readonly detail: "The signed payload carries a numeric event ID and an ISO 8601 delivery timestamp. The current verifier does not normalize that ID or apply a freshness window to that timestamp. The signed PING fixture does not identify a business event.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.toggl_track_endpoint";
            readonly detail: "The vendor's remote MCP connects to the newer Toggl product. Toggl Track has a separate workspace and API.";
        }];
    };
};
export default _default;
