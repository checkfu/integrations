declare const _default: {
    readonly format: 1;
    readonly id: "google-books";
    readonly name: "Google Books";
    readonly reference: {
        readonly domain: "books.google.com";
        readonly categories: readonly ["documents"];
        readonly credentials: {
            readonly google_oauth: {
                readonly type: "oauth";
                readonly label: "Sign in with your Google OAuth client";
                readonly permissions: "Google publishes a single Books OAuth scope that can manage the user's books. The credential check reads one shelf's metadata. The named action requests public bibliographic fields for one volume.";
                readonly authorization_url: "https://accounts.google.com/o/oauth2/v2/auth";
                readonly token_url: "https://oauth2.googleapis.com/token";
                readonly client_auth: "client_secret_post";
                readonly authorization_params: {
                    readonly access_type: "offline";
                };
                readonly scopes: readonly ["https://www.googleapis.com/auth/books"];
                readonly client: {
                    readonly setup: readonly ["Enable the Books API and create a web OAuth client in Google Cloud.", "Register this callback in the OAuth client redirect URIs: {redirect_url}"];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://www.googleapis.com/books/v1";
                readonly url: "https://developers.google.com/books/docs/v1/using";
                readonly accepts: readonly [{
                    readonly credential: "google_oauth";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /mylibrary/bookshelves/0";
                    readonly expect: {
                        readonly kind: "books#bookshelf";
                        readonly id: 0;
                    };
                };
                readonly actions: readonly [{
                    readonly name: "get_volume";
                    readonly request: "GET /volumes/{volume_id}?fields=kind,id,volumeInfo(title,subtitle,authors,publisher,publishedDate,infoLink)";
                    readonly summary: "Read one Google Books volume's public bibliographic metadata without personalization fields.";
                    readonly input: {
                        readonly volume_id: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "Google Books volume identifier.";
                        };
                    };
                }];
            };
        };
        readonly sources: {
            readonly oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/identity/protocols/oauth2/web-server", "https://developers.google.com/books/docs/v1/using", "https://books.googleapis.com/$discovery/rest?version=v1"];
                readonly quote: "Manage your books";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/books/docs/v1/reference/volumes", "https://developers.google.com/books/docs/v1/performance", "https://developers.google.com/books/docs/v1/reference/volumes/get", "https://developers.google.com/books/docs/v1/reference/mylibrary/bookshelves/get", "https://developers.google.com/books/docs/v1/reference/bookshelves", "https://developers.google.com/books/docs/v1/getting_started"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.google_books_owner_oauth";
            readonly detail: "The check addresses the current user's predefined Favorites shelf (ID 0) and carries no account identity. Credential-free access to that route returned 401. Owner OAuth consent and a real authorized read remain unverified.";
        }, {
            readonly surface: "api";
            readonly needs: "api.google_books_public_key_and_discovery";
            readonly detail: "The public volumes API also documents application identification using a key query parameter. The catalog uses OAuth bearer placement and exposes no query key. The first-party REST Discovery document contains writes and is not a scope-limited OpenAPI tool set.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.google_books_first_party_endpoint";
            readonly detail: "Google publishes REST and Books Embedded Viewer documentation. A first-party Google Books MCP endpoint remains unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.google_books_delivery";
            readonly detail: "The Books API reference describes public volumes and private library resources. A first-party Google Books change notification or webhook subscription is unverified.";
        }];
    };
};
export default _default;
