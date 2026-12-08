declare const _default: {
    readonly format: 1;
    readonly id: "canny";
    readonly name: "Canny";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "canny.io";
        readonly categories: readonly ["customer-support"];
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Canny";
                readonly discover: "https://api.canny.io/api/mcp/v1";
                readonly registration: "dynamic";
                readonly permissions: "Tools follow the signed-in user's Canny role. Canny requires a workspace owner to connect the first client.";
                readonly client: {
                    readonly setup: readonly ["Add the Canny MCP URL and complete OAuth in the browser with the intended workspace.", "MCP is included on current Free, Pro, and Business plans. Legacy plans require an add-on."];
                };
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Canny webhook signing secret";
                readonly permissions: "Verifies Canny deliveries. The REST API uses a separate API key.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                }];
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Canny company API key";
                readonly permissions: "Accesses the company data and write operations available to the company API key.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://api.canny.io/api/mcp/v1";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly requires: "Access to the company API settings and a webhook signing secret from those settings.";
                readonly setup: readonly ["In Canny, open Settings, then API. Add this webhook URL: {events_url}", "Copy the signing secret displayed on that page."];
                readonly verify: {
                    readonly type: "standard_webhooks";
                    readonly tolerance_seconds: 300;
                };
                readonly event_type: "{body.type}";
                readonly event_id: "{header.webhook-id}";
                readonly field_formats: {
                    readonly id: "opaque_id";
                };
                readonly occurred_at: {
                    readonly value: "{body.created}";
                    readonly unit: "iso";
                };
                readonly examples: readonly [{
                    readonly name: "Feedback post creation signed with Standard Webhooks";
                    readonly source: "https://developers.canny.io/api-reference#webhook-signatures";
                    readonly at: "2026-12-08T03:00:00Z";
                    readonly secret: "whsec_JSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSU=";
                    readonly headers: {
                        readonly "webhook-id": "canny_fixture_delivery";
                        readonly "webhook-timestamp": "1796698800";
                        readonly "webhook-signature": "v1,G0DL5BhYEky4z3Un0Rrmf70Mk+miJcG3AE2jG12lIqA=";
                    };
                    readonly body: "{\"created\":\"2026-12-08T03:00:00Z\",\"object\":{\"id\":\"fixture-post\",\"title\":\"Example feedback\"},\"objectType\":\"post\",\"type\":\"post.created\"}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "post.created";
                        readonly id: "canny_fixture_delivery";
                        readonly account: null;
                    };
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.canny.io/api-reference", "https://help.canny.io/en/articles/4195400-the-canny-api"];
                readonly quote: "including your secret API key";
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.canny.io/api-reference#webhook-signatures"];
                readonly quote: "Pass it the raw request body exactly as received";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://help.canny.io/en/articles/13063190-canny-mcp-server"];
                readonly quote: "The MCP Server supports dynamic client registration";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "mcp";
            readonly needs: "oauth.canny_owner_consent";
            readonly detail: "Public discovery advertises dynamic registration and S256. Verify consent and tool access with the intended Canny workspace.";
        }, {
            readonly surface: "api";
            readonly needs: "api.body_credential";
            readonly detail: "Canny puts the apiKey in the POST body. The existing outbound credential planner needs body-field custody before enabling API requests.";
        }, {
            readonly surface: "events";
            readonly needs: "events.canny_company_admission";
            readonly detail: "Verify the company scope of the signing secret and live delivery and rotation with an owner. The legacy nonce-only proof leaves the payload unsigned.";
        }];
    };
};
export default _default;
