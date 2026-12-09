declare const _default: {
    readonly format: 1;
    readonly id: "trigger-dev";
    readonly name: "Trigger.dev";
    readonly reference: {
        readonly domain: "trigger.dev";
        readonly categories: readonly ["infrastructure"];
        readonly credentials: {
            readonly environment_key: {
                readonly type: "secret";
                readonly label: "Trigger.dev environment key";
                readonly permissions: "Use an environment API key with permission to read its task runs.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Environment API key";
                    readonly secret: true;
                }];
            };
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Trigger.dev";
                readonly permissions: "Reads or manages project resources with the signed-in user's access and organization policy.";
                readonly discover: "https://mcp.trigger.dev/mcp";
                readonly registration: "dynamic";
            };
            readonly personal_token: {
                readonly type: "secret";
                readonly label: "Trigger.dev personal access token";
                readonly permissions: "The hosted MCP server uses the account's organization and project grants. Review tool permissions before connecting.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://trigger.dev/docs/management/runs/list";
                readonly base_url: "https://api.trigger.dev";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "environment_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "environment_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.trigger.dev/api/v1/runs?page%5Bsize%5D=10";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly data: readonly [];
                                readonly pagination: {};
                            };
                            readonly account: null;
                        };
                        readonly action: "list_recent_runs";
                    }];
                    readonly request: "GET /api/v1/runs?page[size]=10";
                    readonly response_fields: readonly ["data", "pagination"];
                };
                readonly actions: readonly [{
                    readonly name: "list_recent_runs";
                    readonly request: "GET /api/v1/runs?page[size]=10";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read the first page of up to ten recent runs in the selected environment.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.trigger.dev/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }, {
                    readonly credential: "personal_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://trigger.dev/docs/management/runs/list.md", "https://trigger.dev/docs/management/authentication.md"];
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://trigger.dev/docs/mcp-remote.md", "https://mcp.trigger.dev/.well-known/oauth-protected-resource/mcp", "https://cloud.trigger.dev/.well-known/oauth-authorization-server"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.trigger_dev_owner_runs_receipt";
            readonly detail: "Verify a bounded runs response with a key issued for the intended environment.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.trigger_dev_owner_consent";
            readonly detail: "Confirm authorized OAuth consent and tool discovery in an owner-controlled project.";
        }];
    };
};
export default _default;
