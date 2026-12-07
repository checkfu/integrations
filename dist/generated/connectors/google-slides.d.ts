declare const _default: {
    readonly name: "Google Slides";
    readonly mcp: {
        readonly url: "https://slidesmcp.googleapis.com/mcp/v1self";
        readonly registration: "preregistered";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Slides MCP with your own OAuth client";
            readonly discover: "https://slidesmcp.googleapis.com/mcp/v1self";
            readonly registration: "pre_registered";
            readonly permissions: "Select the presentations.readonly scope for read-only access.";
            readonly client: {
                readonly setup: readonly ["Enable the Google Slides MCP server and configure the OAuth consent screen.", "Create a Web application client with this authorized redirect URI: {redirect_url}", "Select Use this client for an AI-powered agent and copy the client ID and secret."];
            };
        };
    };
    readonly settings: readonly [{
        readonly id: "presentation_id";
        readonly label: "Google Slides presentation ID";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Google Slides";
    readonly mcp: {
        readonly url: "https://slidesmcp.googleapis.com/mcp/v1self";
        readonly auth: readonly ["oauth"];
    };
};
