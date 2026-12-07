declare const _default: {
    readonly format: 1;
    readonly id: "zerobounce";
    readonly name: "ZeroBounce";
    readonly reference: {
        readonly domain: "zerobounce.net";
        readonly categories: readonly ["email"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://www.zerobounce.net/docs/email-validation-api-quickstart/v2-credit-balance";
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.zerobounce.net/docs/email-validation-api-quickstart/v2-credit-balance", "https://www.zerobounce.net/docs/api-dashboard/keys-management"];
                readonly quote: "sent in the request body as application/x-www-form-urlencoded";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.zerobounce.net/mcp", "https://raw.githubusercontent.com/zerobounce/zerobounce-mcp/dbf1282d96bb9450e6bf78cb26e293bd890fbdad/README.md", "https://mcp.zerobounce.net/.well-known/oauth-protected-resource/mcp", "https://mcp.zerobounce.net/.well-known/oauth-authorization-server"];
                readonly quote: "No API key or header goes in the configuration";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.zerobounce_protected_form_and_balance_receipt";
            readonly detail: "The v2 credit balance is account-scoped and read-only. The default, US and EU hosts accept api_key as a query value or a form field. The anonymous form POST returned 400 for the missing key, and the docs describe a negative balance sentinel for an invalid key. Protected form-field injection and positive receipt handling need qualification before the credential is offered. Validation, enrichment and writes are outside this read.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.zerobounce_owner_consent_and_read_policy";
            readonly detail: "The hosted https://mcp.zerobounce.net/mcp address returned an OAuth challenge and resource-bound metadata advertising dynamic registration, authorization code and S256. The vendor setup page describes an API key for its local server. The pinned source separates that mode from hosted OAuth. The issuer advertises mcp:read, mcp:credits, mcp:write, mcp:warmup and offline_access. A read grant can expose bulk file results. Owner consent and a tool list under the intended grant remain unverified.";
        }];
    };
};
export default _default;
