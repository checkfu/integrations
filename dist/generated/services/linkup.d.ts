declare const _default: {
    readonly format: 1;
    readonly id: "linkup";
    readonly name: "Linkup";
    readonly reference: {
        readonly domain: "linkup.so";
        readonly categories: readonly ["infrastructure"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Linkup API key";
                readonly permissions: "Uses the Linkup account belonging to the key. The named API request reads the current credit balance. The hosted MCP tools can consume credits for search, fetch, and long-running research.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Linkup API key";
                    readonly secret: true;
                    readonly help: "Create a key in your Linkup account dashboard and send it in the HTTP Authorization header.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.linkup.so";
                readonly url: "https://docs.linkup.so/pages/documentation/endpoints/account/balance.md";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/credits/balance";
                    readonly response_fields: readonly ["balance"];
                };
                readonly actions: readonly [{
                    readonly name: "get_credit_balance";
                    readonly request: "GET /v1/credits/balance";
                    readonly summary: "Read the Linkup account's current credit balance.";
                    readonly response_media_type: "application/json";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.linkup.so/mcp";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
        };
        readonly sources: {
            readonly availability: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.linkup.so/", "https://status.linkup.so/", "https://www.linkup.so/pricing"];
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.linkup.so/pages/documentation/platform/authentication.md"];
                readonly quote: "Bearer token in the `Authorization` header";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.linkup.so/pages/documentation/endpoints/account/balance.md", "https://api.linkup.so/v1/openapi.json"];
                readonly quote: "The number of credits remaining in your account.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.linkup.so/pages/integrations/mcp/mcp", "https://github.com/LinkupPlatform/js-mcp-server"];
                readonly quote: "Authorization: Bearer YOUR_API_KEY";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.linkup_owner_balance_receipt";
            readonly detail: "The bounded balance request returned 401 anonymously. An owner-key receipt remains unverified. Broad document import, usage-backed requests and the separate x402 payment flow require qualification.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.linkup_authorized_tool_list";
            readonly detail: "The anonymous Streamable HTTP response returned 200 with an initialization error reporting upstream 401. The preset uses the documented bearer header. Authorized tool listing and execution require an owner key.";
        }];
    };
};
export default _default;
