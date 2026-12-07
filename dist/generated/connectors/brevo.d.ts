declare const _default: {
    readonly name: "Brevo";
    readonly mcp: {
        readonly url: "https://mcp.brevo.com/v1/brevo/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_key";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly mcp_key: {
            readonly type: "secret";
            readonly label: "Brevo MCP key";
            readonly permissions: "Brevo says this key grants full read and write access to your account through the MCP server. It works on the MCP server only.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "MCP key";
                readonly secret: true;
                readonly help: "In Brevo go to Account, then SMTP & API, then API Keys. Click Generate a new API key and turn on Create MCP server API key. Copy the key right away.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Brevo";
    readonly mcp: {
        readonly url: "https://mcp.brevo.com/v1/brevo/mcp";
        readonly auth: readonly ["bearer"];
    };
};
