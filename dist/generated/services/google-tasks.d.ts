declare const _default: {
    readonly format: 1;
    readonly id: "google-tasks";
    readonly name: "Google Tasks";
    readonly reference: {
        readonly domain: "google.com";
        readonly categories: readonly ["productivity"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://tasksmcp.googleapis.com/mcp/v1";
                readonly registration: "preregistered";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "discovery";
                readonly description: "https://tasks.googleapis.com/$discovery/rest?version=v1";
                readonly base_url: "https://tasks.googleapis.com";
                readonly accepts: readonly [{
                    readonly credential: "api_sign_in";
                }];
                readonly check: {
                    readonly request: "GET /tasks/v1/users/@me/lists";
                };
            };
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
            readonly api_sign_in: {
                readonly type: "oauth";
                readonly label: "Sign in with your Google Cloud OAuth app";
                readonly permissions: "Acts as the Google account that signs in, within the Tasks scopes granted: view tasks (tasks.readonly) and create, edit, organize and delete all tasks (tasks).";
                readonly authorization_url: "https://accounts.google.com/o/oauth2/v2/auth";
                readonly token_url: "https://oauth2.googleapis.com/token";
                readonly authorization_params: {
                    readonly access_type: "offline";
                };
                readonly scopes: readonly ["https://www.googleapis.com/auth/tasks", "https://www.googleapis.com/auth/tasks.readonly"];
                readonly client: {
                    readonly setup: readonly ["Open the Google Auth Platform Clients page (https://console.developers.google.com/auth/clients) and choose Create Client.", "Select the Web application application type.", "Fill in the form, add this authorized redirect URI: {redirect_url}, and choose Create.", "Copy the client ID and client secret into the boxes below."];
                };
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://workspace.google.com/products/tasks/", "https://developers.google.com/workspace/tasks"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.google.com/workspace/tasks/guides/configure-mcp-server", "https://developers.google.com/workspace/guides/configure-mcp-servers", "https://tasksmcp.googleapis.com/.well-known/oauth-protected-resource/mcp/v1"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://tasks.googleapis.com/$discovery/rest?version=v1", "https://www.googleapis.com/discovery/v1/apis?preferred=true"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.google.com/identity/protocols/oauth2/web-server"];
            };
        };
    };
};
export default _default;
