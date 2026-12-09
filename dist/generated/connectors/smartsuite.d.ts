declare const _default: {
    readonly name: "SmartSuite";
    readonly mcp: {
        readonly url: "https://app.smartsuite.com/v1/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to SmartSuite MCP";
            readonly permissions: "Workspace administrators control whether MCP can read or write. The server uses the signed-in member's permissions.";
            readonly discover: "https://app.smartsuite.com/v1/mcp";
            readonly registration: "dynamic";
        };
    };
    readonly settings: readonly [{
        readonly id: "workspace_id";
        readonly label: "Workspace ID";
        readonly placeholder: "sv25cxf2";
        readonly pattern: "^[A-Za-z0-9]{8}$";
        readonly help: "Copy the eight characters after app.smartsuite.com in the workspace URL.";
    }, {
        readonly id: "solution_id";
        readonly label: "Solution ID";
        readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
        readonly help: "Copy the solution ID from the workspace URL.";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "SmartSuite";
    readonly mcp: {
        readonly url: "https://app.smartsuite.com/v1/mcp";
        readonly auth: readonly ["oauth"];
    };
};
