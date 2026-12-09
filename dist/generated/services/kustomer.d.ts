declare const _default: {
    readonly format: 1;
    readonly id: "kustomer";
    readonly name: "Kustomer";
    readonly reference: {
        readonly domain: "kustomer.com";
        readonly categories: readonly ["customer-support"];
        readonly settings: readonly [{
            readonly id: "org";
            readonly label: "Kustomer organization subdomain";
            readonly placeholder: "fixture-org";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
            readonly help: "Enter the first label of the Kustomer organization address. The organization API host routes to its own region.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Kustomer API key";
                readonly permissions: "The key acts as a dedicated machine user. The current-user read works with any valid key and needs no extra role. Choose only the roles needed for additional use.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Have an administrator create a dedicated key under Settings, Security, API Keys in the intended organization.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{org}.api.kustomerapp.com/v1";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /users/current";
                    readonly expect: {
                        readonly "data.type": "user";
                    };
                    readonly response_fields: readonly ["data.id"];
                    readonly account: "{data.id}";
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly settings: {
                            readonly org: "fixture-org";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://fixture-org.api.kustomerapp.com/v1/users/current";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly action: "get_current_user";
                        readonly response: {
                            readonly body: {
                                readonly data: {
                                    readonly type: "user";
                                    readonly id: "fixture";
                                };
                            };
                            readonly account: "fixture";
                        };
                        readonly rejected_settings: readonly [{
                            readonly setting: "org";
                            readonly value: "different.example";
                        }];
                        readonly refused_responses: readonly [{
                            readonly data: {
                                readonly type: "token";
                                readonly id: "fixture";
                            };
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_current_user";
                    readonly request: "GET /users/current";
                    readonly summary: "Read the user attached to the credential, including profile and contact fields, roles, account status, and password-policy flags.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.kustomer.com/api/access-management/get-current-user", "https://developer.kustomer.com/docs/get-started/regions-and-base-urls"];
                readonly quote: "No specific role is required";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.kustomer.com/docs/get-started/authentication", "https://developer.kustomer.com/docs/get-started/api-keys-and-roles"];
                readonly quote: "Every API request carries a bearer token";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.kustomer_owner_machine_user";
            readonly detail: "Verify the machine-user ID with a dedicated key in its own organization. Exercise host and organization refusal without sending a real token to another organization.";
        }];
    };
};
export default _default;
