declare const _default: {
    readonly format: 1;
    readonly id: "snowflake";
    readonly name: "Snowflake";
    readonly reference: {
        readonly domain: "snowflake.com";
        readonly categories: readonly ["databases", "analytics"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Public Snowflake account hostname";
            readonly placeholder: "example-account.snowflakecomputing.com";
            readonly host: {
                readonly suffixes: readonly ["snowflakecomputing.com"];
            };
        }];
        readonly credentials: {
            readonly pat: {
                readonly type: "secret";
                readonly label: "Snowflake programmatic access token";
                readonly permissions: "Use a role-restricted token and the Snowflake network policy for its intended client. The action lists database metadata visible to that role.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Programmatic access token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{host}";
                readonly accepts: readonly [{
                    readonly credential: "pat";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly refused: readonly [{
                    readonly status: 202;
                }];
                readonly check: {
                    readonly request: "GET /api/v2/databases?showLimit=1";
                    readonly response_type: "array";
                    readonly examples: readonly [{
                        readonly credential: "pat";
                        readonly settings: {
                            readonly host: "example-account.snowflakecomputing.com";
                        };
                        readonly credential_values: {
                            readonly token: "fixture-programmatic-access-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://example-account.snowflakecomputing.com/api/v2/databases?showLimit=1";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture-programmatic-access-token";
                        };
                        readonly response: {
                            readonly body: readonly [];
                            readonly account: null;
                        };
                        readonly refused_responses: readonly [{
                            readonly status: "accepted";
                        }];
                        readonly rejected_settings: readonly [{
                            readonly setting: "host";
                            readonly value: "unrelated.example.com";
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "list_databases";
                    readonly request: "GET /api/v2/databases?showLimit=1";
                    readonly summary: "List at most one database visible to the active role.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.snowflake.com/en/developer-guide/snowflake-rest-api/authentication", "https://docs.snowflake.com/en/user-guide/programmatic-access-tokens", "https://docs.snowflake.com/en/user-guide/organizations-connect"];
                readonly quote: "Authorization: Bearer token_secret";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.snowflake.com/en/developer-guide/snowflake-rest-api/reference/database", "https://raw.githubusercontent.com/snowflakedb/snowflake-rest-api-specs/main/specifications/database.yaml", "https://raw.githubusercontent.com/snowflakedb/snowflake-rest-api-specs/main/specifications/common.yaml"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents-mcp"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.account_verification";
            readonly detail: "The credential check confirms access to a bounded database list on the chosen account host. Confirm the active role and access to a specific database separately.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.account_provisioning";
            readonly detail: "The remote MCP server must be provisioned and permissioned in the account.";
        }];
    };
};
export default _default;
