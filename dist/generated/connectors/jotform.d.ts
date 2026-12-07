declare const _default: {
    readonly name: "Jotform";
    readonly mcp: {
        readonly url: "https://mcp.jotform.com";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Jotform";
            readonly permissions: "What you approve on Jotform's consent screen: access to your forms and submissions for the assistant you connect, governed by scopes. Protected health information is reachable only on a HIPAA-enabled plan, and only when the scopes granted include it. You can review or end each connection in your account under Connected Apps, Jotform MCP, Clients.";
            readonly discover: "https://mcp.jotform.com";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Jotform";
    readonly mcp: {
        readonly url: "https://mcp.jotform.com";
        readonly auth: readonly ["oauth"];
    };
};
