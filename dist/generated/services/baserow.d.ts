declare const _default: {
    readonly format: 1;
    readonly id: "baserow";
    readonly name: "Baserow";
    readonly reference: {
        readonly domain: "baserow.io";
        readonly categories: readonly ["databases"];
        readonly settings: readonly [{
            readonly id: "table_id";
            readonly label: "Baserow table ID";
            readonly placeholder: "12345";
            readonly pattern: "^[1-9][0-9]{0,18}$";
            readonly help: "Enter the table ID shown in the table URL or API documentation.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Baserow database token";
                readonly permissions: "Grant read access to the selected table and leave create, update, and delete disabled.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Database token";
                    readonly secret: true;
                    readonly help: "Create a database token in Baserow settings and give it read access to the selected table.";
                }];
            };
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Baserow MCP";
                readonly discover: "https://api.baserow.io/mcp";
                readonly registration: "client_id_document";
                readonly permissions: "Choose one workspace and grant only the needed tools. The documented direct integrations select read tools by default.";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://api.baserow.io/api/schema.json";
                readonly document_operations: readonly ["list_database_table_rows"];
                readonly base_url: "https://api.baserow.io";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Token {key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/database/rows/table/{table_id}/?size=1";
                    readonly response_fields: readonly ["results"];
                };
                readonly actions: readonly [{
                    readonly name: "list_one_row";
                    readonly request: "GET /api/database/rows/table/{table_id}/?size=1&user_field_names=true";
                    readonly summary: "Read up to one row from the selected table using the table's field names.";
                }];
            };
            readonly mcp: {
                readonly url: "https://api.baserow.io/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "mcp_login";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://baserow.io/user-docs/database-api", "https://baserow.io/user-docs/personal-api-tokens", "https://baserow.io/user-docs/database-and-table-id"];
                readonly quote: "Authorization: Token YOUR_DATABASE_TOKEN";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://baserow.io/user-docs/database-api", "https://api.baserow.io/api/schema.json"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://baserow.io/user-docs/mcp-server", "https://api.baserow.io/.well-known/oauth-protected-resource/mcp", "https://api.baserow.io/.well-known/oauth-authorization-server"];
                readonly quote: "Only read tools are selected by default.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://baserow.io/user-docs/webhooks"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.custom_header_proof";
            readonly detail: "Table webhooks can send a user-configured header. The guide supplies no Baserow-signed delivery example.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.baserow_custom_endpoint";
            readonly detail: "Workspace-configured MCP endpoints can carry credentials in their URL and require separate handling.";
        }];
    };
};
export default _default;
