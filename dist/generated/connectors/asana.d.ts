declare const _default: {
    readonly name: "Asana";
    readonly mcp: {
        readonly url: "https://mcp.asana.com/v2/mcp";
        readonly registration: "preregistered";
        readonly accepts: readonly [{
            readonly credential: "mcp_app";
        }];
    };
    readonly credentials: {
        readonly mcp_app: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with your Asana MCP app";
            readonly permissions: "Everything the signed-in person can already see and do in Asana, through any tool the MCP server offers now or adds later. Asana has no narrower permissions for MCP. Actions appear in Asana as made by that person. The token works on the MCP server only, not on the API.";
            readonly discover: "https://mcp.asana.com/v2/mcp";
            readonly client: {
                readonly setup: readonly ["Open Asana's developer console at app.asana.com/0/my-apps and choose Create new app.", "Enter an app name, select \"MCP app\" as the app type, and choose Create app.", "In the sidebar, open OAuth and add this redirect URL: {redirect_url}", "In the sidebar, open Manage distribution. Choose Specific workspaces and add each workspace that will use the app, or choose Any workspace. Save changes.", "Copy the app's client ID and client secret into the boxes below.", "If your organization blocks the app in Asana's app management, Asana asks you at sign-in to send your admin a request to unblock it."];
            };
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Asana";
    readonly mcp: {
        readonly url: "https://mcp.asana.com/v2/mcp";
        readonly auth: readonly ["oauth"];
    };
};
