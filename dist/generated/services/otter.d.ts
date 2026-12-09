declare const _default: {
    readonly format: 1;
    readonly id: "otter";
    readonly name: "Otter";
    readonly reference: {
        readonly domain: "otter.ai";
        readonly categories: readonly ["productivity"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.otter.ai/v1";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /workspace";
                    readonly account: "{data.id}";
                    readonly response_fields: readonly ["data.id"];
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly credential_values: {
                            readonly token: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.otter.ai/v1/workspace";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly data: {
                                    readonly id: 42;
                                    readonly name: "Example workspace";
                                };
                            };
                            readonly account: "42";
                        };
                        readonly action: "get_workspace";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_workspace";
                    readonly request: "GET /workspace";
                    readonly summary: "Read the workspace associated with the access token.";
                }];
            };
        };
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Access token";
                readonly permissions: "Use an Otter public API token issued by a workspace administrator.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://help.otter.ai/hc/en-us/articles/36130822688279-Otter-ai-Public-API"];
                readonly quote: "GET /workspace";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://help.otter.ai/hc/en-us/articles/35287607569687-Otter-MCP-Server"];
                readonly quote: "Otter MCP Server";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "The documented request and response have shared conformance coverage. An owner-issued credential and a live read receipt are pending.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.connection_receipt";
            readonly detail: "Otter documents a remote MCP server. OAuth setup and connection evidence are pending.";
        }];
    };
};
export default _default;
