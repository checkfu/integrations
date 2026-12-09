declare const _default: {
    readonly format: 1;
    readonly id: "viber";
    readonly name: "Viber";
    readonly reference: {
        readonly domain: "viber.com";
        readonly categories: readonly ["messaging"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://chatapi.viber.com/pa";
                readonly accepts: readonly [{
                    readonly credential: "bot_token";
                    readonly send: {
                        readonly header: "X-Viber-Auth-Token";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "POST /get_account_info";
                    readonly body: {};
                    readonly account: "{id}";
                    readonly response_fields: readonly ["id"];
                    readonly expect: {
                        readonly status: 0;
                    };
                    readonly examples: readonly [{
                        readonly credential: "bot_token";
                        readonly credential_values: {
                            readonly token: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://chatapi.viber.com/pa/get_account_info";
                            readonly headers: {
                                readonly "Content-Type": "application/json";
                            };
                            readonly body: {};
                        };
                        readonly auth_headers: {
                            readonly "X-Viber-Auth-Token": "fixture-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly status: 0;
                                readonly status_message: "ok";
                                readonly id: "pa:example-bot";
                            };
                            readonly account: "pa:example-bot";
                        };
                        readonly refused_responses: readonly [{
                            readonly status: 2;
                            readonly status_message: "invalidAuthToken";
                        }];
                    }];
                };
            };
        };
        readonly credentials: {
            readonly bot_token: {
                readonly type: "secret";
                readonly label: "Bot token";
                readonly permissions: "Use the authentication token assigned to your Viber bot.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Bot token";
                    readonly secret: true;
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.viber.com/docs/api/rest-bot-api/"];
                readonly quote: "get_account_info";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "The documented request and response have shared conformance coverage. An owner-issued credential and a live read receipt are pending.";
        }];
    };
};
export default _default;
