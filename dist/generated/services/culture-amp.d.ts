declare const _default: {
    readonly format: 1;
    readonly id: "culture-amp";
    readonly name: "Culture Amp";
    readonly reference: {
        readonly domain: "cultureamp.com";
        readonly categories: readonly ["hr"];
        readonly settings: readonly [{
            readonly id: "employee_id";
            readonly label: "Culture Amp employee UUID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$";
            readonly help: "Choose the exact employee record whose basic profile this credential is intended to access.";
        }];
        readonly credentials: {
            readonly client: {
                readonly type: "client_credentials";
                readonly label: "Culture Amp production API client";
                readonly token_url: "https://api.cultureamp.com/v1/oauth2/token";
                readonly client_auth: "client_secret_post";
                readonly scopes: readonly ["target-entity:8ed17dce-9eca-4383-a9e1-54f82c362b6d:employees-read"];
                readonly permissions: "Reads basic employee data in the account that issued the client. An account owner creates the credential.";
                readonly client: {
                    readonly setup: readonly ["In the intended Culture Amp account, open Admin Settings, then API, and create an API credential with employees-read.", "Copy the client ID and secret. The scope uses Culture Amp's fixed production API entity ID."];
                };
            };
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Short-lived Culture Amp access token";
                readonly permissions: "An account owner provisions an API client. Request only employees-read for the intended account.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Bearer access token";
                    readonly secret: true;
                    readonly help: "Exchange your client credentials for an access token using the documented production API scope with employees-read.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.cultureamp.com/v1";
                readonly accepts: readonly [{
                    readonly credential: "client";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {access_token}";
                    };
                }, {
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /employees/{employee_id}";
                    readonly response_fields: readonly ["data.id"];
                };
                readonly actions: readonly [{
                    readonly name: "get_employee";
                    readonly request: "GET /employees/{employee_id}";
                    readonly summary: "Read the selected employee's profile. It can include their organization employee identifier, email, name, birth date, employment dates, and related resource links.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.api.cultureamp.com/reference/get-employee", "https://api.cultureamp.com/spec"];
                readonly quote: "Returns the details of an employee corresponding to the provided Culture Amp employee identifier";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.api.cultureamp.com/docs/customer-guide-getting-credentials", "https://docs.api.cultureamp.com/docs/customer-guide-authorization-scopes", "https://docs.api.cultureamp.com/docs/partner-guide-authentication"];
                readonly quote: "client id and client secret";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://support.cultureamp.com/en/articles/16754009-activate-culture-amp-mcp-for-your-account"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.culture_amp_owner_employee";
            readonly detail: "Verify one allowed employee record after exchanging an authorized account client.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.culture_amp_owner_exchange";
            readonly detail: "Verify the production client-credentials exchange with an account-issued client limited to employees-read. The sandbox uses a different scope entity.";
        }, {
            readonly surface: "mcp";
            readonly needs: "oauth.culture_amp_general_client";
            readonly detail: "Public documentation lists supported clients through an account-admin setup. A general-client endpoint and consent are unverified.";
        }];
    };
};
export default _default;
