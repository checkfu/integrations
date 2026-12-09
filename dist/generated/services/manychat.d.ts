declare const _default: {
    readonly format: 1;
    readonly id: "manychat";
    readonly name: "Manychat";
    readonly reference: {
        readonly domain: "manychat.com";
        readonly categories: readonly ["marketing", "messaging"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Manychat account API key";
                readonly permissions: "Use an Account Public API key for the selected account with a connected Facebook page. The key is available on eligible paid plans.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Account API key";
                    readonly secret: true;
                    readonly help: "In the selected Manychat account, open Settings, then API, and generate the API key.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://api.manychat.com/swagger";
                readonly base_url: "https://api.manychat.com";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /fb/page/getInfo";
                    readonly expect: {
                        readonly status: "success";
                    };
                    readonly response_fields: readonly ["data.id", "data.name"];
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.manychat.com/fb/page/getInfo";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly action: "get_facebook_page";
                        readonly response: {
                            readonly body: {
                                readonly status: "success";
                                readonly data: {
                                    readonly id: 12345;
                                    readonly name: "Fixture";
                                };
                            };
                            readonly account: null;
                        };
                        readonly refused_responses: readonly [{
                            readonly status: "error";
                            readonly data: {
                                readonly id: 12345;
                                readonly name: "Fixture";
                            };
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_facebook_page";
                    readonly request: "GET /fb/page/getInfo";
                    readonly summary: "Read the Facebook page attached to the authenticated Manychat account.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://api.manychat.com/swagger", "https://api.manychat.com/swagger/compileJson?type=Page_API"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://help.manychat.com/en/articles/17742089-how-to-generate-a-token-for-the-manychat-api-and-where-to-get-parameters"];
                readonly quote: "paste your API Key as a Bearer value";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.manychat_facebook_owner_page";
            readonly detail: "Verify the Page API response with an owner-issued key and an attached Facebook page. The Page API documents a numeric ID without a published precision bound. The receipt checks its presence.";
        }];
    };
};
export default _default;
