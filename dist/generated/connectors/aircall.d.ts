declare const _default: {
    readonly name: "Aircall";
    readonly mcp: {
        readonly url: "https://mcp.aircall.io/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "mcp_beta_oauth";
        }];
    };
    readonly credentials: {
        readonly mcp_beta_oauth: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Aircall MCP (beta)";
            readonly discover: "https://mcp.aircall.io/mcp";
            readonly registration: "client_id_document";
            readonly permissions: "An Aircall account enrolled in the MCP beta and a user who can create API keys are required. The OAuth grant reads calls and available conversation intelligence across the Aircall account. Aircall offers no per-user restrictions on the grant. Conversation intelligence requires the Aircall AI add-on.";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Aircall";
    readonly mcp: {
        readonly url: "https://mcp.aircall.io/mcp";
        readonly auth: readonly ["oauth"];
    };
};
