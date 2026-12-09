declare const _default: {
    readonly format: 1;
    readonly id: "miro";
    readonly name: "Miro";
    readonly reference: {
        readonly domain: "miro.com";
        readonly categories: readonly ["whiteboards"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.miro.com/";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/miroapp/api-clients/main/packages/generator/spec.json";
                readonly document_operations: readonly ["listUsers"];
                readonly base_url: "https://api.miro.com";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/oauth-token";
                    readonly account: "{user.name}";
                };
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Miro";
                readonly permissions: "The boards the signed-in person can open in the team they choose during sign-in. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.miro.com/";
                readonly registration: "dynamic";
            };
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Access token";
                readonly permissions: "The boards and teams the token's app was installed on, limited to the scopes ticked on that app in Miro (for example boards:read and boards:write).";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "In Miro open Settings, then Your apps, choose your app, and use Install app and get OAuth token at the bottom of the app settings page.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://miro.com/", "https://miro.com/pricing/", "https://miro.com/legal/terms-of-service/", "https://developers.miro.com/llms.txt", "https://developers.miro.com/docs/introduction", "https://status.miro.com/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.miro.com/docs/connecting-to-miro-mcp", "https://developers.miro.com/docs/miro-mcp", "https://developers.miro.com/docs/rest-api-build-your-first-hello-world-app", "https://developers.miro.com/reference/exchange-authorization-code-with-access-token.md", "https://raw.githubusercontent.com/miroapp/api-clients/main/packages/generator/spec.json"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.miro.com/docs/connecting-to-miro-mcp", "https://developers.miro.com/docs/miro-mcp"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.miro.com/reference/get-access-token-context.md", "https://developers.miro.com/reference/overview.md", "https://raw.githubusercontent.com/miroapp/api-clients/main/packages/generator/spec.json"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.miro.com/changelog/removed-experimental-webhooks-support", "https://developers.miro.com/docs/set-up-a-test-endpoint-for-webhooks"];
            };
        };
    };
};
export default _default;
