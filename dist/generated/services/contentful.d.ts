declare const _default: {
    readonly format: 1;
    readonly id: "contentful";
    readonly name: "Contentful";
    readonly reference: {
        readonly domain: "contentful.com";
        readonly categories: readonly ["cms"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.contentful.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.contentful.com";
                readonly accepts: readonly [{
                    readonly credential: "token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /users/me";
                    readonly account: "{email}";
                };
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Contentful";
                readonly permissions: "What the signed-in person can already do in Contentful. This sign-in works on the MCP server only.";
                readonly discover: "https://mcp.contentful.com/mcp";
            };
            readonly token: {
                readonly type: "secret";
                readonly label: "Contentful personal access token";
                readonly permissions: "What the token's owner can do in the spaces and environments the token reaches, through requests the app writes itself to the Content Management API.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                    readonly help: "Create a Content Management API token in the Contentful web app, under Settings, CMA tokens, and copy it when it is shown.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.contentful.com", "https://www.contentful.com/developers/docs/", "https://www.contentful.com/developers/changelog/", "https://www.contentful.com/legal/intellectual-property/trademark-and-brand-use-policy/", "https://www.contentful.com/newsroom/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.contentful.com/developers/docs/tools/mcp-server/"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.contentful.com/developers/docs/tools/mcp-server/"];
            };
            readonly api: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://www.contentful.com/developers/docs/references/content-management-api/overview.md", "https://www.contentful.com/developers/docs/references/authentication.md", "https://www.contentful.com/developers/docs/references/content-management-api/users/get-the-authenticated-user.md"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.contentful.com/developers/docs/extensibility/webhooks/request-verification.md", "https://www.contentful.com/developers/docs/extensibility/webhooks/headers.md"];
            };
        };
    };
};
export default _default;
