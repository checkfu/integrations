declare const _default: {
    readonly format: 1;
    readonly id: "stytch";
    readonly name: "Stytch";
    readonly reference: {
        readonly domain: "stytch.com";
        readonly categories: readonly ["authentication"];
        readonly settings: readonly [{
            readonly id: "environment";
            readonly label: "Stytch project environment";
            readonly default: "test";
            readonly choices: readonly [{
                readonly value: "test";
                readonly label: "Test";
                readonly hosts: {
                    readonly api: "test.stytch.com";
                };
            }, {
                readonly value: "live";
                readonly label: "Live";
                readonly hosts: {
                    readonly api: "api.stytch.com";
                };
            }];
        }, {
            readonly id: "user_id";
            readonly label: "Consumer user ID";
            readonly placeholder: "user-test-00000000-0000-4000-8000-000000000000";
            readonly pattern: "^user-(test|live)-[A-Za-z0-9-]{8,80}$";
            readonly help: "Copy a Stytch Consumer user ID from the same project environment.";
        }];
        readonly credentials: {
            readonly project_secret: {
                readonly type: "secret";
                readonly label: "Stytch project ID and secret";
                readonly permissions: "The Consumer project credentials can access user data and other operations on the selected project. The check reads the ID of one known user.";
                readonly fields: readonly [{
                    readonly id: "project_id";
                    readonly label: "Project ID";
                    readonly secret: false;
                }, {
                    readonly id: "secret";
                    readonly label: "Project secret";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://stytch.com/docs/api-reference/consumer/api/users/get-user";
                readonly base_url: "https://{environment.api}/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "project_secret";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{project_id}";
                            readonly password: "{secret}";
                        };
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "project_secret";
                        readonly settings: {
                            readonly environment: "test";
                            readonly user_id: "user-test-00000000-0000-4000-8000-000000000000";
                        };
                        readonly credential_values: {
                            readonly project_id: "fixture-project";
                            readonly secret: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://test.stytch.com/v1/users/user-test-00000000-0000-4000-8000-000000000000";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Basic Zml4dHVyZS1wcm9qZWN0OmZpeHR1cmU=";
                        };
                        readonly setup_credentials: readonly [];
                        readonly response: {
                            readonly body: {
                                readonly user_id: "user-test-00000000-0000-4000-8000-000000000000";
                            };
                            readonly account: "user-test-00000000-0000-4000-8000-000000000000";
                        };
                        readonly denied_status: 400;
                    }];
                    readonly request: "GET /users/{user_id}";
                    readonly account: "{user_id}";
                };
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://stytch.com/docs/api-reference/consumer/api/users/get-user", "https://raw.githubusercontent.com/stytchauth/stytch-node/main/lib/shared/client.ts"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.stytch_owner_consumer_receipt";
            readonly detail: "Verify the two-part credential with a known user in an authorized Consumer project. B2B uses a separate API.";
        }];
    };
};
export default _default;
