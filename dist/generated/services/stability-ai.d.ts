declare const _default: {
    readonly format: 1;
    readonly id: "stability-ai";
    readonly name: "Stability AI";
    readonly reference: {
        readonly domain: "stability.ai";
        readonly categories: readonly ["design"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Stability AI API key";
                readonly permissions: "Use a key from the intended Stability account. Other endpoints on the API host can generate media and consume credits.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create or select a key in the Stability platform API keys page.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://prod-nlb.stability.ai/docs";
                readonly base_url: "https://api.stability.ai/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.stability.ai/v1/user/account";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly id: "fixture-user";
                                readonly organizations: readonly [];
                            };
                            readonly account: "fixture-user";
                        };
                        readonly action: "get_current_account";
                    }];
                    readonly request: "GET /user/account";
                    readonly account: "{id}";
                    readonly response_fields: readonly ["organizations"];
                };
                readonly actions: readonly [{
                    readonly name: "get_current_account";
                    readonly request: "GET /user/account";
                    readonly summary: "Read the Stability account associated with the key without generating media.";
                    readonly response_media_type: "application/json";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://prod-nlb.stability.ai/docs", "https://platform.stability.ai/docs/api-reference/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.stability_ai_owner_identity";
            readonly detail: "Confirm that the documented v1 identity route returns the account for a current platform key. Media creation uses separately versioned endpoints.";
        }];
    };
};
export default _default;
