declare const _default: {
    readonly name: "Dropbox";
    readonly mcp: {
        readonly url: "https://mcp.dropbox.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Dropbox";
            readonly permissions: "The files, sharing links, file requests and Paper docs the signed-in person can already reach in Dropbox, read and changed through the MCP tools. Dropbox says the server acts through the authenticated account. This sign-in works on the MCP server only. A Dropbox admin may restrict which apps people can register or connect.";
            readonly discover: "https://mcp.dropbox.com/mcp";
            readonly token_url: "https://api.dropboxapi.com/oauth2/token";
            readonly client: {
                readonly setup: readonly ["In the Dropbox App Console (dropbox.com/developers/apps), create an app with Scoped access and Full Dropbox access.", "Enable the file, sharing, account and file request permissions.", "Add this as a redirect URI in the app's OAuth 2 settings: {redirect_url}", "Copy the app key and app secret into the boxes below. If you add a scope later, reconnect to the server."];
            };
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Dropbox";
    readonly mcp: {
        readonly url: "https://mcp.dropbox.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
