declare const _default: {
    readonly format: 1;
    readonly id: "fivetran";
    readonly name: "Fivetran";
    readonly reference: {
        readonly domain: "fivetran.com";
        readonly categories: readonly ["analytics"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Scoped API key and secret";
                readonly permissions: "Grant the scoped API key access to read users in the selected Fivetran account.";
                readonly two_secrets: {
                    readonly fields: readonly ["key", "secret"];
                    readonly reason: "Each request uses the key ID as the HTTP Basic username and the key secret as the password.";
                    readonly join: "basic_pair";
                };
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create a scoped API key in Fivetran and copy both values when they are shown.";
                }, {
                    readonly id: "secret";
                    readonly label: "API secret";
                    readonly secret: true;
                    readonly help: "Paste the secret shown with this API key.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://fivetran.com/docs/developer-resources/rest-api/api-reference/users/list-all-users";
                readonly base_url: "https://api.fivetran.com/v1";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{key}";
                            readonly password: "{secret}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /users?limit=1";
                    readonly expect: {
                        readonly code: "Success";
                    };
                    readonly response_fields: readonly ["data.items"];
                };
                readonly actions: readonly [{
                    readonly name: "list_users";
                    readonly request: "GET /users";
                    readonly summary: "List the users the scoped key can read in the Fivetran account.";
                    readonly input: {
                        readonly limit: {
                            readonly type: "integer";
                            readonly description: "Maximum number of users in one page.";
                        };
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://fivetran.com/docs/developer-resources/rest-api/getting-started/authentication", "https://fivetran.com/docs/developer-resources/rest-api/api-reference/users/list-all-users"];
                readonly quote: "Authorization: Basic <base64(api_key:api_secret)>";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://fivetran.com/docs/developer-resources/rest-api/api-reference/users/list-all-users"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.fivetran_owner_read_receipt";
            readonly detail: "An owner-issued credential and a positive live read receipt remain pending.";
        }];
    };
};
export default _default;
