declare const _default: {
    readonly name: "Calendly";
    readonly mcp: {
        readonly url: "https://mcp.calendly.com";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp";
        }];
    };
    readonly credentials: {
        readonly mcp: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Calendly";
            readonly permissions: "What the signed-in person can see and do in Calendly scheduling through the MCP tools, limited to the scopes mcp:scheduling:read and mcp:scheduling:write. This sign-in works on the MCP server only, not on the API.";
            readonly discover: "https://mcp.calendly.com";
            readonly registration: "dynamic";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Calendly";
    readonly mcp: {
        readonly url: "https://mcp.calendly.com";
        readonly auth: readonly ["oauth"];
    };
};
