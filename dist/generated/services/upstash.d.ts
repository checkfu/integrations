declare const _default: {
    readonly format: 1;
    readonly id: "upstash";
    readonly name: "Upstash";
    readonly reference: {
        readonly domain: "upstash.com";
        readonly categories: readonly ["databases", "infrastructure"];
        readonly settings: readonly [{
            readonly id: "endpoint";
            readonly label: "Upstash Redis REST hostname";
            readonly host: {
                readonly suffixes: readonly ["upstash.io"];
            };
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.upstash\\.io$";
            readonly placeholder: "fixture.upstash.io";
            readonly help: "Copy the hostname alone from your database's HTTPS REST endpoint.";
        }];
        readonly credentials: {
            readonly rest_token: {
                readonly type: "secret";
                readonly label: "Upstash Redis REST token";
                readonly permissions: "Use the REST token issued for the selected database. The credential check and named action only run PING.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "REST token";
                    readonly secret: true;
                    readonly help: "In your Upstash database, open Connect, select REST, and copy the REST token.";
                }];
            };
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Upstash";
                readonly permissions: "Choose a read-only grant and the intended account or team during consent.";
                readonly discover: "https://mcp.upstash.com/mcp";
                readonly registration: "dynamic";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{endpoint}";
                readonly url: "https://upstash.com/docs/redis/features/restapi";
                readonly accepts: readonly [{
                    readonly credential: "rest_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /ping";
                    readonly expect: {
                        readonly result: "PONG";
                    };
                };
                readonly actions: readonly [{
                    readonly name: "ping";
                    readonly request: "GET /ping";
                    readonly response_media_type: "application/json";
                    readonly summary: "Check the connection to this Redis database and return PONG.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.upstash.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://upstash.com/docs/redis/features/restapi"];
                readonly quote: "You need to add a header to your API requests as";
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://upstash.com/docs/redis/features/restapi", "https://upstash.com/docs/redis/commands/connection/ping"];
                readonly quote: "Use PING to check that the connection and the server are alive.";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://upstash.com/docs/agent-resources/mcp", "https://upstash.com/docs/redis/sdks/mcp", "https://mcp.upstash.com/.well-known/oauth-protected-resource/mcp", "https://clerk.upstash.com/.well-known/oauth-authorization-server"];
                readonly quote: "redis_run_command";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.upstash_read_only_token_receipt";
            readonly detail: "The vendor-issued temporary Redis database returned 401 for anonymous GET /ping and 200 with PONG using the supplied REST token. A dedicated read-only token from an owned database remains unverified. The named read sends a fixed command without user-supplied keys.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.upstash_scoped_management_tools";
            readonly detail: "The hosted management MCP documents read-only OAuth and key modes, feature filtering and a read-command allowlist. Its separate stdio server is scoped to one Redis database. Verify hosted consent and the resulting read-only tool permissions before offering setup.";
        }];
    };
};
export default _default;
