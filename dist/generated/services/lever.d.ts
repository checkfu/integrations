declare const _default: {
    readonly format: 1;
    readonly id: "lever";
    readonly name: "Lever";
    readonly reference: {
        readonly domain: "lever.co";
        readonly categories: readonly ["hr"];
        readonly settings: readonly [{
            readonly id: "user_id";
            readonly label: "Lever user ID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Enter the ID of a recruiting team user the credential may read.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Lever API key";
                readonly permissions: "Use this key for internal workflows on an account with the Data API feature. Select only the single-user read when creating it. The enabled endpoint can read user records within its permissions.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Have a Super Admin issue a dedicated key from Integrations and API in Lever Settings.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.lever.co/v1";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{token}";
                            readonly password: "";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /users/{user_id}";
                    readonly response_fields: readonly ["data.id"];
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly settings: {
                            readonly user_id: "00000000-0000-4000-8000-000000000000";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.lever.co/v1/users/00000000-0000-4000-8000-000000000000";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Basic Zml4dHVyZTo=";
                        };
                        readonly action: "get_user";
                        readonly response: {
                            readonly body: {
                                readonly data: {
                                    readonly id: "00000000-0000-4000-8000-000000000000";
                                };
                            };
                            readonly account: null;
                        };
                        readonly rejected_settings: readonly [{
                            readonly setting: "user_id";
                            readonly value: "../users";
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_user";
                    readonly request: "GET /users/{user_id}";
                    readonly summary: "Read the selected recruiting user's profile, email, access role, account dates, and any linked IDs.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://hire.lever.co/developer/documentation"];
                readonly quote: "This method returns the full user record for a single user.";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://hire.lever.co/developer/documentation", "https://hire.lever.co/developer/support", "https://hire.lever.co/developer/partner"];
                readonly quote: "providing an API key as the username and leaving the password blank";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.lever_owner_user_key";
            readonly detail: "Verify the selected user with a Super Admin-issued key for the documented production API host. Partner apps use OAuth and have a separate sandbox hostname. Qualify that flow and any alternate production host separately.";
        }];
    };
};
export default _default;
