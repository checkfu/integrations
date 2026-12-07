declare const _default: {
    readonly name: "Front";
    readonly mcp: {
        readonly url: "https://mcp.frontapp.com/mcp";
        readonly registration: "preregistered";
        readonly accepts: readonly [{
            readonly credential: "mcp_oauth";
        }];
    };
    readonly credentials: {
        readonly mcp_oauth: {
            readonly type: "oauth";
            readonly label: "Sign in with Front, using your own Front app (MCP server)";
            readonly permissions: "What the signed-in teammate's Front role allows, limited by the read, write and send scopes of the app. This sign-in works on the MCP server only.";
            readonly authorization_url: "https://app.frontapp.com/oauth/authorize";
            readonly token_url: "https://app.frontapp.com/oauth/token";
            readonly client_auth: "client_secret_basic";
            readonly scopes: readonly ["feature:mcp"];
            readonly client: {
                readonly setup: readonly ["In Front, open Settings, then Company, then Developer, and create an app.", "Add the Front MCP feature to the app and note its client ID and client secret.", "Add this redirect URL: {redirect_url}", "Request only the resource permissions the use needs.", "Copy the client ID and client secret into the boxes below."];
            };
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Front";
    readonly mcp: {
        readonly url: "https://mcp.frontapp.com/mcp";
        readonly auth: readonly [];
    };
};
