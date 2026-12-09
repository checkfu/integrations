declare const _default: {
    readonly format: 1;
    readonly id: "gitea";
    readonly name: "Gitea";
    readonly reference: {
        readonly domain: "gitea.com";
        readonly categories: readonly ["code-hosting"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Gitea API credentials";
                readonly permissions: "Use a token with read:user on the hosted instance.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create a scoped token in User Settings, Applications.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://gitea.com/api/v1";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "token {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /user";
                    readonly response_fields: readonly ["id", "login"];
                    readonly account: "{login}";
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://gitea.com/api/v1/user";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "token fixture";
                        };
                        readonly action: "get_authenticated_user";
                        readonly response: {
                            readonly body: {
                                readonly id: 24;
                                readonly login: "fixture";
                                readonly type: "User";
                            };
                            readonly account: "fixture";
                        };
                        readonly refused_responses: readonly [{
                            readonly message: "token is required";
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_authenticated_user";
                    readonly request: "GET /user";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read the token owner's user profile.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.gitea.com/api/operations/user-get-current/", "https://docs.gitea.com/development/api-usage/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_credential_receipt";
            readonly detail: "Use an owner token from gitea.com to check the route. Self-hosted instances require their own host and access review.";
        }];
    };
};
export default _default;
