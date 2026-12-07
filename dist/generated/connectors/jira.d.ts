declare const _default: {
    readonly name: "Jira";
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
        }, {
            readonly credential: "service_account_key";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Atlassian";
            readonly permissions: "What the signed-in person can see and do in Jira and the other Atlassian products the Rovo MCP server reaches; Atlassian says actions respect the person's existing permissions. This sign-in works on the MCP server only, not on the REST API.";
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
        readonly service_account_key: {
            readonly type: "secret";
            readonly label: "Service account API key (MCP server)";
            readonly permissions: "What the service account can do, limited to the scopes chosen when the key was created. Atlassian says the key should include read:me and read:account, or the server cannot identify the account or find its sites.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Service account API key";
                readonly secret: true;
                readonly help: "An Atlassian admin creates a service account and generates an API key with the required scopes.";
            }];
        };
    };
    readonly settings: readonly [{
        readonly id: "site";
        readonly label: "Jira site";
        readonly placeholder: "your-domain";
        readonly help: "The first part of your Jira address. If the address is https://your-domain.atlassian.net, enter your-domain.";
        readonly pattern: "^[A-Za-z0-9-]+$";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Jira";
    readonly mcp: {
        readonly url: "https://mcp.atlassian.com/v2/mcp";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
