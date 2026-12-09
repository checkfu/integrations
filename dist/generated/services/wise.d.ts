declare const _default: {
    readonly format: 1;
    readonly id: "wise";
    readonly name: "Wise";
    readonly reference: {
        readonly domain: "wise.com";
        readonly categories: readonly ["payments"];
        readonly settings: readonly [{
            readonly id: "profile_id";
            readonly label: "Wise profile ID";
            readonly placeholder: "1234";
            readonly pattern: "^[1-9][0-9]{0,18}$";
            readonly help: "Enter the numeric ID of an authorized Wise profile.";
        }];
        readonly credentials: {
            readonly personal_token: {
                readonly type: "secret";
                readonly label: "Wise personal API token";
                readonly permissions: "Use a personal API token authorized for the selected profile.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Wise personal API token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.wise.com/api-reference/2026q3/profile/profileget";
                readonly base_url: "https://api.wise.com/2026Q3";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "personal_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "personal_token";
                        readonly settings: {
                            readonly profile_id: "1234";
                        };
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.wise.com/2026Q3/profiles/1234";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly id: 1234;
                                readonly type: "BUSINESS";
                            };
                            readonly account: "1234";
                        };
                        readonly action: "get_profile";
                    }];
                    readonly request: "GET /profiles/{profile_id}";
                    readonly account: "{id}";
                    readonly response_fields: readonly ["type"];
                };
                readonly actions: readonly [{
                    readonly name: "get_profile";
                    readonly request: "GET /profiles/{profile_id}";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read the configured Wise profile using its authorized token.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.wise.com/api-reference/2026q3/profile/profileget", "https://docs.wise.com/guides/product/accounts/bank-account-details"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.wise_owner_profile_receipt";
            readonly detail: "Verify receipt parsing with the owner-authorized production profile and a denied token. The credential check retains only the profile ID.";
        }];
    };
};
export default _default;
