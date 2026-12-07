declare const _default: {
    readonly name: "Webflow";
    readonly mcp: {
        readonly url: "https://mcp.webflow.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "app";
        }];
    };
    readonly credentials: {
        readonly app: {
            readonly type: "oauth";
            readonly label: "Sign in with your Webflow app";
            readonly permissions: "Limited to the scopes the app is configured with and the person signing in grants, on the sites or workspaces they authorize.";
            readonly authorization_url: "https://webflow.com/oauth/authorize";
            readonly token_url: "https://api.webflow.com/oauth/access_token";
            readonly scopes: readonly ["sites:read"];
            readonly client: {
                readonly setup: readonly ["Register a Data Client App in your Webflow workspace.", "Set its redirect URI to: {redirect_url}", "Choose the scopes the agent should have.", "Copy the client ID and client secret into the boxes below."];
            };
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Webflow";
    readonly mcp: {
        readonly url: "https://mcp.webflow.com/mcp";
        readonly auth: readonly [];
    };
};
