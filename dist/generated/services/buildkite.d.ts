declare const _default: {
    readonly format: 1;
    readonly id: "buildkite";
    readonly name: "Buildkite";
    readonly reference: {
        readonly domain: "buildkite.com";
        readonly categories: readonly ["ci-cd"];
        readonly credentials: {
            readonly rest_read_token: {
                readonly type: "secret";
                readonly label: "Buildkite scoped API access token";
                readonly permissions: "Select the intended organization and only read_user and read_pipelines for the catalog check and pipeline read. The remote MCP endpoint forwards the token with its full configured scopes.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Buildkite API access token";
                    readonly secret: true;
                    readonly help: "In Personal Settings, open API Access Tokens, create a token, select the intended organization and choose Read User and Read Pipelines.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://buildkite.com/docs/apis/rest-api/pipelines#get-a-pipeline";
                readonly base_url: "https://api.buildkite.com/v2";
                readonly accepts: readonly [{
                    readonly credential: "rest_read_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /user";
                    readonly account: "{id}";
                    readonly response_fields: readonly ["id"];
                };
                readonly actions: readonly [{
                    readonly name: "get_pipeline";
                    readonly request: "GET /organizations/{organization}/pipelines/{pipeline}";
                    readonly summary: "Read the definition and metadata for one pipeline by organization and pipeline slugs.";
                    readonly input: {
                        readonly organization: {
                            readonly type: "string";
                            readonly description: "Organization slug in the Buildkite URL.";
                            readonly required: true;
                        };
                        readonly pipeline: {
                            readonly type: "string";
                            readonly description: "Pipeline slug in the Buildkite URL.";
                            readonly required: true;
                        };
                    };
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.buildkite.com/direct";
                readonly accepts: readonly [{
                    readonly credential: "rest_read_token";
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
                readonly from: readonly ["https://buildkite.com/docs/apis/managing-api-tokens", "https://buildkite.com/docs/apis/rest-api#authentication"];
                readonly quote: "Buildkite API access tokens are issued to individual Buildkite user accounts, not Buildkite organizations.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://buildkite.com/docs/apis/rest-api/user", "https://buildkite.com/docs/apis/rest-api/pipelines#get-a-pipeline"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://buildkite.com/docs/apis/mcp-server", "https://buildkite.com/docs/platform/security/oauth"];
                readonly quote: "The token is forwarded to the Buildkite REST API";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.buildkite_owner_pipeline_receipt";
            readonly detail: "The current user endpoint rejected an anonymous call with 401. The positive user receipt and a pipeline read need an authorized token scoped to the selected organization.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.buildkite_owner_token_and_oauth";
            readonly detail: "The catalog uses the documented direct bearer endpoint. Verifying a tool call needs a scoped token. The separate interactive OAuth endpoint still needs an organization consent and tool receipt.";
        }];
    };
};
export default _default;
