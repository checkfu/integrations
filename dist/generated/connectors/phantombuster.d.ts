declare const _default: {
    readonly name: "PhantomBuster";
    readonly mcp: {
        readonly url: "https://mcp.phantombuster.com";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "mcp_oauth";
        }];
    };
    readonly credentials: {
        readonly mcp_oauth: {
            readonly type: "oauth_discovered";
            readonly label: "PhantomBuster MCP OAuth";
            readonly discover: "https://mcp.phantombuster.com";
            readonly registration: "client_id_document";
            readonly permissions: "The sign-in grants MCP access to the selected workspace, including documented write tools. Choose the intended workspace when authorizing.";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "PhantomBuster";
    readonly mcp: {
        readonly url: "https://mcp.phantombuster.com";
        readonly auth: readonly ["oauth"];
    };
};
