declare const _default: {
    readonly format: 1;
    readonly id: "mollie";
    readonly name: "Mollie";
    readonly reference: {
        readonly domain: "mollie.com";
        readonly categories: readonly ["payments"];
        readonly settings: readonly [{
            readonly id: "profile_id";
            readonly label: "Mollie website profile ID";
            readonly placeholder: "pfl_fixture";
            readonly pattern: "^pfl_[A-Za-z0-9]{1,28}$";
            readonly help: "Enter a live profile ID beginning with pfl_ followed by letters and digits. The profile must belong to the connected merchant account.";
        }];
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth";
                readonly label: "Sign in with Mollie using your own Mollie app";
                readonly permissions: "Read website profiles in the consenting merchant account with profiles.read.";
                readonly authorization_url: "https://my.mollie.com/oauth2/authorize";
                readonly token_url: "https://api.mollie.com/oauth2/tokens";
                readonly client_auth: "client_secret_basic";
                readonly scopes: readonly ["profiles.read"];
                readonly client: {
                    readonly setup: readonly ["In the Mollie Web App, go to Developers, Your apps, and create an application.", "Set the redirect URI to {redirect_url}.", "Copy the client ID and secret from the app details."];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.mollie.com/v2";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
                readonly check: {
                    readonly request: "GET /profiles/{profile_id}";
                    readonly expect: {
                        readonly resource: "profile";
                    };
                    readonly response_fields: readonly ["id", "name"];
                };
                readonly actions: readonly [{
                    readonly name: "get_profile";
                    readonly request: "GET /profiles/{profile_id}";
                    readonly summary: "Read the selected website profile, including its ID, name, and business contact details.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.mollie.com/reference/get-profile", "https://docs.mollie.com/reference/common-data-types"];
                readonly quote: "OAuth access with profiles.read";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.mollie.com/docs/authentication-via-oauth", "https://docs.mollie.com/reference/authorize-endpoint", "https://docs.mollie.com/reference/oauth-generate-tokens", "https://docs.mollie.com/reference/authentication"];
                readonly quote: "Basic authentication";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.mollie_owner_profile_grant";
            readonly detail: "Verify app registration, merchant consent, token renewal and the selected profile on a dedicated merchant account.";
        }];
    };
};
export default _default;
