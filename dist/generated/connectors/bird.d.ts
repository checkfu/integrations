declare const _default: {
    readonly name: "Bird (MessageBird)";
    readonly mcp: {
        readonly url: "https://mcp.bird.com";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_login";
        }];
    };
    readonly credentials: {
        readonly mcp_login: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Bird MCP";
            readonly discover: "https://mcp.bird.com";
            readonly registration: "dynamic";
            readonly permissions: "The hosted MCP server requests a separate Bird OAuth grant limited by the signed-in user's permissions and the scopes they approve.";
        };
    };
    readonly settings: readonly [{
        readonly id: "workspace_id";
        readonly label: "Bird Engagement workspace ID";
        readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
        readonly help: "Enter the workspace ID from the Engagement Platform at app.bird.com.";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Bird (MessageBird)";
    readonly mcp: {
        readonly url: "https://mcp.bird.com";
        readonly auth: readonly ["oauth"];
    };
};
