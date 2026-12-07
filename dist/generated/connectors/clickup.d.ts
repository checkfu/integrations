declare const _default: {
    readonly name: "ClickUp";
    readonly mcp: {
        readonly url: "https://mcp.clickup.com/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with ClickUp";
            readonly permissions: "What the signed-in person can already do in ClickUp, in the Workspaces they choose to authorize at sign-in, through any tool the MCP server offers. This sign-in works on the MCP server only.";
            readonly discover: "https://mcp.clickup.com/mcp";
            readonly registration: "dynamic";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "ClickUp";
    readonly mcp: {
        readonly url: "https://mcp.clickup.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
