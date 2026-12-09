declare const _default: {
    readonly format: 1;
    readonly id: "nocodb";
    readonly name: "NocoDB";
    readonly reference: {
        readonly domain: "nocodb.com";
        readonly categories: readonly ["databases"];
        readonly settings: readonly [{
            readonly id: "base_id";
            readonly label: "NocoDB base ID";
            readonly placeholder: "pfixture";
            readonly pattern: "^p_?[A-Za-z0-9]{1,63}$";
            readonly help: "Copy the base ID starting with p from the table URL.";
        }, {
            readonly id: "table_id";
            readonly label: "NocoDB table ID";
            readonly placeholder: "mfixture";
            readonly pattern: "^m[A-Za-z0-9]{1,63}$";
            readonly help: "Copy the table ID starting with m from the table URL.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "NocoDB API token";
                readonly permissions: "Use a token with records read access to the selected base.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "Create a token in Account Settings, then Tokens.";
                }];
            };
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to NocoDB MCP";
                readonly discover: "https://app.nocodb.com/mcp";
                readonly registration: "dynamic";
                readonly permissions: "On the authorization screen, restrict access to the intended projects and select only the needed read tools.";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://nocodb.com/apis/v3/swagger-v3.json";
                readonly document_operations: readonly ["db_data_table_row_list"];
                readonly base_url: "https://app.nocodb.com";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "xc-token";
                        readonly value: "{key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/v3/data/{base_id}/{table_id}/records?pageSize=1";
                    readonly response_fields: readonly ["records"];
                };
                readonly actions: readonly [{
                    readonly name: "list_one_record";
                    readonly request: "GET /api/v3/data/{base_id}/{table_id}/records?pageSize=1";
                    readonly summary: "Read up to one record from the selected NocoDB table.";
                }];
            };
            readonly mcp: {
                readonly url: "https://app.nocodb.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_login";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://nocodb.com/docs/apis"];
                readonly quote: "Send the token in the xc-token header.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://nocodb.com/docs/apis", "https://nocodb.com/apis/v3/data", "https://nocodb.com/apis/v3/swagger-v3.json"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://nocodb.com/docs/mcp", "https://app.nocodb.com/.well-known/oauth-protected-resource/mcp", "https://app.nocodb.com/.well-known/oauth-authorization-server"];
                readonly quote: "Sign in to NocoDB, choose the projects and tools, and click Authorize.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://nocodb.com/docs/product/tables/table-operations/webhook", "https://nocodb.com/docs/product/tables/table-operations/webhook/create-webhook"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.custom_header_proof";
            readonly detail: "NocoDB v3 table webhooks can attach a configured header and send a user-defined body. The documented sample shows the event body without an authenticated delivery.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.nocodb_custom_endpoint";
            readonly detail: "Manual connections and Community Edition use an instance-specific address and separate MCP token.";
        }];
    };
};
export default _default;
