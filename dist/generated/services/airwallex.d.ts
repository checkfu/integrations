declare const _default: {
    readonly format: 1;
    readonly id: "airwallex";
    readonly name: "Airwallex";
    readonly reference: {
        readonly domain: "airwallex.com";
        readonly categories: readonly ["payments"];
        readonly credentials: {};
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.sandbox.airwallex.com/docs";
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.airwallex.com/docs/developer-tools/api", "https://www.airwallex.com/docs/developer-tools/api/api-key-scopes", "https://www.airwallex.com/docs/api/2025-02-14/scale/accounts/submit", "https://www.airwallex.com/docs/partner-api/authentication/oauth2"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.airwallex.com/docs/developer-tools/webhooks/listen-for-webhook-events"];
                readonly quote: "followed by the raw JSON payload body";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.airwallex.com/docs/developer-tools/ai/developer-mcp", "https://www.airwallex.com/docs/developer-tools/ai/agentos", "https://www.airwallex.com/en-us/blog/devx-ai-guide"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.airwallex_minimal_account_check";
            readonly detail: "Airwallex client credentials are exchanged for an access token. Partner OAuth follows a separate authorization-code flow with PKCE. A production GET /api/v1/account can return know-your-customer and primary-contact fields. An anonymous call returned 403. A check with minimum permissions and a positive receipt remains unqualified. The account API reference also includes writes.";
        }, {
            readonly surface: "events";
            readonly needs: "events.airwallex_signed_delivery_and_registration";
            readonly detail: "When configured with a per-URL secret, x-signature is a hex HMAC-SHA256 over the exact x-timestamp header value in milliseconds immediately followed by the unmodified body. The verifier must use its stored secret. The vendor's test setup can supply the input with client-secret-key. Vendor-signed fixture, registration and removal remain unqualified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.airwallex_sandbox_and_production_grants";
            readonly detail: "The listed endpoint is the public documentation server. It completed an unauthenticated Streamable HTTP handshake. The distinct sandbox Developer MCP and production AgentOS MCP advertise dynamic OAuth registration in resource-bound discovery. Sandbox requires an eligible sandbox account. Production can read financial data and mutate production resources. Browser consent, permissions and tool discovery on both account-bound deployment targets remain unqualified.";
        }];
    };
};
export default _default;
