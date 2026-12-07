declare const _default: {
    readonly name: "Affinity";
    readonly mcp: {
        readonly url: "https://mcp.affinity.co/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "mcp_oauth";
        }];
    };
    readonly credentials: {
        readonly mcp_oauth: {
            readonly type: "oauth_discovered";
            readonly label: "Affinity account OAuth";
            readonly discover: "https://mcp.affinity.co/mcp";
            readonly registration: "client_id_document";
            readonly permissions: "Requires Scale, Advanced, or Enterprise and an organization policy that permits the client. An Enterprise organization can control which roles manage MCP clients. Affinity provides mcp.read for reads and mcp for reads and writes.";
            readonly client: {
                readonly setup: readonly ["Add this client's OAuth metadata URL under Settings, Manage Apps, Client URL (CIMD).", "For read-only use, decline write access on the Affinity consent screen."];
            };
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Affinity";
    readonly mcp: {
        readonly url: "https://mcp.affinity.co/mcp";
        readonly auth: readonly ["oauth"];
    };
};
