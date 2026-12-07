declare const _default: {
    readonly name: "Gmail";
    readonly mcp: {
        readonly url: "https://gmailmcp.googleapis.com/mcp/v1";
        readonly registration: "preregistered";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with your Google Cloud OAuth client";
            readonly permissions: "Whatever the Google account that signs in has allowed, among the Gmail scopes the server lists: read, compose, modify (read, write and send mail, but not permanent deletion) and, for create_filter only, basic settings. Gmail classes readonly, compose and modify as restricted scopes. This sign-in works on the MCP server only.";
            readonly discover: "https://gmailmcp.googleapis.com/mcp/v1";
            readonly registration: "pre_registered";
            readonly client: {
                readonly setup: readonly ["Open the Google Cloud console and select or create a project.", "Enable the Gmail API (gmail.googleapis.com) and the Gmail MCP API (gmailmcp.googleapis.com).", "Under Google Auth Platform, configure the OAuth consent screen (Branding, Audience, Data Access). Name the app \"Gmail MCP Server\". If the audience is External, add yourself as a test user.", "Under Data Access, add the scopes gmail.readonly, gmail.compose and gmail.modify, and gmail.settings.basic if the agent should create filters.", "Under Clients choose Create Client, select the Web application type, and select \"Use this client for an AI-powered agent\".", "Add this authorized redirect URI: {redirect_url}", "Copy the client ID and secret into the boxes below."];
            };
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Gmail";
    readonly mcp: {
        readonly url: "https://gmailmcp.googleapis.com/mcp/v1";
        readonly auth: readonly ["oauth"];
    };
};
