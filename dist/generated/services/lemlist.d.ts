declare const _default: {
    readonly format: 1;
    readonly id: "lemlist";
    readonly name: "Lemlist";
    readonly reference: {
        readonly domain: "lemlist.com";
        readonly categories: readonly ["email", "sales"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Lemlist API key";
                readonly fields: readonly [{
                    readonly id: "api_key";
                    readonly label: "API key";
                    readonly secret: true;
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Lemlist MCP";
                readonly discover: "https://app.lemlist.com/mcp";
                readonly registration: "dynamic";
                readonly client: {
                    readonly setup: readonly ["Use a client name other than the reserved Lemlist name."];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://developer.lemlist.com/api-reference/openapi/v2.json";
                readonly document_operations: readonly ["listViews"];
                readonly base_url: "https://api.lemlist.com/api";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly basic: {
                            readonly username: "";
                            readonly password: "{api_key}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /team/credits";
                };
                readonly actions: readonly [{
                    readonly name: "list_campaigns";
                    readonly request: "GET /campaigns?version=v2&limit=10";
                    readonly summary: "List up to ten campaigns.";
                }];
            };
            readonly mcp: {
                readonly url: "https://app.lemlist.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }, {
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-API-Key";
                        readonly value: "{api_key}";
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.lemlist.com/api-reference/getting-started/authentication"];
                readonly quote: "The login (username) is always empty.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.lemlist.com/api-reference/endpoints/team/get-team-credits", "https://developer.lemlist.com/api-reference/endpoints/campaigns/get-many-campaigns", "https://developer.lemlist.com/api-reference/openapi/v2.json"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.lemlist.com/mcp/setup"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.lemlist.com/api-reference/endpoints/webhooks/add-webhook"];
                readonly quote: "Sent back to your endpoint as a secret field in the JSON body of every webhook call";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.shared_token";
            readonly detail: "The registration secret is echoed in the request body. It establishes shared-token proof, and rotation requires recreating the registration.";
        }];
    };
};
export default _default;
