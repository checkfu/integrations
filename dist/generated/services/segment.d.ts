declare const _default: {
    readonly format: 1;
    readonly id: "segment";
    readonly name: "Segment";
    readonly reference: {
        readonly domain: "segment.com";
        readonly categories: readonly ["analytics"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{region.api}";
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /";
                    readonly account: "{data.workspace.name}";
                };
                readonly refused: readonly [{
                    readonly status: 403;
                }];
                readonly actions: readonly [{
                    readonly name: "get_workspace";
                    readonly request: "GET /";
                    readonly summary: "Get the workspace the token belongs to: data.workspace holds its id, name and slug. The token is scoped to one workspace, so no other is returned.";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "shared_secret";
                }];
                readonly requires: "A Webhooks destination added to a source in the workspace, with a shared secret entered in its advanced settings.";
                readonly setup: readonly ["From the Destinations page in the Segment app, click Add Destination, search for Webhooks, and confirm the source to connect.", "Enter this as one of the Webhook URLs (up to five are allowed): {events_url}", "Add any header values you want sent with the requests.", "Enter a shared secret in the advanced settings, and copy the same value into the box below.", "Toggle on Webhooks. Segment then starts sending the requests its API receives."];
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "hmac_sha1";
                    readonly encoding: "hex";
                    readonly header: "X-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{body.type}";
                readonly types: readonly [{
                    readonly type: "page";
                    readonly summary: "A page call, sent when a source forwards one to the Webhooks destination.";
                }, {
                    readonly type: "screen";
                    readonly summary: "A screen call, sent when a source forwards one to the Webhooks destination.";
                }, {
                    readonly type: "identify";
                    readonly summary: "An identify call, sent when a source forwards one. Personas audience updates are also sent as identify calls.";
                }, {
                    readonly type: "track";
                    readonly summary: "A track call, sent when a source forwards one to the Webhooks destination.";
                }, {
                    readonly type: "alias";
                    readonly summary: "An alias call, sent when a source forwards one to the Webhooks destination.";
                }, {
                    readonly type: "group";
                    readonly summary: "A group call, sent when a source forwards one to the Webhooks destination.";
                }, {
                    readonly type: "delete";
                    readonly summary: "A deletion request was created for an affected source that has webhooks enabled.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Region";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US-based Workspaces";
                readonly hosts: {
                    readonly api: "api.segmentapis.com";
                };
                readonly surfaces: readonly ["api", "events"];
            }, {
                readonly value: "eu";
                readonly label: "EU-based Workspaces";
                readonly hosts: {
                    readonly api: "eu1.api.segmentapis.com";
                };
                readonly surfaces: readonly ["api", "events"];
            }];
        }];
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Public API token";
                readonly permissions: "Whatever the token's permissions allow in the one Segment workspace it was created in. A Public API token is scoped to that workspace and has its own identity and set of permissions.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Public API token";
                    readonly secret: true;
                    readonly help: "In the Segment app, choose the workspace, open Settings, then the Access Management tab, then Tokens, and create a token. Choose a Public API token, not a Config API token.";
                }];
            };
            readonly shared_secret: {
                readonly type: "secret";
                readonly label: "Webhook shared secret";
                readonly permissions: "Proves a delivery came from Segment's Webhooks destination. Grants no access to Segment.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Shared secret";
                    readonly secret: true;
                    readonly help: "The value you typed into the Shared Secret field in the Webhooks destination's advanced settings. Segment signs requests only when one is set.";
                }];
            };
        };
        readonly sources: {
            readonly settings: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://docs.segmentapis.com/tag/Getting-Started/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.segmentapis.com/tag/Getting-Started/", "https://docs.segmentapis.com/tag/Authentication/"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.segmentapis.com/tag/Getting-Started/", "https://docs.segmentapis.com/tag/Workspaces"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://segment.com/docs/connections/destinations/catalog/webhooks/"];
            };
        };
    };
};
export default _default;
