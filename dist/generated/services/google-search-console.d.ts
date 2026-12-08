declare const _default: {
    readonly format: 1;
    readonly id: "google-search-console";
    readonly name: "Google Search Console";
    readonly reference: {
        readonly domain: "google.com";
        readonly categories: readonly ["analytics"];
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Google Search Console OAuth access token";
                readonly permissions: "The webmasters.readonly scope reads Search Console data the signed-in user can access.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "OAuth access token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://www.googleapis.com";
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /webmasters/v3/sites";
                };
                readonly actions: readonly [{
                    readonly name: "list_accessible_sites";
                    readonly request: "GET /webmasters/v3/sites";
                    readonly summary: "Enumerate the caller's Search Console sites and permission levels.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/webmaster-tools/v1/sites/list", "https://developers.google.com/webmaster-tools/v1/sites"];
                readonly quote: "https://www.googleapis.com/auth/webmasters.readonly";
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/identity/protocols/oauth2/web-server#callinganapi"];
                readonly quote: "Authorization: Bearer access_token";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.search_console_owner_read";
            readonly detail: "Verify the live list with an authorized user and a known property.";
        }];
    };
};
export default _default;
