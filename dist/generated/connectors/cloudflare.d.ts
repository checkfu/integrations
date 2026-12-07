declare const _default: {
    readonly name: "Cloudflare";
    readonly mcp: {
        readonly url: "https://mcp.cloudflare.com/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }, {
            readonly credential: "api_token";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Cloudflare";
            readonly permissions: "Cloudflare says connecting to its API MCP server redirects you to Cloudflare, where you choose the permissions granted to your agent. The agent can then act on your Cloudflare account within those permissions. This sign-in works on the MCP server only.";
            readonly discover: "https://mcp.cloudflare.com";
        };
        readonly api_token: {
            readonly type: "secret";
            readonly label: "API token";
            readonly permissions: "Set by the permissions chosen when the token is created. Cloudflare supports both user tokens and account tokens on its API MCP server. The token acts only within those permissions.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "API token";
                readonly secret: true;
                readonly placeholder: "cfut_...";
                readonly help: "Create a Cloudflare API token with the permissions you need (Cloudflare dashboard, API tokens). It is sent as a bearer token. The connection check calls the user token verification request, so use a user token.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Cloudflare";
    readonly mcp: {
        readonly url: "https://mcp.cloudflare.com/mcp";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
