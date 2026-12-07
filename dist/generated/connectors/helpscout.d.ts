declare const _default: {
    readonly name: "Help Scout";
    readonly mcp: {
        readonly url: "https://mcp.helpscout.net/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_oauth";
        }];
    };
    readonly credentials: {
        readonly mcp_oauth: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Help Scout (MCP server)";
            readonly permissions: "What the signed-in Help Scout user can view: the connector acts as that user, and Help Scout says it is read-only.";
            readonly discover: "https://mcp.helpscout.net/mcp";
            readonly registration: "dynamic";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Help Scout";
    readonly mcp: {
        readonly url: "https://mcp.helpscout.net/mcp";
        readonly auth: readonly ["oauth"];
    };
};
