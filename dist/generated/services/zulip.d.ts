declare const _default: {
    readonly format: 1;
    readonly id: "zulip";
    readonly name: "Zulip";
    readonly reference: {
        readonly domain: "zulip.com";
        readonly categories: readonly ["chat", "communications"];
        readonly settings: readonly [{
            readonly id: "realm";
            readonly label: "Zulip Cloud organization";
            readonly placeholder: "fixture";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
            readonly help: "Use the organization label before zulipchat.com.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Zulip API credentials";
                readonly permissions: "The API key has the permissions of its user or bot. Use the role needed for the integration.";
                readonly fields: readonly [{
                    readonly id: "email";
                    readonly label: "Zulip API email";
                    readonly secret: false;
                }, {
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Copy the key associated with the Zulip API email from the intended organization.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{realm}.zulipchat.com/api/v1";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{email}";
                            readonly password: "{token}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /users/me";
                    readonly response_fields: readonly ["user_id"];
                    readonly expect: {
                        readonly result: "success";
                    };
                    readonly account: "{user_id}";
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly email: "bot@example.com";
                            readonly token: "fixture";
                        };
                        readonly settings: {
                            readonly realm: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://fixture.zulipchat.com/api/v1/users/me";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Basic Ym90QGV4YW1wbGUuY29tOmZpeHR1cmU=";
                        };
                        readonly action: "get_current_user";
                        readonly response: {
                            readonly body: {
                                readonly result: "success";
                                readonly user_id: 5;
                                readonly is_bot: true;
                            };
                            readonly account: "5";
                        };
                        readonly setup_credentials: readonly [];
                        readonly rejected_settings: readonly [{
                            readonly setting: "realm";
                            readonly value: "outside.example";
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_current_user";
                    readonly request: "GET /users/me";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read the profile of the credential's Zulip user or bot.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.zulip.com/api/get-own-user", "https://docs.zulip.com/api/http-headers"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_credential_receipt";
            readonly detail: "Verify the hosted organization and user or bot key. Self-hosted origins require separate setup.";
        }];
    };
};
export default _default;
