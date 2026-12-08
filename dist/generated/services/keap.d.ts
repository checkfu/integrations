declare const _default: {
    readonly format: 1;
    readonly id: "keap";
    readonly name: "Keap";
    readonly reference: {
        readonly domain: "keap.com";
        readonly categories: readonly ["crm"];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Keap bearer token";
                readonly permissions: "Use credentials issued to the intended Keap application and account.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Bearer token";
                    readonly secret: true;
                    readonly help: "Use a Keap Personal Access Token or a current OAuth access token for the intended account.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.keap.com/crm/rest/v2";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /businessProfile";
                    readonly response_fields: readonly ["name"];
                };
                readonly actions: readonly [{
                    readonly name: "get_business_profile";
                    readonly request: "GET /businessProfile";
                    readonly summary: "Read the authenticated Keap account's business profile.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://raw.githubusercontent.com/infusionsoft/keap-sdk-php/main/docs/Api/BusinessProfileApi.md", "https://raw.githubusercontent.com/infusionsoft/keap-sdk-php/main/docs/Model/GetBusinessProfileResponse.md"];
                readonly quote: "Retrieves Business Profile information.";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.keap.com/docs/getting-started", "https://developer.keap.com/docs/resources/personal-access-tokens", "https://raw.githubusercontent.com/infusionsoft/keap-sdk-php/main/docs/Api/BusinessProfileApi.md"];
                readonly quote: "Authorization: Bearer";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.keap_owner_business_profile";
            readonly detail: "Verify a positive profile read with an owner-issued token. The positive check requires a configured business name.";
        }];
    };
};
export default _default;
