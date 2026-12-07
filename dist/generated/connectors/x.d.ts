declare const _default: {
    readonly name: "X";
    readonly mcp: {
        readonly url: "https://api.x.com/mcp";
        readonly registration: "preregistered";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }, {
            readonly credential: "app_bearer";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with your X app (MCP server)";
            readonly permissions: "What the signed-in X account can do through the tools the MCP server offers, limited to the scopes the sign-in is granted. X keeps one live grant per app and user, so signing in from a second client with the same app revokes the first client's tokens. This sign-in works on the MCP server only.";
            readonly discover: "https://api.x.com/mcp";
            readonly registration: "pre_registered";
            readonly client: {
                readonly setup: readonly ["In the X Developer Console, create an app (or open an existing one).", "In the app's authentication settings, turn on OAuth 2.0.", "Add this callback URL: {redirect_url}", "Copy the app's OAuth 2.0 Client ID (and, for a confidential app, its Client Secret) into the boxes below."];
            };
        };
        readonly app_bearer: {
            readonly type: "secret";
            readonly label: "App-only Bearer token";
            readonly permissions: "Read access to publicly available information on X as the app, with no user context. It cannot act as any account. On the MCP server it gives read-only access.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Bearer token";
                readonly secret: true;
                readonly help: "Generated for your app in the X Developer Console.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "X";
    readonly mcp: {
        readonly url: "https://api.x.com/mcp";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
