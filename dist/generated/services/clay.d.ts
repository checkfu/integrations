declare const _default: {
    readonly format: 1;
    readonly id: "clay";
    readonly name: "Clay";
    readonly reference: {
        readonly domain: "clay.com";
        readonly categories: readonly ["sales", "crm"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Clay Public API key";
                readonly permissions: "The Public API key is tied to its owner and that user's workspace access. The balance read uses the workspace associated with the key and consumes zero credits.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "In the intended Clay workspace, open API and CLI, select API keys, and choose Add API key. Copy the Public API key when Clay displays it.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.clay.com/public/v0";
                readonly url: "https://developers.clay.com/api-reference/credits/get-workspace-credit-balances";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "clay-api-key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /credits/balance";
                    readonly response_fields: readonly ["balance"];
                };
                readonly actions: readonly [{
                    readonly name: "get_workspace_credit_balances";
                    readonly request: "GET /credits/balance";
                    readonly summary: "Read remaining spendable data credits for the key's workspace. Clay can also return remaining actions, a balance message, and the key owner's identity and personal monthly credit balance and limit. The read consumes zero credits.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.clay.com/public-api/authentication", "https://university.clay.com/docs/guide-find-clay-api-key"];
                readonly quote: "Clay API key with the Public API scope.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.clay.com/api-reference/credits/get-workspace-credit-balances.md", "https://developers.clay.com/api-reference/me/get-the-authenticated-user", "https://developers.clay.com/openapi.json", "https://university.clay.com/docs/clay-api-cli"];
                readonly quote: "Reading balances does not consume credits.";
            };
            readonly tables: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.clay.com/tables.md", "https://university.clay.com/docs/table-management-settings", "https://university.clay.com/docs/clay-api-cli"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://university.clay.com/docs/connect-to-clay-mcp", "https://university.clay.com/docs/mcp-settings", "https://university.clay.com/docs/clay-mcp-in-chatgpt", "https://api.clay.com/.well-known/oauth-protected-resource/v3/mcp", "https://api.clay.com/.well-known/oauth-authorization-server"];
                readonly quote: "Tools consume the connected workspace's credits at the same rate as the equivalent work done inside Clay";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.clay.com/public-api/webhooks.md", "https://university.clay.com/docs/webhook-integration-guide"];
                readonly quote: "Clay signs the exact request body with your webhook signing secret";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.clay_owner_key";
            readonly detail: "Clay documents the developer platform across all plans. The balance and identity endpoints returned 401 without a key. Confirm that an owner-issued Public API key can read the intended workspace's balance. The full OpenAPI also describes data-changing and credit-consuming operations.";
        }, {
            readonly surface: "api";
            readonly needs: "api.clay_table_read_scope";
            readonly detail: "Clay University documents basic row reads across plans. Structured queries use Enterprise API table sync and per-table enablement. The published table query returns rows alongside field metadata. A bounded metadata-only table operation remains unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.clay_workspace_admission_and_tool_scope";
            readonly detail: "Anonymous initialization at https://api.clay.com/v3/mcp returned a 401 Bearer challenge with matching resource and issuer metadata. Dynamic registration uses the mcp scope with S256. Clay recommends confidential clients for most hosted platforms. The member selects a workspace at consent and an admin's Unknown client setting controls authorization and refresh for dynamically registered clients. Tools can spend workspace credits at in-product rates and their availability depends on plan and role. Registration, workspace consent, and an authenticated tool listing remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.clay_routine_webhook_receipt";
            readonly detail: "Clay documents CLI webhook registration. The signed callback identifies the registered webhook and the routine run separately, and uses hex HMAC-SHA256 over the exact body in X-Clay-Signature, prefixed with sha256=. Clay recommends polling as a fallback because it does not guarantee callback delivery. An owner-authorized signed delivery fixture remains unverified. The separate inbound table source accepts JSON with optional x-clay-webhook-auth.";
        }];
    };
};
export default _default;
