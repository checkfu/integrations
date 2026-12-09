declare const _default: {
    readonly format: 1;
    readonly id: "synthesia";
    readonly name: "Synthesia";
    readonly reference: {
        readonly domain: "synthesia.io";
        readonly categories: readonly ["video"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Synthesia Video API key";
                readonly permissions: "The check lists one accessible video. Select only the video read permission where key scopes are available.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Video API key";
                    readonly secret: true;
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Synthesia MCP";
                readonly permissions: "The hosted tools can act on videos in your authorized workspace. Review the consent before connecting.";
                readonly discover: "https://mcp.synthesia.io/mcp";
                readonly registration: "dynamic";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.synthesia.io/docs/video-api-reference/videos/list-videos";
                readonly base_url: "https://api.synthesia.io/v2";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.synthesia.io/v2/videos?limit=1";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly videos: readonly [];
                            };
                            readonly account: null;
                        };
                        readonly action: "list_first_video";
                        readonly denied_status: 403;
                    }];
                    readonly request: "GET /videos?limit=1";
                    readonly response_fields: readonly ["videos"];
                };
                readonly actions: readonly [{
                    readonly name: "list_first_video";
                    readonly request: "GET /videos?limit=1";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read metadata for up to one accessible video.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.synthesia.io/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.synthesia.io/docs/video-api-reference/videos/list-videos", "https://developers.synthesia.io/docs/scopes"];
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.synthesia.io/docs/synthesia-mcp", "https://mcp.synthesia.io/.well-known/oauth-protected-resource/mcp", "https://login.synthesia.io/.well-known/oauth-authorization-server"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.synthesia.io/docs/verifying-synthesia-signatures", "https://developers.synthesia.io/docs/webhook-events"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.synthesia_owner_video_receipt";
            readonly detail: "Verify a video-list response with an authorized key in a controlled workspace.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.synthesia_owner_consent";
            readonly detail: "Complete OAuth consent and tool discovery in an authorized workspace.";
        }, {
            readonly surface: "events";
            readonly needs: "events.synthesia_delivery_identity";
            readonly detail: "Confirm timestamp serialization, a replay-stable event identity, and owner-authorized registration and removal.";
        }];
    };
};
export default _default;
