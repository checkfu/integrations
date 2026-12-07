declare const _default: {
    readonly format: 1;
    readonly id: "parallel";
    readonly name: "Parallel";
    readonly reference: {
        readonly domain: "parallel.ai";
        readonly categories: readonly ["infrastructure"];
        readonly credentials: {
            readonly account_oauth: {
                readonly type: "oauth";
                readonly label: "Parallel Account API balance access";
                readonly authorization_url: "https://platform.parallel.ai/getServiceKeys/authorize";
                readonly token_url: "https://platform.parallel.ai/getServiceKeys/token";
                readonly client_auth: "none";
                readonly authorization_params: {
                    readonly resource: "https://api.parallel.ai/account/service";
                };
                readonly scopes: readonly ["balance:read"];
                readonly refresh: {
                    readonly url: "https://platform.parallel.ai/getServiceKeys/token";
                    readonly rotates: true;
                };
                readonly permissions: "Read the consenting organization's balance with an OAuth token for the Account API resource. The balance scope does not add credit or authorize Product API calls.";
                readonly client: {
                    readonly setup: readonly ["Register a public OAuth client for authorization code with S256 PKCE and reuse its client ID.", "Register this exact callback URL: {redirect_url}", "During consent, select the intended organization and request only balance:read for the Account API resource."];
                };
            };
            readonly product_api_key: {
                readonly type: "secret";
                readonly label: "Parallel Product API key";
                readonly permissions: "Product routes can perform billed web searches, extraction, and research. The Account API balance check requires its separate scoped OAuth token.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Product API key";
                    readonly secret: true;
                    readonly help: "Create an API key in the intended Parallel organization and app for Product API use.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.parallel.ai/account/service/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "account_oauth";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /balance";
                    readonly expect: {
                        readonly will_invoice: readonly [true, false];
                    };
                    readonly response_fields: readonly ["org_id", "credit_balance_cents", "pending_debit_balance_cents"];
                    readonly account: "{org_id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_organization_balance";
                    readonly request: "GET /balance";
                    readonly summary: "Read the authenticated organization's ID, available and pending prepaid balances in cents, and whether it is invoiced.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.parallel.ai/integrations/oauth-provider.md", "https://platform.parallel.ai/getServiceKeys/.well-known/openid-configuration"];
                readonly quote: "https://platform.parallel.ai/getServiceKeys/token";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.parallel.ai/service-api/balance/get-balance.md", "https://api.parallel.ai/account/service/openapi.json", "https://docs.parallel.ai/service-api/balance/add-to-balance.md"];
                readonly quote: "This must be an account API access token minted via a supported Parallel OAuth grant";
            };
            readonly product_api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.parallel.ai/public-openapi.json", "https://docs.parallel.ai/resources/faqs.md", "https://docs.parallel.ai/integrations/oauth-provider.md"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.parallel.ai/integrations/mcp/quickstart.md", "https://docs.parallel.ai/integrations/mcp/task-mcp.md", "https://mcp.parallel.ai/.well-known/oauth-protected-resource/mcp?login", "https://task-mcp.parallel.ai/.well-known/oauth-protected-resource/mcp", "https://platform.parallel.ai/getServiceKeys/.well-known/openid-configuration"];
                readonly quote: "Calls made with OAuth sign-in or an API key are billed to your Parallel account at the same rates as the underlying API";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.parallel.ai/resources/webhook-setup.md", "https://docs.parallel.ai/task-api/webhooks.md", "https://docs.parallel.ai/findall-api/features/findall-webhook.md", "https://docs.parallel.ai/monitor-api/monitor-webhooks.md"];
                readonly quote: "Webhook requests are signed using HMAC-SHA256";
            };
            readonly event_signed_input: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.parallel.ai/resources/webhook-setup.md"];
                readonly quote: "const payload = `${webhookId}.${webhookTimestamp}.${body.toString()}`";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.parallel_owner_balance_receipt";
            readonly detail: "The anonymous balance route returns 401 with Missing bearer token. A positive receipt identifies the OAuth organization by org_id. Invoice-billed organizations can have zero prepaid and pending balances. An owner-authorized positive receipt remains unverified.";
        }, {
            readonly surface: "api";
            readonly needs: "api.parallel_bounded_openapi_and_execution";
            readonly detail: "Parallel publishes separate Account and Product OpenAPI documents. The Account document includes API key changes and a separate operation that charges the saved payment method to add balance. The fixed GET reads the balance. Search, extraction, and asynchronous job operations can spend credits and remain outside the callable catalog.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.parallel_account_catalog_setup";
            readonly detail: "The guided catalog API connection currently accepts key-based credentials. A host must complete Parallel client registration and consent, mint a token for the exact Account API audience with balance:read, and handle rotating refresh tokens. The account action remains available to SDK callers that attach a compatible token. The guided OpenAPI tools preset is unavailable because it cannot attach this account OAuth grant. The public discovery documents and an anonymous challenge are verified. Owner consent and authorization exchange remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.parallel_metered_tool_admission";
            readonly detail: "The public unified server at https://mcp.parallel.ai/mcp supports rate-limited anonymous tools. The OAuth URL with ?login and the separate Task MCP returned 401 with protected-resource metadata and the Product API wildcard scope. The unified server documents API-key headers and OAuth with metered tools after any free allowance. The Account API balance grant is separate. An owner tool inventory and enforced spending limits remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.parallel_task_delivery_and_registration";
            readonly detail: "Parallel documents webhook IDs, timestamps and Standard Webhooks signatures for tasks, FindAll and Monitor. Older subscriptions can use a legacy signing key layout. Task and FindAll callbacks are selected when starting metered runs, with Monitor setup separate. A matching vendor-signed body and headers, owner delivery, and standalone registration lifecycle remain unverified.";
        }];
    };
};
export default _default;
