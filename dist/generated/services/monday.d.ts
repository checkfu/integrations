declare const _default: {
    readonly format: 1;
    readonly id: "monday";
    readonly name: "monday.com";
    readonly reference: {
        readonly domain: "monday.com";
        readonly categories: readonly ["project-management"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.monday.com/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }, {
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly api: {
                readonly type: "graphql";
                readonly url: "https://api.monday.com/v2";
                readonly headers: {
                    readonly "API-Version": "2026-10";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "{token}";
                    };
                }];
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with monday.com";
                readonly permissions: "What the signed-in person can see and do in monday.com, narrowed to the permissions they approve on the consent screen. This sign-in is documented for the MCP server only.";
                readonly discover: "https://mcp.monday.com/mcp";
            };
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Personal API token";
                readonly permissions: "Everything the token's owner can do in monday.com.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal API token";
                    readonly secret: true;
                    readonly help: "In monday.com, click your profile picture, choose Developers, then API token and Show. Account admins can also use Administration, Connections, Personal API token.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://monday.com", "https://monday.com/newsroom/press-kit/logos", "https://developer.monday.com", "https://monday.com/pricing"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.monday.com/api-reference/docs/build-on-monday-with-ai", "https://developer.monday.com/api-reference/docs/integrate-with-monday-mcp.md"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.monday.com/api-reference/docs/authentication", "https://developer.monday.com/api-reference/docs/api-versioning.md"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.monday.com/api-reference/docs/authentication", "https://developer.monday.com/apps/docs/oauth"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.monday.com/api-reference/reference/webhooks", "https://developer.monday.com/apps/docs/integration-authorization"];
            };
        };
    };
};
export default _default;
