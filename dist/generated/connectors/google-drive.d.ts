declare const _default: {
    readonly name: "Google Drive";
    readonly mcp: {
        readonly url: "https://drivemcp.googleapis.com/mcp/v1";
        readonly registration: "preregistered";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Google, using your own OAuth client";
            readonly permissions: "Through the Drive MCP server, as the person who signs in: search, read, download, create, copy, update and trash files, read their permissions and revisions, and list shared drives. Google's configuration page asks for two scopes: drive.readonly and drive.file (files the app creates or opens). The server's own metadata also lists the full drive scope. This sign-in works on the MCP server only.";
            readonly discover: "https://drivemcp.googleapis.com/mcp/v1";
            readonly registration: "pre_registered";
            readonly client: {
                readonly setup: readonly ["In Google Cloud, create or choose a project, and enable the Google Drive API (drive.googleapis.com) and the Drive MCP API (drivemcp.googleapis.com).", "In Google Auth Platform, configure the OAuth consent screen (Branding, Audience, Data Access). Name the app \"Drive MCP Server\", set the audience to Internal, or to External with test users added, and under Data Access add the scopes drive.readonly and drive.file (each under https://www.googleapis.com/auth/).", "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}", "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."];
            };
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Google Drive";
    readonly mcp: {
        readonly url: "https://drivemcp.googleapis.com/mcp/v1";
        readonly auth: readonly ["oauth"];
    };
};
