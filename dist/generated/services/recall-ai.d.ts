declare const _default: {
    readonly format: 1;
    readonly id: "recall-ai";
    readonly name: "Recall.ai";
    readonly reference: {
        readonly domain: "recall.ai";
        readonly categories: readonly ["communications"];
        readonly credentials: {
            readonly workspace_api_key: {
                readonly type: "secret";
                readonly label: "Recall.ai workspace API key";
                readonly permissions: "A developer or admin with workspace access can create this user-owned, workspace-scoped key. Keep the key in host custody. The API key can authorize other workspace operations beyond the daily usage read.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Workspace API key";
                    readonly secret: true;
                    readonly help: "In the Recall.ai dashboard for the selected region and workspace, open Developers, then API Keys & Secrets.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Recall.ai workspace region";
            readonly help: "Select the region that issued the API key. Recall.ai deployments have separate credentials and resources.";
            readonly choices: readonly [{
                readonly value: "us-east-1";
                readonly label: "US East";
                readonly hosts: {
                    readonly api: "us-east-1.recall.ai";
                };
            }, {
                readonly value: "us-west-2";
                readonly label: "US West";
                readonly hosts: {
                    readonly api: "us-west-2.recall.ai";
                };
            }, {
                readonly value: "eu-central-1";
                readonly label: "Europe (Frankfurt)";
                readonly hosts: {
                    readonly api: "eu-central-1.recall.ai";
                };
            }, {
                readonly value: "ap-northeast-1";
                readonly label: "Asia (Tokyo)";
                readonly hosts: {
                    readonly api: "ap-northeast-1.recall.ai";
                };
            }];
        }, {
            readonly id: "usage_date";
            readonly label: "Bot usage date";
            readonly pattern: "^[0-9]{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12][0-9]|3[01])$";
            readonly placeholder: "2026-12-01";
            readonly help: "Enter one calendar date in YYYY-MM-DD format. Recall.ai measures usage for this UTC day.";
        }];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.recall.ai/reference/billing_usage_retrieve";
                readonly base_url: "https://{region.api}/api/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "workspace_api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Token {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /billing/usage/?start={usage_date}T00:00:00Z&end={usage_date}T00:00:01Z";
                    readonly response_fields: readonly ["bot_total"];
                };
                readonly actions: readonly [{
                    readonly name: "get_daily_bot_usage";
                    readonly request: "GET /billing/usage/?start={usage_date}T00:00:00Z&end={usage_date}T00:00:01Z";
                    readonly summary: "Read total bot usage in seconds for the selected workspace and UTC date.";
                    readonly response_media_type: "application/json";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.recall.ai/reference/authentication", "https://docs.recall.ai/docs/environments"];
                readonly quote: "The Token prefix is optional, and can be safely omitted.";
            };
            readonly region: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.recall.ai/docs/regions"];
                readonly quote: "all API resources are region-local and must be accessed from the same region in which they were created.";
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.recall.ai/reference/billing_usage_retrieve", "https://docs.recall.ai/reference/billing_usage_retrieve.md", "https://docs.recall.ai/docs/calculating-usage"];
                readonly quote: "Both bounds round up to UTC midnight, with exact midnights unchanged";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.recall.ai/docs/mcp", "https://us-east-1.recall.ai/.well-known/oauth-protected-resource/mcp", "https://us-east-1.recall.ai/.well-known/oauth-authorization-server/mcp"];
                readonly quote: "Each key can be limited to one workspace and only the MCP capabilities that person or agent needs.";
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.recall.ai/docs/authenticating-requests-from-recallai", "https://docs.recall.ai/v1.10/docs/status-change-webhooks-setup-verification", "https://docs.recall.ai/reference/webhooks-overview"];
                readonly quote: "Must be the raw body from the request";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.recall_daily_usage_owner_receipt";
            readonly detail: "The exact bounded read returned 401 without credentials on all four regional hosts. Recall.ai documents a 200 with the required numeric bot_total and no workspace identity. The inclusive bound begins at the selected UTC midnight. The exclusive bound is one second later, so Recall.ai rounds it to the next UTC midnight. The authentication guide allows an unprefixed key, and the endpoint schema calls for Token. This setup sends Token. The embedded OpenAPI is source evidence. A positive live owner receipt remains pending.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.recall_least_privilege_consented_connection";
            readonly detail: "Recall.ai documents hosted MCP in all four regions. Each anonymous initialize advertised mcp.read, mcp.write, and mcp.dev together, and the scoped issuer metadata advertises S256 and dynamic registration. A signed-in OAuth connection can reach the billing accounts available to that user. The vendor separately documents regional workspace-limited Bearer MCP keys with individual capabilities. A scoped key or consent with the intended restricted tool set remains unqualified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.recall_signed_fixture_and_managed_lifecycle";
            readonly detail: "Newer workspaces use a workspace verification secret and webhook headers. Legacy Svix endpoints for accounts created before December 15, 2025 use their endpoint secret and svix headers. Recall.ai documents HMAC-SHA256 over the delivery ID, timestamp, and raw body with a whsec_ base64 key. Sample headers and verifier code are available. A complete matching signed fixture and a managed endpoint lifecycle remain pending.";
        }];
    };
};
export default _default;
