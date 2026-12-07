declare const _default: {
    readonly name: "Google Docs";
    readonly mcp: {
        readonly url: "https://docsmcp.googleapis.com/mcp/v1";
        readonly registration: "preregistered";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Google, using your own OAuth client";
            readonly permissions: "Through the Docs MCP server, as the person who signs in: read a document and update it (the server has two tools, read_doc and update_doc). Google's configuration page asks for four scopes: drive.readonly, drive.file, documents.readonly and documents. This sign-in works on the MCP server only.";
            readonly discover: "https://docsmcp.googleapis.com/mcp/v1";
            readonly registration: "pre_registered";
            readonly client: {
                readonly setup: readonly ["In Google Cloud, create or choose a project, and enable the Google Docs API (docs.googleapis.com) and the Docs MCP API (docsmcp.googleapis.com).", "In Google Auth Platform, create the OAuth consent screen (Google's example app name is Docs MCP Server), set the audience to Internal, or to External with test users added, and under Data Access add the scopes drive.readonly, drive.file, documents.readonly and documents (each under https://www.googleapis.com/auth/).", "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}", "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."];
            };
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Google Docs";
    readonly mcp: {
        readonly url: "https://docsmcp.googleapis.com/mcp/v1";
        readonly auth: readonly ["oauth"];
    };
};
