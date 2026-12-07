declare const _default: {
    readonly name: "Google Tasks";
    readonly mcp: {
        readonly url: "https://tasksmcp.googleapis.com/mcp/v1";
        readonly registration: "preregistered";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with your Google Cloud OAuth client";
            readonly permissions: "Whatever the Google account that signs in has allowed, among the two Tasks scopes the server lists: view tasks (tasks.readonly) and create, edit, organize and delete all tasks (tasks). This sign-in works on the MCP server only.";
            readonly discover: "https://tasksmcp.googleapis.com/mcp/v1";
            readonly registration: "pre_registered";
            readonly client: {
                readonly setup: readonly ["In the Google Cloud console, go to Google Auth Platform, then Clients, then Create Client.", "Select Web application as the application type and enter a name.", "Under Authorized redirect URIs choose Add URI and add this address: {redirect_url}", "Check that \"Use this client for an AI-powered agent\" is selected.", "Choose Create and copy the client ID and client secret into the boxes below."];
            };
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Google Tasks";
    readonly mcp: {
        readonly url: "https://tasksmcp.googleapis.com/mcp/v1";
        readonly auth: readonly ["oauth"];
    };
};
