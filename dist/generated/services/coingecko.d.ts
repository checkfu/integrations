declare const _default: {
    readonly format: 1;
    readonly id: "coingecko";
    readonly name: "CoinGecko";
    readonly reference: {
        readonly domain: "coingecko.com";
        readonly categories: readonly ["analytics"];
        readonly credentials: {
            readonly pro_api_key: {
                readonly type: "secret";
                readonly label: "CoinGecko Pro API key";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Pro API key";
                    readonly secret: true;
                    readonly help: "Use the key from the Developer Dashboard for an existing paid API plan.";
                }];
                readonly permissions: "Sends HTTPS reads to the Pro API within the key's plan and limits. The credential check reads account and key usage metadata and exposes only status. Successful API requests consume a plan credit. Accounts with overage enabled can incur charges above quota.";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://pro-api.coingecko.com/api/v3";
                readonly url: "https://docs.coingecko.com/reference/api-usage";
                readonly accepts: readonly [{
                    readonly credential: "pro_api_key";
                    readonly send: {
                        readonly header: "x-cg-pro-api-key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /key";
                    readonly response_fields: readonly ["plan"];
                    readonly examples: readonly [{
                        readonly credential: "pro_api_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://pro-api.coingecko.com/api/v3/key";
                        };
                        readonly auth_headers: {
                            readonly "x-cg-pro-api-key": "fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly plan: "Other";
                                readonly rate_limit_request_per_minute: 1000;
                                readonly monthly_call_credit: 1000000;
                                readonly current_total_monthly_calls: 32;
                                readonly current_remaining_monthly_calls: 999968;
                                readonly api_key_rate_limit_request_per_minute: 1000;
                                readonly api_key_monthly_call_credit: 1000000;
                                readonly api_key_current_total_monthly_calls: 8;
                            };
                            readonly account: null;
                        };
                        readonly refused_responses: readonly [{
                            readonly gecko_says: "(V3) To the Moon!";
                        }];
                    }];
                };
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.coingecko.com/reference/api-usage", "https://docs.coingecko.com/openapi-specs/pro-api.json", "https://docs.coingecko.com/openapi-specs/demo-api.json"];
                readonly quote: "https://pro-api.coingecko.com/api/v3/key";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.coingecko.com/reference/authentication", "https://docs.coingecko.com/docs/setting-up-your-api-key", "https://www.coingecko.com/en/api/pricing"];
                readonly quote: "x-cg-pro-api-key";
            };
            readonly demo: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.coingecko.com/demo/reference/authentication"];
                readonly quote: "x-cg-demo-api-key";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.coingecko.com/ai-integration/mcp-server", "https://mcp.pro-api.coingecko.com/.well-known/oauth-protected-resource"];
                readonly quote: "https://mcp.api.coingecko.com/mcp";
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.coingecko.com/webhooks"];
                readonly quote: "{timestamp}:{event_id}:{json_body}";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.coingecko_pro_owner_receipt";
            readonly detail: "The Pro usage endpoint returned 401 without a key. Its response documents a plan label, account-wide quota and usage, and per-key limits and usage. A successful check requires the plan field and exposes only status. A positive owner-authorized Pro receipt remains pending. The vendor documents a credit per successful API call and gives no `/key` exemption.";
        }, {
            readonly surface: "api";
            readonly needs: "api.coingecko_demo_protected_receipt_and_openapi_import";
            readonly detail: "The Demo key uses x-cg-demo-api-key at api.coingecko.com. Anonymous Demo-host ping returned 200, and the Demo OpenAPI omits /key. Both vendor OpenAPI files parsed as OpenAPI 3.0. A protected Demo-specific credential check and host OpenAPI imports remain unqualified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.coingecko_resource_match_and_tool_scope";
            readonly detail: "The keyless hosted server initialized anonymously and advertises SDK search and execution. The key-backed server returned 401 and advertises an OAuth resource without the /mcp path, so exact resource discovery does not qualify that route. Tool scope, key-backed consent, and credit behavior remain outside this credential check.";
        }, {
            readonly surface: "events";
            readonly needs: "events.coingecko_signed_delivery_and_receiver_lifecycle";
            readonly detail: "The paid webhook beta documents hex HMAC-SHA256 in x-cg-signature over x-cg-timestamp, x-cg-event-id, and the raw JSON body joined with colons. Setup is in the Developer Dashboard. The catalog has no verified CoinGecko delivery fixture. An owner delivery and removal receipt remains pending. Initial deliveries cost ten credits per event.";
        }];
    };
};
export default _default;
