declare const _default: {
    readonly name: "Salesloft";
    readonly mcp: {
        readonly url: "https://mcp.salesloft.com/sse";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Salesloft MCP";
            readonly permissions: "Uses the permissions of the signed-in Salesloft user and the scopes approved for the MCP client. The issuer advertises read scopes and ai_feedback:write.";
            readonly discover: "https://mcp.salesloft.com/sse";
            readonly registration: "dynamic";
            readonly client: {
                readonly setup: readonly ["Use a Salesloft team with an Agent package and have a team admin enable the MCP server.", "Sign in with your Salesloft user and review the requested permissions."];
            };
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Salesloft";
    readonly mcp: {
        readonly url: "https://mcp.salesloft.com/sse";
        readonly auth: readonly ["oauth"];
    };
};
