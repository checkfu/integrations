declare const _default: {
    readonly format: 1;
    readonly id: "zendesk-sell";
    readonly name: "Zendesk Sell";
    readonly reference: {
        readonly domain: "zendesk.com";
        readonly categories: readonly ["crm"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.getbase.com/v2";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /users/self";
                    readonly account: "{data.id}";
                    readonly response_fields: readonly ["data.id"];
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly credential_values: {
                            readonly token: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.getbase.com/v2/users/self";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly data: {
                                    readonly id: 42;
                                };
                                readonly meta: {
                                    readonly type: "user";
                                };
                            };
                            readonly account: "42";
                        };
                        readonly action: "read_current_user";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "read_current_user";
                    readonly request: "GET /users/self";
                    readonly summary: "Read the Zendesk Sell user associated with the access token.";
                }];
            };
        };
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Access token";
                readonly permissions: "Use an agent's Zendesk Sell access token. Zendesk schedules Sell retirement for August 31, 2027.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.zendesk.com/api-reference/sales-crm/resources/users/#retrieve-an-authenticating-user", "https://support.zendesk.com/hc/en-us/articles/9591462550042-Announcing-the-retiring-of-Zendesk-Sell"];
                readonly quote: "Returns a single authenticating user";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "The shared fixture verifies the documented request and response. A live receipt requires an owner-issued credential.";
        }];
    };
};
export default _default;
