declare const _default: {
    readonly format: 1;
    readonly id: "pushbullet";
    readonly name: "Pushbullet";
    readonly reference: {
        readonly domain: "pushbullet.com";
        readonly categories: readonly ["messaging"];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Pushbullet access token";
                readonly permissions: "The token has full access to its Pushbullet account. The credential check and subscription action use read endpoints.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "Find the token in your Pushbullet Account Settings.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.pushbullet.com/v2";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Access-Token";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /users/me";
                    readonly account: "{iden}";
                };
                readonly actions: readonly [{
                    readonly name: "list_channel_subscriptions";
                    readonly request: "GET /subscriptions?active=true&limit=5";
                    readonly summary: "Read up to five active channel subscriptions for the current user.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.pushbullet.com/"];
                readonly quote: "Access-Token: <your_access_token_here>";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.pushbullet.com/"];
            };
            readonly oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.pushbullet.com/"];
                readonly quote: "https://api.pushbullet.com/oauth2/token";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.pushbullet.com/"];
                readonly quote: "wss://stream.pushbullet.com/websocket/<your_access_token_here>";
            };
            readonly limits: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.pushbullet.com/"];
                readonly quote: "Free accounts (without a Pro subscription) are limited to 500 pushes per month.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.oauth_json_exchange";
            readonly detail: "The vendor documents a JSON authorization-code token exchange. This definition uses the documented personal access token header.";
        }, {
            readonly surface: "api";
            readonly needs: "api.openapi_description";
            readonly detail: "The vendor publishes the REST reference and examples. A first-party OpenAPI document remains unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.websocket_client";
            readonly detail: "Pushbullet delivers realtime notifications over a WSS connection authenticated by an access token in the path. Normal pushes generate tickles, and clients can use modified_after to sync changed REST objects. A verifiable HTTP webhook remains unqualified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.vendor_endpoint";
            readonly detail: "A first-party Pushbullet MCP endpoint remains unverified.";
        }];
    };
};
export default _default;
