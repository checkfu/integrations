declare const _default: {
    readonly format: 1;
    readonly id: "heygen";
    readonly name: "HeyGen";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "heygen.com";
        readonly categories: readonly ["video"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "HeyGen API key";
                readonly permissions: "The key can be full, read-only or restricted to selected scopes. Reading the current key works with any active key. Managing webhook endpoints requires webhooks:write.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create or rotate the key in the HeyGen developer platform API keys page.";
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Webhook endpoint signing secret";
                readonly permissions: "Verifies an endpoint’s notifications and grants no API access.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly help: "Save the endpoint secret from the create or rotate response.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.heygen.com";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-Api-Key";
                        readonly value: "{key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v3/api_keys/self";
                    readonly response_fields: readonly ["data.scope_mode"];
                    readonly expect: {
                        readonly "data.status": "active";
                    };
                };
                readonly actions: readonly [{
                    readonly name: "get_key_permissions";
                    readonly request: "GET /v3/api_keys/self";
                    readonly summary: "Read the current API key’s status, name, scope mode, permissions and expiry metadata.";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly by_hand: true;
                readonly setup: readonly ["Register an HTTPS webhook endpoint and choose the events it should deliver.", "Keep the signing secret returned when you create the endpoint."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{body.event_type}";
                readonly event_id: "{header.x-heygen-event-id}";
                readonly types: readonly [{
                    readonly type: "avatar_video.success";
                    readonly summary: "An avatar video completed.";
                }, {
                    readonly type: "avatar_video.fail";
                    readonly summary: "An avatar video failed.";
                }];
                readonly examples: readonly [{
                    readonly name: "Avatar completion signed with the published Node verifier";
                    readonly source: "https://developers.heygen.com/docs/webhooks#verifying-payloads";
                    readonly at: "2026-12-08T00:00:00Z";
                    readonly secret: "fixture-heygen-endpoint-secret";
                    readonly headers: {
                        readonly signature: "ef26846ad1849af2845bd2ab14e5fca8459effa55dfe8b1c0909bf00d535062a";
                        readonly "x-heygen-event-id": "fixture-unsigned-event-id";
                    };
                    readonly body: "{\"event_type\":\"avatar_video.success\",\"event_data\":{\"video_id\":\"fixture-video\",\"url\":\"https://download.example/video.mp4\",\"gif_download_url\":\"https://download.example/video.gif\",\"video_page_url\":\"https://app.heygen.com/videos/fixture-video\",\"video_share_page_url\":\"https://app.heygen.com/share/fixture-video\",\"folder_id\":null,\"callback_id\":null}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "avatar_video.success";
                        readonly id: null;
                        readonly account: null;
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.heygen.com/docs/api-key"];
                readonly quote: "All HeyGen API requests authenticate via the X-Api-Key header.";
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.heygen.com/docs/reference/get-current-api-key"];
                readonly quote: "/v3/api_keys/self";
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.heygen.com/docs/webhooks", "https://developers.heygen.com/docs/webhook-events", "https://developers.heygen.com/docs/webhook-retries", "https://developers.heygen.com/docs/reference/create-webhook-endpoint", "https://developers.heygen.com/docs/reference/delete-webhook-endpoint"];
                readonly quote: "Hex-encoded HMAC-SHA256 of the raw request body";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.heygen.com/docs/mcp/overview"];
                readonly quote: "Invalid redirect_uri";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.heygen_owner_key";
            readonly detail: "Verify a live response for a restricted API key.";
        }, {
            readonly surface: "events";
            readonly needs: "events.heygen_routing";
            readonly detail: "The event ID is an unsigned header. Confirm a trusted replay key before enabling automatic routing. One-off callbacks are unsigned.";
        }, {
            readonly surface: "events";
            readonly needs: "events.heygen_registration";
            readonly detail: "Verify endpoint creation and removal with a scoped owner key and a receipt for the selected callback.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.heygen_client_registration";
            readonly detail: "The published OAuth endpoint only allows supported agent callbacks. Customer-facing apps and gateways need the API unless the vendor adds general-client registration.";
        }];
    };
};
export default _default;
