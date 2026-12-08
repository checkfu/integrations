declare const _default: {
    readonly format: 1;
    readonly id: "constant-contact";
    readonly name: "Constant Contact";
    readonly reference: {
        readonly domain: "constantcontact.com";
        readonly categories: readonly ["marketing"];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "V3 OAuth access token";
                readonly permissions: "The account summary needs the account_read scope and the signed-in user's account:read privilege. The token may hold additional scopes from the grant.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "Complete Constant Contact's V3 OAuth authorization with the account_read scope, then paste the access token from the token response. Replace it when it expires.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://v3.developer.constantcontact.com/api_guide/account-services/account-get-details";
                readonly base_url: "https://api.cc.email/v3";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /account/summary";
                    readonly account: "{encoded_account_id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_account_summary";
                    readonly request: "GET /account/summary";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read the organization, account identifier and location settings, and account contact details including the contact name, email, phone and website. The request omits extra fields.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://v3.developer.constantcontact.com/api_guide/oauth2-authorization/auth-overview"];
                readonly quote: "Authorization: Bearer {your_JWT_access_token}";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://v3.developer.constantcontact.com/api_guide/account-services/account-get-details"];
                readonly quote: "account:read";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.constant_contact_owner_read_receipt";
            readonly detail: "An owner-issued access token, a successful account read, and host-managed OAuth consent and refresh remain pending.";
        }];
    };
};
export default _default;
