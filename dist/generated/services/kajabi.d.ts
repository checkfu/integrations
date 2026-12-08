declare const _default: {
    readonly format: 1;
    readonly id: "kajabi";
    readonly name: "Kajabi";
    readonly reference: {
        readonly domain: "kajabi.com";
        readonly categories: readonly ["cms", "commerce"];
        readonly settings: readonly [{
            readonly id: "site_id";
            readonly label: "Kajabi site ID";
            readonly placeholder: "123";
            readonly help: "Use the site ID returned for a site your Kajabi API user can access.";
        }];
        readonly credentials: {
            readonly client: {
                readonly type: "secret";
                readonly label: "Kajabi access token";
                readonly permissions: "Give the API key only the permissions needed to view the intended site.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "Exchange a Kajabi User API Key and its secret for an access token using the documented client-credentials grant.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.kajabi.com/v1";
                readonly headers: {
                    readonly Accept: "application/vnd.api+json";
                };
                readonly accepts: readonly [{
                    readonly credential: "client";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /sites/{site_id}?fields%5Bsites%5D=title";
                    readonly expect: {
                        readonly "data.type": "sites";
                    };
                    readonly response_fields: readonly ["data.id", "data.attributes.title"];
                };
                readonly actions: readonly [{
                    readonly name: "get_site";
                    readonly request: "GET /sites/{site_id}";
                    readonly summary: "Read the selected site's title, subdomain, and timestamps.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://app.kajabi.com/developers"];
                readonly quote: "Success, shows details of a specified site";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://app.kajabi.com/developers", "https://help.kajabi.com/en/articles/17175718-use-kajabi-s-public-api"];
                readonly quote: "Use the `access_token` in your `Authorization` header as a";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.kajabi_owner_site_token";
            readonly detail: "Verify the selected site against an owner-authorized API credential. The guided credential accepts the exchanged access token and needs replacement on expiry.";
        }];
    };
};
export default _default;
