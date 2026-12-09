declare const _default: {
    readonly name: "Shippo";
    readonly mcp: {
        readonly url: "https://mcp.shippo.com";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Shippo MCP";
            readonly permissions: "Uses the signed-in Shippo account. Available tools include reads and operations that can purchase shipping labels. Review the requested access before consenting.";
            readonly discover: "https://mcp.shippo.com";
            readonly registration: "dynamic";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Shippo";
    readonly mcp: {
        readonly url: "https://mcp.shippo.com";
        readonly auth: readonly ["oauth"];
    };
};
