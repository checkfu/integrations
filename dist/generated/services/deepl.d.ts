declare const _default: {
    readonly format: 1;
    readonly id: "deepl";
    readonly name: "DeepL";
    readonly reference: {
        readonly domain: "deepl.com";
        readonly categories: readonly ["documents", "productivity"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "DeepL API key";
                readonly permissions: "Usage and limits are reported for the account or key. A regular key also authorizes translation and other API operations allowed by its plan.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create or copy a regular API key under API Keys in your DeepL account.";
                }];
            };
            readonly mcp_oauth: {
                readonly type: "oauth_discovered";
                readonly label: "DeepL account OAuth";
                readonly discover: "https://mcp.deepl.com/v1/mcp";
                readonly registration: "client_id_document";
                readonly permissions: "Signing in connects as the DeepL account user, with that user's individual permissions.";
            };
        };
        readonly settings: readonly [{
            readonly id: "endpoint";
            readonly label: "DeepL API endpoint";
            readonly help: "Use the standard endpoint for ordinary keys and the Free endpoint for keys ending in :fx. Regional endpoints require a participating plan and setup with DeepL.";
            readonly default: "pro";
            readonly choices: readonly [{
                readonly value: "pro";
                readonly label: "Standard API endpoint";
                readonly hosts: {
                    readonly api: "api.deepl.com";
                };
            }, {
                readonly value: "free";
                readonly label: "Free API endpoint (:fx keys)";
                readonly hosts: {
                    readonly api: "api-free.deepl.com";
                };
            }, {
                readonly value: "united_states";
                readonly label: "United States region";
                readonly hosts: {
                    readonly api: "api-us.deepl.com";
                };
            }, {
                readonly value: "japan";
                readonly label: "Japan region";
                readonly hosts: {
                    readonly api: "api-jp.deepl.com";
                };
            }];
        }];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.deepl.com/api-reference/usage-and-quota/check-usage-and-limits";
                readonly base_url: "https://{endpoint.api}";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "DeepL-Auth-Key {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v2/usage";
                    readonly response_fields: readonly ["character_count", "character_limit"];
                };
                readonly actions: readonly [{
                    readonly name: "get_usage";
                    readonly request: "GET /v2/usage";
                    readonly summary: "Read character usage and subscription limits.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.deepl.com/v1/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "mcp_oauth";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly from: readonly ["https://developers.deepl.com/docs/getting-started/auth"];
                readonly read: "2026-12-07";
                readonly quote: "DeepL-Auth-Key [yourAuthKey]";
            };
            readonly settings: {
                readonly from: readonly ["https://developers.deepl.com/docs/getting-started/auth", "https://developers.deepl.com/docs/getting-started/regional-endpoints", "https://support.deepl.com/hc/en-us/articles/360021200939-DeepL-API-plans", "https://raw.githubusercontent.com/DeepL/deepl-go/main/client.go"];
                readonly read: "2026-12-07";
            };
            readonly api: {
                readonly from: readonly ["https://developers.deepl.com/api-reference/usage-and-quota/check-usage-and-limits"];
                readonly read: "2026-12-07";
            };
            readonly openapi: {
                readonly from: readonly ["https://raw.githubusercontent.com/DeepL/openapi/main/openapi.json"];
                readonly read: "2026-12-07";
            };
            readonly mcp: {
                readonly from: readonly ["https://support.deepl.com/hc/en-us/articles/28876387688604-About-DeepL-AI-connectors", "https://github.com/DeepL/deepl-mcp-server", "https://www.deepl.com/en/pro-license_embedded"];
                readonly read: "2026-12-07";
            };
            readonly mcp_registration: {
                readonly from: readonly ["https://mcp.deepl.com/.well-known/oauth-protected-resource", "https://mcp.deepl.com/.well-known/oauth-authorization-server/"];
                readonly read: "2026-12-07";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.full_document_operation_review";
            readonly detail: "The vendor's complete OpenAPI document includes translation, document upload, and key administration. The named action only reads character usage and limits.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.api_key_transport";
            readonly detail: "The advertised account MCP passed public resource and issuer discovery. Account consent and tool access need a DeepL user. The separate API-key-hosted and local MCP transports remain unqualified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.vendor_documentation";
            readonly detail: "A documented signed HTTP event delivery and vendor fixture remain unverified.";
        }];
    };
};
export default _default;
