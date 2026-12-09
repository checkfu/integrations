declare const _default: {
    readonly format: 1;
    readonly id: "tiktok";
    readonly name: "TikTok";
    readonly reference: {
        readonly domain: "tiktok.com";
        readonly categories: readonly ["social", "video"];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "TikTok user access token";
                readonly permissions: "Use a user-authorized token with user.info.basic to read the current application's user ID.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "OAuth access token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.tiktok.com/docs/en/tiktok-api-v2-get-user-info";
                readonly base_url: "https://open.tiktokapis.com";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://open.tiktokapis.com/v2/user/info/?fields=open_id";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly data: {
                                    readonly user: {
                                        readonly open_id: "fixture-user";
                                    };
                                };
                                readonly error: {
                                    readonly code: "ok";
                                };
                            };
                            readonly account: "fixture-user";
                        };
                        readonly action: "get_authorized_user";
                    }];
                    readonly request: "GET /v2/user/info/?fields=open_id";
                    readonly expect: {
                        readonly "error.code": "ok";
                    };
                    readonly account: "{data.user.open_id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_authorized_user";
                    readonly request: "GET /v2/user/info/?fields=open_id";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read the consenting user's app-scoped ID.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.tiktok.com/docs/en/tiktok-api-v2-get-user-info", "https://developers.tiktok.com/docs/en/tiktok-api-scopes"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.tiktok_owner_user_info";
            readonly detail: "Confirm the app-scoped user ID using a consenting user and an approved application.";
        }];
    };
};
export default _default;
