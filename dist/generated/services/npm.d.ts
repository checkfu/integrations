declare const _default: {
    readonly format: 1;
    readonly id: "npm";
    readonly name: "npm";
    readonly reference: {
        readonly domain: "npmjs.com";
        readonly categories: readonly ["infrastructure"];
        readonly credentials: {
            readonly token: {
                readonly type: "secret";
                readonly label: "npm granular access token";
                readonly permissions: "Use a read-only granular token with the least access appropriate to its use.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Granular access token";
                    readonly secret: true;
                    readonly help: "Create a granular access token in the npm account's access token settings.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://registry.npmjs.org";
                readonly accepts: readonly [{
                    readonly credential: "token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /-/whoami";
                    readonly account: "{username}";
                    readonly response_fields: readonly ["username"];
                    readonly examples: readonly [{
                        readonly credential: "token";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://registry.npmjs.org/-/whoami";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly action: "get_token_owner";
                        readonly response: {
                            readonly body: {
                                readonly username: "fixture-user";
                            };
                            readonly account: "fixture-user";
                        };
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_token_owner";
                    readonly request: "GET /-/whoami";
                    readonly summary: "Read the npm username associated with the supplied token.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.npmjs.com/cli/v11/commands/npm-whoami/", "https://raw.githubusercontent.com/npm/cli/latest/lib/utils/get-identity.js"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.npmjs.com/about-access-tokens/", "https://raw.githubusercontent.com/npm/npm-registry-fetch/main/lib/index.js"];
                readonly quote: "Bearer ${auth.token}";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.npm_owner_granular_token";
            readonly detail: "Verify a read-only granular token returns its owner on the public npm registry.";
        }];
    };
};
export default _default;
