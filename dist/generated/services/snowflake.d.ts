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
            readonly detail: "The database list describes resources visible to the role and may return an asynchronous response. A credential check needs a verified account or role response.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.account_provisioning";
            readonly detail: "The remote MCP server must be provisioned and permissioned in the account.";
        }];
    };
};
export default _default;
