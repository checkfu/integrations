declare const _default: {
    readonly format: 1;
    readonly id: "wix";
    readonly name: "Wix";
    readonly reference: {
        readonly domain: "wix.com";
        readonly categories: readonly ["website-builder"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://www.wixapis.com";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /site-properties/v4/properties?fields.paths=locale";
                    readonly response_fields: readonly ["version", "properties.locale.languageCode"];
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly credential_values: {
                            readonly token: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://www.wixapis.com/site-properties/v4/properties?fields.paths=locale";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "fixture-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly version: "207";
                                readonly properties: {
                                    readonly locale: {
                                        readonly languageCode: "en";
                                        readonly country: "US";
                                    };
                                };
                            };
                            readonly account: null;
                        };
                        readonly action: "get_site_locale";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_site_locale";
                    readonly request: "GET /site-properties/v4/properties?fields.paths=locale";
                    readonly summary: "Read the Wix site's language and country settings.";
                }];
            };
        };
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Access token";
                readonly permissions: "Use an OAuth access token for the site-specific Wix app installation with the Manage Your App scope.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://dev.wix.com/docs/api-reference/business-management/site-properties/properties/get-site-properties", "https://dev.wix.com/docs/api-reference/business-management/site-properties/properties/introduction", "https://dev.wix.com/docs/build-apps/develop-your-app/auth/authenticate-using-oauth"];
                readonly quote: "Retrieves a current snapshot of a site's properties.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "The documented request and response pass shared conformance. A live receipt requires an owner-issued credential.";
        }];
    };
};
export default _default;
