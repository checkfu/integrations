declare const _default: {
    readonly format: 1;
    readonly id: "spotify";
    readonly name: "Spotify";
    readonly reference: {
        readonly domain: "spotify.com";
        readonly categories: readonly ["streaming"];
        readonly credentials: {
            readonly app: {
                readonly type: "client_credentials";
                readonly label: "Spotify app client ID and secret";
                readonly permissions: "The app token can read public Spotify catalog data without any user scopes.";
                readonly token_url: "https://accounts.spotify.com/api/token";
                readonly client_auth: "client_secret_basic";
                readonly scopes: readonly [];
                readonly client: {
                    readonly setup: readonly ["Create a Web API app in the Spotify Developer Dashboard.", "Copy the app's client ID and client secret from its settings.", "Keep an active Spotify Premium subscription on the app owner's account when using Development Mode."];
                };
            };
        };
        readonly settings: readonly [{
            readonly id: "artist_id";
            readonly label: "Spotify artist ID";
            readonly help: "The Spotify ID of a public artist to use for the credential check.";
        }];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developer.spotify.com/documentation/web-api/reference";
                readonly base_url: "https://api.spotify.com/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "app";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {access_token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /artists/{artist_id}";
                    readonly expect: {
                        readonly type: "artist";
                    };
                };
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.spotify.com/documentation/web-api/tutorials/client-credentials-flow", "https://developer.spotify.com/documentation/web-api/tutorials/getting-started"];
                readonly quote: "Authorization: Basic <base64 encoded client_id:client_secret>";
            };
            readonly token_endpoint: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.spotify.com/documentation/web-api/tutorials/client-credentials-flow"];
                readonly quote: "https://accounts.spotify.com/api/token";
            };
            readonly development_mode: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.spotify.com/documentation/web-api/tutorials/february-2026-migration-guide"];
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.spotify.com/documentation/web-api/concepts/api-calls", "https://developer.spotify.com/documentation/web-api/reference/get-an-artist"];
            };
            readonly openapi: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.spotify.com/documentation/web-api/tutorials/building-with-ai", "https://developer.spotify.com/reference/web-api/open-api-schema.yaml"];
            };
            readonly agent_use: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.spotify.com/policy"];
                readonly quote: "otherwise ingest Spotify Content into a machine learning or AI model";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.spotify.com/documentation/web-api/reference", "https://developer.spotify.com/documentation/web-playback-sdk/reference"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.spotify.com/documentation/web-api/tutorials/building-with-ai"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.spotify_ai_content";
            readonly detail: "Spotify's developer policy restricts ingesting Spotify Content into AI models. The catalog supplies an app credential check and omits agent tools and OpenAPI import for this service.";
        }, {
            readonly surface: "events";
            readonly needs: "events.vendor_webhook";
            readonly detail: "Spotify documents local Web Playback SDK event listeners. A Spotify Web API webhook remains unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.vendor_endpoint";
            readonly detail: "Spotify's developer guide for AI tools documents the Web API and OpenAPI spec. A first-party MCP endpoint for external clients remains unverified.";
        }];
    };
};
export default _default;
