declare const _default: {
    readonly name: "RudderStack";
    readonly mcp: {
        readonly url: "https://mcp.rudderstack.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to RudderStack";
            readonly permissions: "Access follows the signed-in user's role and workspace permissions. Some available tools write configuration or execute warehouse work.";
            readonly discover: "https://mcp.rudderstack.com/mcp";
            readonly registration: "dynamic";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "RudderStack";
    readonly mcp: {
        readonly url: "https://mcp.rudderstack.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
