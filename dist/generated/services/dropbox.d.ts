declare const _default: {
    readonly format: 1;
    readonly id: "dropbox";
    readonly name: "Dropbox";
    readonly reference: {
        readonly domain: "dropbox.com";
        readonly categories: readonly ["files"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.dropbox.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.dropboxapi.com";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "POST /2/users/get_current_account";
                    readonly account: "{name.display_name}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "app_secret";
                }];
                readonly requires: "A Dropbox app with the webhook address added in the Developer Console. Notifications are sent only for accounts connected to the app through OAuth, and for a scoped app the person must have authorized files.metadata.read.";
                readonly by_hand: true;
                readonly setup: readonly ["In the Dropbox Developer Console, open your app and its Settings tab.", "In the Webhooks section, enter this as the full URI and click Add webhook: {events_url}", "Dropbox sends a GET request with a challenge to the address; it must answer for the webhook to be added.", "Copy the app secret from the same Settings tab into the box below."];
                readonly handshake: {
                    readonly when: {
                        readonly method: "GET";
                        readonly query: "challenge";
                    };
                    readonly respond: {
                        readonly status: 200;
                        readonly headers: {
                            readonly "Content-Type": "text/plain";
                            readonly "X-Content-Type-Options": "nosniff";
                        };
                        readonly body: "{query.challenge}";
                    };
                };
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-Dropbox-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "list_folder";
                readonly deliveries_repeat: true;
                readonly types: readonly [{
                    readonly type: "list_folder";
                    readonly summary: "Files changed for the listed accounts and users; the notification names them, and the changes are read with /files/list_folder/continue.";
                }];
            };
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
            readonly app_secret: {
                readonly type: "secret";
                readonly label: "App secret";
                readonly permissions: "Proves a notification came from Dropbox. The app secret is also what the app uses to prove itself when it signs in, so keep it private: anyone who holds it can send notifications that are accepted.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "App secret";
                    readonly secret: true;
                    readonly help: "In the Dropbox App Console, open your app and its Settings tab. The app secret is shown next to the app key.";
                }];
            };
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Dropbox access token";
                readonly permissions: "Everything the token's app and scopes allow in the owner's Dropbox, through requests the app writes itself. Dropbox says a token made with Generate access token is short-lived; a person signing in with the OAuth flow gets longer access.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "In the Dropbox App Console, open your app, then its Settings tab, and click Generate access token in the OAuth 2 section. The app needs the permissions its requests use.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.dropbox.com/", "https://www.dropbox.com/branding", "https://brand.dropbox.com/", "https://docs.dropboxapi.com/dropbox-api/docs/developer-resources/branding-guide.md", "https://help.dropbox.com/"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://help.dropbox.com/integrations/connect-dropbox-mcp-server"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.dropboxapi.com/dropbox-api/docs/get-started/authorization", "https://docs.dropboxapi.com/dropbox-api/docs/oauth", "https://help.dropbox.com/integrations/connect-dropbox-mcp-server"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.dropboxapi.com/dropbox-api/docs/webhooks"];
            };
            readonly api: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://docs.dropboxapi.com/dropbox-api/docs/get-started/authorization.md", "https://docs.dropboxapi.com/dropbox-api/docs/get-started/quick-start.md", "https://docs.dropboxapi.com/dropbox-api/api-reference/user-endpoints/users/get-current-account.md"];
            };
        };
    };
};
export default _default;
