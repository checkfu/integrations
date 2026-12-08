declare const _default: {
    readonly name: "Canva";
    readonly mcp: {
        readonly url: "https://api.canva.com/connect/v1/mcp";
        readonly registration: "preregistered";
        readonly accepts: readonly [{
            readonly credential: "assistant_app";
        }];
    };
    readonly credentials: {
        readonly assistant_app: {
            readonly type: "oauth_discovered";
            readonly label: "Canva MCP app";
            readonly discover: "https://api.canva.com/connect/v1/mcp";
            readonly registration: "preregistered";
            readonly permissions: "Canva MCP authenticates each user. Its tools can act on designs or assets according to that user's rights, the authorized scopes and their Canva plan.";
            readonly client: {
                readonly setup: readonly ["In the Canva Developer Portal, create an app with Canva MCP enabled.", "Add {redirect_url} to the app's Redirect URLs and copy its client ID and client secret."];
            };
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Canva";
    readonly mcp: {
        readonly url: "https://api.canva.com/connect/v1/mcp";
        readonly auth: readonly ["oauth"];
    };
};
