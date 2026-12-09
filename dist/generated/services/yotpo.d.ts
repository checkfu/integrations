declare const _default: {
    readonly format: 1;
    readonly id: "yotpo";
    readonly name: "Yotpo";
    readonly reference: {
        readonly domain: "yotpo.com";
        readonly categories: readonly ["commerce"];
        readonly settings: readonly [{
            readonly id: "store_id";
            readonly label: "Yotpo store ID";
            readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
            readonly placeholder: "fixture-store";
            readonly help: "Copy the store ID, also called the app key, from Yotpo admin.";
        }];
        readonly credentials: {
            readonly store_token: {
                readonly type: "secret";
                readonly label: "Yotpo store access token";
                readonly permissions: "The merchant token grants access to Core and Reviews APIs for its store. This check reads one product page.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Store access token";
                    readonly secret: true;
                    readonly help: "Exchange this store's API secret for an access token using the Yotpo Core API. Enter the access token.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.yotpo.com/core/v3";
                readonly accepts: readonly [{
                    readonly credential: "store_token";
                    readonly send: {
                        readonly header: "X-Yotpo-Token";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /stores/{store_id}/products?limit=1";
                    readonly response_fields: readonly ["products"];
                    readonly examples: readonly [{
                        readonly credential: "store_token";
                        readonly settings: {
                            readonly store_id: "fixture-store";
                        };
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.yotpo.com/core/v3/stores/fixture-store/products?limit=1";
                        };
                        readonly auth_headers: {
                            readonly "X-Yotpo-Token": "fixture";
                        };
                        readonly action: "list_first_product";
                        readonly response: {
                            readonly body: {
                                readonly products: readonly [{
                                    readonly yotpo_id: 1153559455;
                                    readonly external_id: "23234";
                                    readonly name: "Fixture";
                                }];
                                readonly pagination: {
                                    readonly next_page_info: "fixture-page";
                                };
                            };
                            readonly account: null;
                        };
                        readonly refused_responses: readonly [{
                            readonly reviews: readonly [];
                        }];
                        readonly rejected_settings: readonly [{
                            readonly setting: "store_id";
                            readonly value: "../stores";
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "list_first_product";
                    readonly request: "GET /stores/{store_id}/products?limit=1";
                    readonly summary: "Read at most one product and its pagination metadata from the selected merchant store.";
                    readonly response_media_type: "application/json";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.yotpo.com/reference/retrieve-products", "https://docs.yotpo.com/"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.yotpo.com/reference/authentication"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_store_token_receipt";
            readonly detail: "Verify one product page with a merchant-owned token, including the response from an empty store. App partner authorization and managed token exchange require separate verification.";
        }];
    };
};
export default _default;
