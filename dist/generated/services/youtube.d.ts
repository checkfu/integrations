declare const _default: {
    readonly format: 1;
    readonly id: "youtube";
    readonly name: "YouTube";
    readonly reference: {
        readonly domain: "youtube.com";
        readonly categories: readonly ["video"];
        readonly surfaces: {
            readonly api: {
                readonly type: "discovery";
                readonly description: "https://youtube.googleapis.com/$discovery/rest?version=v3";
                readonly base_url: "https://youtube.googleapis.com";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
                readonly check: {
                    readonly request: "GET /youtube/v3/channels?part=snippet&mine=true";
                    readonly account: "{items.0.snippet.title}";
                };
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth";
                readonly label: "Sign in with Google, using your own OAuth client";
                readonly permissions: "As the person who signs in: read their YouTube account (youtube.readonly: \"View your YouTube account\", in Google's words), including their channel, playlists and liked videos, and read public videos, channels and playlists. The Discovery document lists no write method (uploads, ratings, comments, playlist changes) under this scope, so those tools need a wider scope that this entry does not ask for.";
                readonly authorization_url: "https://accounts.google.com/o/oauth2/v2/auth";
                readonly token_url: "https://oauth2.googleapis.com/token";
                readonly scopes: readonly ["https://www.googleapis.com/auth/youtube.readonly"];
                readonly authorization_params: {
                    readonly access_type: "offline";
                };
                readonly client: {
                    readonly setup: readonly ["In the Google Cloud console, create or choose a project, then open the API Library and enable the YouTube Data API v3.", "In Google Auth Platform, configure the OAuth consent screen and add the scope https://www.googleapis.com/auth/youtube.readonly.", "In Google Auth Platform, Clients, choose Create client and set the application type to Web application.", "Add this authorized redirect URI: {redirect_url}", "Create the client, then copy its client ID and client secret into the boxes below."];
                };
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://about.youtube/", "https://brand.youtube/", "https://developers.google.com/youtube/data", "https://developers.google.com/youtube/terms/branding-guidelines"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.google.com/youtube/data/guides/authentication", "https://developers.google.com/identity/protocols/oauth2/web-server"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://youtube.googleapis.com/$discovery/rest?version=v3"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.google.com/youtube/data/guides/push_notifications", "https://pubsubhubbub.github.io/PubSubHubbub/pubsubhubbub-core-0.4.html"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.cloud.google.com/mcp/supported-products", "https://developers.google.com/workspace/guides/configure-mcp-servers"];
            };
        };
    };
};
export default _default;
