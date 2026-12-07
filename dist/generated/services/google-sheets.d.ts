declare const _default: {
    readonly format: 1;
    readonly id: "google-sheets";
    readonly name: "Google Sheets";
    readonly reference: {
        readonly domain: "google.com";
        readonly categories: readonly ["spreadsheets"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://sheetsmcp.googleapis.com/mcp/v1";
                readonly registration: "preregistered";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "channel_token";
                }];
                readonly requires: "A Google account that can read the spreadsheet, and an OAuth access token allowed to call the Drive API's files.watch method.";
                readonly setup: readonly ["Pick a channel token: any text up to 256 characters, and enter it in the box below.", "Send POST https://www.googleapis.com/drive/v3/files/SPREADSHEET_ID/watch with an OAuth bearer token and a JSON body holding a unique id (up to 64 characters), type set to web_hook, address set to {events_url}, and token set to the channel token.", "Google sends a sync message first, then a notification each time the watched file changes. A notification has no body: call the Drive or Sheets API to read what changed.", "A files channel lasts at most one day. Google does not renew a channel; call watch again with a new unique id before it expires."];
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "token";
                    readonly header: "X-Goog-Channel-Token";
                };
                readonly event_type: "{header.X-Goog-Resource-State}";
                readonly event_id: "{header.X-Goog-Channel-ID}:{header.X-Goog-Message-Number}";
                readonly ignore_types: readonly ["sync"];
                readonly types: readonly [{
                    readonly type: "add";
                    readonly summary: "A file resource state Google's Drive push page lists for files channels; the page does not describe when it is sent.";
                }, {
                    readonly type: "remove";
                    readonly summary: "A file resource state Google's Drive push page lists for files channels; the page does not describe when it is sent.";
                }, {
                    readonly type: "update";
                    readonly summary: "A file resource state Google's Drive push page lists for files channels; X-Goog-Changed then says what changed (content, properties, parents, children or permissions).";
                }, {
                    readonly type: "trash";
                    readonly summary: "A file resource state Google's Drive push page lists for files channels; the page does not describe when it is sent.";
                }, {
                    readonly type: "untrash";
                    readonly summary: "A file resource state Google's Drive push page lists for files channels; the page does not describe when it is sent.";
                }];
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Google, using your own OAuth client";
                readonly permissions: "Through the Sheets MCP server, as the person who signs in: read spreadsheet values and structure, write values and formulas, append rows, insert rows or columns, clear ranges, copy a sheet to another spreadsheet and apply batch changes. Google's configuration page asks for four scopes: drive.readonly, drive.file, spreadsheets.readonly and spreadsheets. This sign-in works on the MCP server only.";
                readonly discover: "https://sheetsmcp.googleapis.com/mcp/v1";
                readonly registration: "pre_registered";
                readonly client: {
                    readonly setup: readonly ["In Google Cloud, create or choose a project, and enable the Google Sheets API (sheets.googleapis.com) and the Sheets MCP API (sheetsmcp.googleapis.com).", "In Google Auth Platform, create the OAuth consent screen (Google's example app name is Sheets MCP Server), set the audience to Internal, or to External with test users added, and under Data Access add the scopes drive.readonly, drive.file, spreadsheets.readonly and spreadsheets (each under https://www.googleapis.com/auth/).", "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}", "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."];
                };
            };
            readonly channel_token: {
                readonly type: "secret";
                readonly label: "Notification channel token";
                readonly permissions: "Proves a notification came from a channel you created. Grants no access to Google Sheets or Drive.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Channel token";
                    readonly secret: true;
                    readonly help: "Any text up to 256 characters that you choose. Send the same text as the token field when you create the watch channel. Google says not to put sensitive data in it.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://workspace.google.com/intl/en/products/sheets/", "https://developers.google.com/workspace/sheets/api/guides/concepts", "https://developers.google.com/workspace/sheets/api/reference/rest", "https://developers.google.com/workspace/sheets/release-notes", "https://partnermarketinghub.withgoogle.com/brands/google/branding-guidelines/how-to-show-googles-brand/"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.google.com/workspace/sheets/api/guides/configure-mcp-server", "https://developers.google.com/workspace/guides/mcp-server-tools", "https://sheetsmcp.googleapis.com/.well-known/oauth-protected-resource/mcp/v1"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.google.com/workspace/sheets/api/guides/configure-mcp-server", "https://developers.google.com/workspace/drive/api/guides/push"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.google.com/workspace/drive/api/guides/push"];
            };
        };
    };
};
export default _default;
