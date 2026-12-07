declare const _default: {
    readonly format: 1;
    readonly id: "uptimerobot";
    readonly name: "UptimeRobot";
    readonly reference: {
        readonly domain: "uptimerobot.com";
        readonly categories: readonly ["monitoring"];
        readonly credentials: {
            readonly read_key: {
                readonly type: "secret";
                readonly label: "UptimeRobot read-only API key";
                readonly permissions: "Read the account's monitoring status.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Read-only API key";
                    readonly secret: true;
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to UptimeRobot MCP";
                readonly discover: "https://mcp.uptimerobot.com/mcp";
                readonly registration: "dynamic";
                readonly permissions: "Select mcp:read for monitoring queries.";
                readonly client: {
                    readonly setup: readonly ["Select mcp:read to limit the connection to read access."];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.uptimerobot.com/v3";
                readonly accepts: readonly [{
                    readonly credential: "read_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /tags?limit=1";
                };
                readonly actions: readonly [{
                    readonly name: "get_monitor_uptime";
                    readonly request: "GET /monitors/{monitor_id}/stats/uptime";
                    readonly summary: "Read one monitor's uptime statistics for the last 24 hours.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.uptimerobot.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }, {
                    readonly credential: "read_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://uptimerobot.com/blog/introducing-the-uptimerobot-v3-api/"];
                readonly quote: "v3 supports bearer tokens (JWT) passed in the Authorization header";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://cdn.uptimerobot.com/api/openapi.yaml", "https://help.uptimerobot.com/en/articles/11358543-how-to-group-monitors-uptimerobot"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.uptimerobot.com/en/articles/12928342-uptimerobot-mcp-integration-guide", "https://mcp.uptimerobot.com/.well-known/oauth-authorization-server"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.uptimerobot.com/en/articles/14498593-webhook-integration"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.shared_header";
            readonly detail: "Team and Scale can configure webhooks carrying receiver-selected static headers.";
        }, {
            readonly surface: "api";
            readonly needs: "api.sensitive_response_fields";
            readonly detail: "Full monitor and integration responses can include configured credentials. The curated action reads only uptime statistics.";
        }];
    };
};
export default _default;
