declare const _default: {
    readonly format: 1;
    readonly id: "confluence";
    readonly name: "Confluence";
    readonly reference: {
        readonly domain: "atlassian.com";
        readonly categories: readonly ["documentation"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.atlassian.com/v2/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }, {
                    readonly credential: "mcp_api_token";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{email}";
                            readonly password: "{token}";
                        };
                    };
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://dac-static.atlassian.com/cloud/confluence/openapi-v2.v3.json";
                readonly base_url: "https://{site}.atlassian.net";
                readonly document_base_url: "https://{site}.atlassian.net/wiki/api/v2";
                readonly document_operations: readonly ["getSpaces"];
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{email}";
                            readonly password: "{token}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /wiki/rest/api/user/current";
                    readonly expect: {
                        readonly type: "known";
                    };
                    readonly account: "{accountId}";
                };
            };
        };
        readonly settings: readonly [{
            readonly id: "site";
            readonly label: "Confluence site";
            readonly placeholder: "your-domain";
            readonly help: "The first part of your Confluence address. If the address is https://your-domain.atlassian.net, enter your-domain.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Atlassian";
                readonly permissions: "What the signed-in person can see and do in Confluence and the other Atlassian products the Rovo MCP server reaches; Atlassian says actions respect the person's existing permissions. This sign-in works on the MCP server only, not on the REST API.";
                readonly discover: "https://mcp.atlassian.com/v2/mcp";
            };
            readonly mcp_api_token: {
                readonly type: "secret";
                readonly label: "Personal API token (MCP server)";
                readonly permissions: "What the token's owner can do, limited to the scopes chosen when the token was created. An organization admin must have API token authentication turned on for the Atlassian Rovo MCP server. Sent to the MCP server only.";
                readonly fields: readonly [{
                    readonly id: "email";
                    readonly label: "Atlassian account email";
                    readonly placeholder: "you@example.com";
                    readonly help: "The email address of the Atlassian account that owns the token.";
                }, {
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "Create one at id.atlassian.com/manage/api-tokens, with the scopes the agent needs.";
                }];
            };
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Unscoped personal API token (REST API)";
                readonly permissions: "Everything the token's owner can do in Confluence through the REST API. Scoped tokens use the Atlassian API gateway with a Cloud ID.";
                readonly fields: readonly [{
                    readonly id: "email";
                    readonly label: "Atlassian account email";
                    readonly placeholder: "you@example.com";
                    readonly help: "The email address of the Atlassian account that owns the token.";
                }, {
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "Select Create API token without scopes at id.atlassian.com/manage/api-tokens.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.atlassian.com/software/confluence", "https://support.atlassian.com/confluence-cloud/", "https://status.atlassian.com/", "https://atlassian.design/foundations/logos"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://support.atlassian.com/atlassian-ai-gateway/docs/get-started-with-the-atlassian-remote-mcp-server/", "https://support.atlassian.com/atlassian-ai-gateway/docs/configure-authentication-via-api-token/", "https://mcp.atlassian.com/.well-known/oauth-protected-resource"];
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.atlassian.com/cloud/confluence/basic-auth-for-rest-apis/", "https://support.atlassian.com/atlassian-account/docs/manage-api-tokens-for-your-atlassian-account/", "https://support.atlassian.com/atlassian-ai-gateway/docs/configure-authentication-via-api-token/", "https://developer.atlassian.com/cloud/confluence/oauth-2-3lo-apps.md", "https://developer.atlassian.com/cloud/confluence/scopes-for-oauth-2-3LO-and-forge-apps.md"];
            };
            readonly api: {
                readonly read: "2026-12-09";
                readonly from: readonly ["https://dac-static.atlassian.com/cloud/confluence/openapi-v2.v3.json", "https://developer.atlassian.com/cloud/confluence/rest/v1/api-group-users/#api-wiki-rest-api-user-current-get", "https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space/"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.atlassian.com/cloud/confluence/modules/webhook/"];
            };
        };
    };
};
export default _default;
