declare const _default: {
    readonly format: 1;
    readonly id: "hunter";
    readonly name: "Hunter";
    readonly reference: {
        readonly domain: "hunter.io";
        readonly categories: readonly ["email", "sales"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Hunter personal API key";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Copy the key from Account, then API.";
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Hunter MCP";
                readonly discover: "https://mcp.hunter.io/mcp";
                readonly registration: "dynamic";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://hunter.io/openapi.json";
                readonly document_operations: readonly ["listTags"];
                readonly base_url: "https://api.hunter.io/v2";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-API-KEY";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /account-stats";
                    readonly account: "{data.id}";
                };
                readonly actions: readonly [{
                    readonly name: "count_domain_emails";
                    readonly request: "GET /email-count?domain={domain}";
                    readonly summary: "Count the addresses Hunter knows for a domain without returning individual addresses.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.hunter.io/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }, {
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-API-Key";
                        readonly value: "{token}";
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://hunter.io/api-documentation#authentication"];
                readonly quote: "in the X-API-KEY header, or in the Authorization header";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://hunter.io/api-documentation#account-stats", "https://hunter.io/api-documentation#email-count", "https://hunter.io/openapi.json"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://hunter.io/api-documentation#mcp-authentication"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://hunter.io/api-documentation#webhook-deliveries-identity"];
                readonly quote: "Hunter does not sign the requests: there is no signature header and no secret.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.path_token";
            readonly detail: "The vendor recommends a random token in the callback path. A message ID can recur in multiple deliveries and identifies the message only.";
        }];
    };
};
export default _default;
