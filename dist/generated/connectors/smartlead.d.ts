declare const _default: {
    readonly name: "Smartlead";
    readonly mcp: {
        readonly url: "https://mcp.smartlead.ai/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }, {
            readonly credential: "admin_api_key";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Smartlead MCP";
            readonly discover: "https://mcp.smartlead.ai/mcp";
            readonly registration: "dynamic";
            readonly token_url: "https://server.smartlead.ai/api/mcp-oauth/token";
            readonly permissions: "Authorizing creates a dedicated MCP API key in the approving account. Available tools can read outreach and inbox data, change campaigns, send mail, and spend credits. Delete that key in Smartlead to revoke the connection.";
            readonly client: {
                readonly setup: readonly ["Use a paid Smartlead account and sign in to Smartlead to approve the connection.", "Register a public OAuth client dynamically and use S256 PKCE with this connection's callback URL."];
            };
        };
        readonly admin_api_key: {
            readonly type: "secret";
            readonly label: "Smartlead admin API key";
            readonly permissions: "Has full account API access, including actions that change campaigns or send mail. The account key check accepts main account keys. Client API keys have separate access and return 404 from that check.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Smartlead admin API key";
                readonly secret: true;
                readonly help: "An account owner or admin on an eligible plan can create a named key under Settings, API Key Management, Admin API Keys. Use a separate key for this connection.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Smartlead";
    readonly mcp: {
        readonly url: "https://mcp.smartlead.ai/mcp";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
