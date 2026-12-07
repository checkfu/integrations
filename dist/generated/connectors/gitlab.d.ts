declare const _default: {
    readonly name: "GitLab";
    readonly mcp: {
        readonly url: "https://{host}/api/v4/mcp";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }, {
            readonly credential: "fine_grained_token";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with GitLab";
            readonly permissions: "Read and write access to the GitLab MCP server's tools as the person who signs in (GitLab's mcp scope). Each tool still checks that person's own project and group permissions when it is called. This sign-in is used on the MCP server only.";
            readonly discover: "https://{host}/api/v4/mcp";
        };
        readonly fine_grained_token: {
            readonly type: "secret";
            readonly label: "Fine-grained personal access token";
            readonly permissions: "Only the resources and permissions chosen when the token was created, and only where its owner is allowed to act. The MCP server takes it only if it has the MCP tool resource with the Execute permission.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Fine-grained personal access token";
                readonly secret: true;
                readonly help: "In GitLab, select your avatar, then Edit profile, then Access > Personal access tokens, and from Generate token choose Fine-grained token. For the MCP server add the MCP tool resource with Execute. For the API add the User resource with Read, which the connection check (GET /user) needs. Then add each resource the agent should reach; MCP tools need those permissions too. Save the token: GitLab does not show it again after you leave the page.";
            }];
        };
    };
    readonly settings: readonly [{
        readonly id: "host";
        readonly label: "GitLab host";
        readonly placeholder: "gitlab.com";
        readonly help: "The host of your GitLab: gitlab.com for GitLab.com, or the host name of your GitLab Self-Managed or GitLab Dedicated instance (your instance URL without https://).";
        readonly host: {
            readonly suffixes: readonly ["gitlab.com"];
            readonly owner_named: true;
        };
        readonly default: "gitlab.com";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "GitLab";
    readonly mcp: {
        readonly url: "https://{host}/api/v4/mcp";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
