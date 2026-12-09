declare const _default: {
    readonly format: 1;
    readonly id: "productboard";
    readonly name: "Productboard";
    readonly reference: {
        readonly domain: "productboard.com";
        readonly categories: readonly ["productivity", "project-management"];
        readonly credentials: {
            readonly workspace_token: {
                readonly type: "secret";
                readonly label: "Productboard workspace API token";
                readonly permissions: "Use a Productboard admin's workspace API token. OAuth uses notes:read. Confirm API access in the workspace plan.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API access token";
                    readonly secret: true;
                    readonly help: "Ask a Productboard admin to generate a token in the settings of the intended workspace.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developer.productboard.com/reference/getnoteconfiguration";
                readonly base_url: "https://api.productboard.com/v2";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "workspace_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /notes/configurations/textNote";
                    readonly expect: {
                        readonly "data.type": "textNote";
                    };
                    readonly response_fields: readonly ["data.fields"];
                    readonly examples: readonly [{
                        readonly credential: "workspace_token";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.productboard.com/v2/notes/configurations/textNote";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly data: {
                                    readonly type: "textNote";
                                    readonly fields: {
                                        readonly name: {
                                            readonly id: "name";
                                        };
                                    };
                                };
                            };
                            readonly account: null;
                        };
                        readonly action: "get_text_note_configuration";
                        readonly refused_responses: readonly [{
                            readonly data: {
                                readonly type: "conversationNote";
                                readonly fields: {};
                            };
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_text_note_configuration";
                    readonly request: "GET /notes/configurations/textNote";
                    readonly summary: "Read the selected workspace's field and validation metadata for text notes.";
                    readonly response_media_type: "application/json";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.productboard.com/reference/getnoteconfiguration", "https://developer.productboard.com/reference/configuration-endpoint"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.productboard.com/reference/authentication", "https://developer.productboard.com/reference/getting-started", "https://www.productboard.com/integrations/api/", "https://www.productboard.com/pricing/"];
                readonly quote: "Authorization: Bearer";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://support.productboard.com/hc/en-us/articles/52211546007443-Productboard-MCP-server", "https://developer.productboard.com/reference/oauth-public-client", "https://mcp.productboard.com/.well-known/oauth-protected-resource", "https://mcp.productboard.com/.well-known/oauth-authorization-server"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.productboard.com/reference/createwebhook", "https://developer.productboard.com/reference/deletewebhook"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.productboard_signed_delivery";
            readonly detail: "Verify a vendor delivery signature, stable identity and the authorized webhook lifecycle.";
        }, {
            readonly surface: "api";
            readonly needs: "api.productboard_owner_note_configuration";
            readonly detail: "Verify the text note configuration with the owner's workspace token. The check reads schema metadata and omits customer note records. The API quickstart names Pro, while current pricing lists API access for Business and Enterprise.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.productboard_owner_role_and_tools";
            readonly detail: "The official server at https://mcp.productboard.com requires a workspace admin to enable access. Anonymous discovery confirmed a matching resource and authorization server with S256 and dynamic client registration. Verify role permissions, consent and a granted tool with a workspace owner before enabling setup.";
        }];
    };
};
export default _default;
