declare const _default: {
    readonly name: "HubSpot";
    readonly mcp: {
        readonly url: "https://mcp.hubspot.com";
        readonly registration: "preregistered";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with your HubSpot MCP connector";
            readonly permissions: "What the signed-in person can already see and change in HubSpot, narrowed to the permissions they grant on HubSpot's consent screen. This entry uses it for the MCP server only.";
            readonly discover: "https://mcp.hubspot.com";
            readonly client: {
                readonly setup: readonly ["In your HubSpot account, open Development, then MCP Connectors in the left sidebar, and choose Create MCP connector.", "Enter a name for the connector and, as its Redirect URL, this address: {redirect_url}", "Choose Create. HubSpot then shows the connector's details page.", "Copy the Client ID and Client secret from that page into the boxes below.", "While signing in, select the HubSpot account to connect and the permissions to grant."];
            };
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "HubSpot";
    readonly mcp: {
        readonly url: "https://mcp.hubspot.com";
        readonly auth: readonly ["oauth"];
    };
};
