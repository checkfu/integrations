declare const _default: {
    readonly format: 1;
    readonly id: "buttondown";
    readonly name: "Buttondown";
    readonly reference: {
        readonly domain: "buttondown.com";
        readonly categories: readonly ["email"];
        readonly settings: readonly [{
            readonly id: "newsletter_id";
            readonly label: "Newsletter ID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
            readonly help: "Enter the ID of a newsletter with a configured hosting domain.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Buttondown API credentials";
                readonly permissions: "Use a secondary key with read access to newsletter settings.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create a secondary key in API, Keys and grant read access only.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.buttondown.com/v1";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Token {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /newsletters/{newsletter_id}/hosting-domain";
                    readonly response_fields: readonly ["domain", "status"];
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly settings: {
                            readonly newsletter_id: "00000000-0000-4000-8000-000000000000";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.buttondown.com/v1/newsletters/00000000-0000-4000-8000-000000000000/hosting-domain";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Token fixture";
                        };
                        readonly action: "get_hosting_domain";
                        readonly response: {
                            readonly body: {
                                readonly domain: "newsletter.example.com";
                                readonly record_type: "CNAME";
                                readonly data: readonly ["custom-domains.buttondown.com"];
                                readonly status: "valid";
                            };
                            readonly account: null;
                        };
                        readonly rejected_settings: readonly [{
                            readonly setting: "newsletter_id";
                            readonly value: "../newsletters";
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_hosting_domain";
                    readonly request: "GET /newsletters/{newsletter_id}/hosting-domain";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read the selected newsletter's configured hosting domain and DNS status.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.buttondown.com/api-newsletters-hosting-domain", "https://docs.buttondown.com/api-authentication"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_credential_receipt";
            readonly detail: "Verify with a secondary settings-read key for a newsletter with a hosting domain configured.";
        }];
    };
};
export default _default;
