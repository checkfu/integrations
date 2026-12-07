declare const _default: {
    readonly name: "GetResponse";
    readonly mcp: {
        readonly url: "https://mcp.getresponse.com/";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_login";
        }];
    };
    readonly credentials: {
        readonly mcp_login: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to GetResponse MCP";
            readonly discover: "https://mcp.getresponse.com/";
            readonly registration: "dynamic";
            readonly permissions: "MCP actions run with the permissions of the GetResponse account you authorize. The server includes tools that can create or update account data.";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "GetResponse";
    readonly mcp: {
        readonly url: "https://mcp.getresponse.com/";
        readonly auth: readonly ["oauth"];
    };
};
