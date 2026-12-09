declare const _default: {
    readonly format: 1;
    readonly id: "printful";
    readonly name: "Printful";
    readonly reference: {
        readonly domain: "printful.com";
        readonly categories: readonly ["commerce"];
        readonly settings: readonly [{
            readonly id: "store_id";
            readonly label: "Printful store ID";
            readonly help: "Enter the numeric ID of the Printful store authorized by the token.";
            readonly placeholder: "123";
            readonly pattern: "^[1-9][0-9]{0,19}$";
        }];
        readonly credentials: {
            readonly private_token: {
                readonly type: "secret";
                readonly label: "Printful private token";
                readonly permissions: "Use a store-level private token for the selected store.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Private token";
                    readonly secret: true;
                    readonly help: "Issue a Private Token in the Printful Developer Portal for your own store.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.printful.com/docs/";
                readonly base_url: "https://api.printful.com";
                readonly accepts: readonly [{
                    readonly credential: "private_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /stores/{store_id}";
                    readonly expect: {
                        readonly code: 200;
                    };
                    readonly response_fields: readonly ["result.id", "result.type", "result.name"];
                    readonly examples: readonly [{
                        readonly credential: "private_token";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.printful.com/stores/123";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly code: 200;
                                readonly result: {
                                    readonly id: 123;
                                    readonly type: "native";
                                    readonly name: "Fixture";
                                };
                            };
                            readonly account: null;
                        };
                        readonly settings: {
                            readonly store_id: "123";
                        };
                        readonly action: "get_store";
                        readonly rejected_settings: readonly [{
                            readonly setting: "store_id";
                            readonly value: "../stores";
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_store";
                    readonly request: "GET /stores/{store_id}";
                    readonly summary: "Read the selected store's ID, type and name.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.printful.com/docs/"];
                readonly quote: "Get basic information about a store based on provided ID";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.printful.com/docs/", "https://developers.printful.com/docs/edm/"];
                readonly quote: "Authorization: Bearer {token}";
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.printful.com/docs/v2-beta/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.printful_owner_store";
            readonly detail: "Verify the selected-store response with a real private token. The v1 specification declares stores_list for this operation. The Embedded Designer guide documents stores_list/read for the store list endpoint. Read-only scope acceptance for the selected-store endpoint remains unverified. The response has a numeric record ID and the check omits it from the account identity.";
        }, {
            readonly surface: "events";
            readonly needs: "events.printful_v2_signed_delivery";
            readonly detail: "Verify Printful v2 beta delivery against a signed payload, then exercise event identity and the authorized subscription lifecycle.";
        }];
    };
};
export default _default;
