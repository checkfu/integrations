declare const _default: {
    readonly format: 1;
    readonly id: "vero";
    readonly name: "Vero";
    readonly reference: {
        readonly domain: "getvero.com";
        readonly categories: readonly ["email", "marketing"];
        readonly credentials: {
            readonly campaigns_api_key: {
                readonly type: "secret";
                readonly label: "Vero Campaigns API key";
                readonly permissions: "Request Campaigns API access for the account, then use a Campaigns API secret key for the intended project. The catalog reads broadcast metadata.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Campaigns API key";
                    readonly secret: true;
                    readonly help: "In Vero 2.0, open Settings > Project > API Keys > Campaign API. In Vero 1.0, open Project Settings > Campaigns API Keys.";
                }];
            };
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Vero MCP";
                readonly discover: "https://mcp.getvero.com/mcp";
                readonly registration: "client_id_document";
                readonly permissions: "Request MCP access for the account and sign in through Vero. Use the MCP page under account settings to limit which projects the connection can access or remove the connection. The vendor connection can expose write tools in addition to reads.";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.getvero.com/api/v2";
                readonly accepts: readonly [{
                    readonly credential: "campaigns_api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /broadcasts?limit=1";
                    readonly expect: {
                        readonly has_more: readonly [true, false];
                    };
                    readonly response_fields: readonly ["data"];
                };
                readonly actions: readonly [{
                    readonly name: "get_broadcast";
                    readonly request: "GET /broadcasts/{id}";
                    readonly response_media_type: "application/json";
                    readonly input: {
                        readonly id: {
                            readonly type: "integer";
                            readonly required: true;
                            readonly description: "The numeric ID of the broadcast.";
                        };
                    };
                    readonly summary: "Read one Vero broadcast's metadata by ID.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.getvero.com/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "mcp_login";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.getvero.com/api-reference/overview", "https://feedback.getvero.com/changelog/latest-updates-12"];
                readonly quote: "Authorization: Bearer <api-key>";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.getvero.com/api-reference/broadcasts/list-broadcasts.md", "https://help.getvero.com/api-reference/broadcasts/get-a-broadcast.md", "https://help.getvero.com/api-reference/campaigns-v2/campaigns-v2.yaml"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.getvero.com/vero-ai/mcp-authentication.md", "https://help.getvero.com/vero-ai/setup/chatgpt.md", "https://mcp.getvero.com/.well-known/oauth-protected-resource", "https://auth.getvero.com/.well-known/oauth-authorization-server", "https://www.getvero.com/agents/chatgpt"];
                readonly quote: "OAuth only works at https://mcp.getvero.com/mcp";
            };
            readonly mcp_access: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://feedback.getvero.com/changelog/latest-update-5", "https://feedback.getvero.com/changelog"];
                readonly quote: "the Campaigns API and MCP server are enabled on a per-account basis.";
            };
            readonly webhooks: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.getvero.com/developer-docs/webhooks.md", "https://help.getvero.com/vero-2/integrations/setting-up-reporting-webhooks.md"];
                readonly quote: "Vero does not currently retry failed webhook requests.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.vero_track_credentials";
            readonly detail: "Vero 1.0 calls the Track API credential an Auth Token. Vero 2.0 calls it a Tracking API Key. The Track API takes auth_token or tracking_api_key as a request parameter. This definition uses a separate project Campaigns API key in the Authorization header.";
        }, {
            readonly surface: "api";
            readonly needs: "api.vero_campaigns_openapi";
            readonly detail: "The vendor Campaigns OpenAPI document is YAML and includes writes. The catalog's generated tool projects only the named single-broadcast JSON read.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.vero_entitled_account";
            readonly detail: "The hosted OAuth endpoint advertises client ID metadata documents and dynamic registration. Account enablement, browser consent and an authenticated project tool call need a preview-enabled account. Vero labels the API key method at api.getvero.com/mcp as legacy.";
        }, {
            readonly surface: "events";
            readonly needs: "events.vero_reporting_delivery_proof";
            readonly detail: "Vero 2.0 Reporting Webhooks has dashboard controls to add, edit, test, enable and disable event destinations. The guide publishes JSON samples and describes timeout and retry behavior. It gives no delivery proof or programmatic registration operation that can be qualified here.";
        }];
    };
};
export default _default;
