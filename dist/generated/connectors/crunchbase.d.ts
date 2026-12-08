declare const _default: {
    readonly name: "Crunchbase";
    readonly mcp: {
        readonly url: "https://mcp.crunchbase.com";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Crunchbase MCP";
            readonly discover: "https://mcp.crunchbase.com";
            readonly registration: "client_id_document";
            readonly permissions: "Each user grants access from their own Crunchbase account. Their account tier and data-token allowance apply. Shared or unattended access requires separate arrangements with Crunchbase.";
            readonly client: {
                readonly setup: readonly ["Use a client with a published Client ID Metadata Document and complete the browser consent flow.", "For a manually registered client, add your exact callback URLs under Account Settings > Integrations > MCP."];
            };
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Crunchbase";
    readonly mcp: {
        readonly url: "https://mcp.crunchbase.com";
        readonly auth: readonly ["oauth"];
    };
};
