declare const _default: {
    readonly name: "Heap";
    readonly mcp: {
        readonly url: "https://mcp.heapanalytics.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_login";
        }];
    };
    readonly credentials: {
        readonly mcp_login: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Heap MCP";
            readonly discover: "https://mcp.heapanalytics.com/mcp";
            readonly registration: "dynamic";
            readonly permissions: "Heap MCP is in Early Access. A Heap Admin must sign its Beta Agreement, and the user needs MCP Read Access and access to the chosen project. The connection can search event, property, and segment definitions and run analyses within the user's existing Heap permissions.";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Heap";
    readonly mcp: {
        readonly url: "https://mcp.heapanalytics.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
