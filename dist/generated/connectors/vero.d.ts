declare const _default: {
    readonly name: "Vero";
    readonly mcp: {
        readonly url: "https://mcp.getvero.com/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "mcp_login";
        }];
    };
    readonly credentials: {
        readonly mcp_login: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Vero MCP";
            readonly discover: "https://mcp.getvero.com/mcp";
            readonly registration: "client_id_document";
            readonly permissions: "Request MCP access for the account and sign in through Vero. Use the MCP page under account settings to limit which projects the connection can access or remove the connection. The vendor connection can expose write tools in addition to reads.";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Vero";
    readonly mcp: {
        readonly url: "https://mcp.getvero.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
