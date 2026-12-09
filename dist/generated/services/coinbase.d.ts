declare const _default: {
    readonly format: 1;
    readonly id: "coinbase";
    readonly name: "Coinbase";
    readonly reference: {
        readonly domain: "coinbase.com";
        readonly categories: readonly ["payments"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "discovery";
                readonly url: "https://docs.cdp.coinbase.com/coinbase-app/advanced-trade-apis/overview";
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.cdp.coinbase.com/coinbase-app/authentication-authorization/api-key-authentication"];
                readonly quote: "You must generate a different JWT for each unique API request.";
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.cdp.coinbase.com/api-reference/advanced-trade-api/rest-api/data-api/get-api-key-permissions"];
                readonly quote: "Get information about your CDP API key permissions";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.cdp.coinbase.com/ai-agents/coinbase-for-agents/coinbase-mcp"];
                readonly quote: "Coinbase still approves clients through allowlisting, including DCR clients";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.coinbase_request_bound_signer_and_view_receipt";
            readonly detail: "The Advanced Trade key-permissions read requires view access and returns the key's permission flags and portfolio ID. Coinbase App keys use a short-lived ES256 JWT bound to the request. A host-managed signer and one owner-approved portfolio restricted to view are needed before exposing the read. Exchange and CDP authentication are separate.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.coinbase_approved_client_and_view_receipt";
            readonly detail: "The remote Coinbase for Agents server is at https://agents.coinbase.com/mcp. The provider allowlists clients even when they support dynamic registration or metadata documents. Verify host eligibility, an isolated portfolio, and a tools list limited to permitted reads before offering setup. The server also documents trading and paid data tools.";
        }];
    };
};
export default _default;
