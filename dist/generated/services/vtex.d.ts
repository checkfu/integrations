declare const _default: {
    readonly format: 1;
    readonly id: "vtex";
    readonly name: "VTEX";
    readonly reference: {
        readonly domain: "vtex.com";
        readonly categories: readonly ["commerce"];
        readonly settings: readonly [{
            readonly id: "store";
            readonly label: "VTEX account name";
            readonly placeholder: "example";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
            readonly help: "Enter the account name from the production VTEX hostname.";
        }, {
            readonly id: "product_id";
            readonly label: "Catalog product ID";
            readonly placeholder: "42";
            readonly pattern: "^[1-9][0-9]{0,9}$";
            readonly help: "Enter an existing product ID readable by the application key.";
        }];
        readonly credentials: {
            readonly app_key_pair: {
                readonly type: "secret";
                readonly label: "VTEX application key and token";
                readonly permissions: "Use an application key and token authorized to read products on this account.";
                readonly fields: readonly [{
                    readonly id: "app_key";
                    readonly label: "Application key";
                    readonly secret: true;
                }, {
                    readonly id: "app_token";
                    readonly label: "Application token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.vtex.com/docs/api-reference/catalog-api#product";
                readonly base_url: "https://{store}.vtexcommercestable.com.br";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "app_key_pair";
                    readonly send: {
                        readonly header: "X-VTEX-API-AppToken";
                        readonly value: "{app_token}";
                        readonly headers: {
                            readonly "X-VTEX-API-AppKey": "{app_key}";
                        };
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "app_key_pair";
                        readonly settings: {
                            readonly store: "fixture";
                            readonly product_id: "42";
                        };
                        readonly credential_values: {
                            readonly app_key: "fixture-key";
                            readonly app_token: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://fixture.vtexcommercestable.com.br/api/catalog/pvt/product/42";
                        };
                        readonly auth_headers: {
                            readonly "X-VTEX-API-AppKey": "fixture-key";
                            readonly "X-VTEX-API-AppToken": "fixture-token";
                        };
                        readonly setup_credentials: readonly [];
                        readonly response: {
                            readonly body: {
                                readonly Id: 42;
                                readonly Name: "Fixture product";
                            };
                            readonly account: null;
                        };
                        readonly action: "get_product";
                        readonly denied_status: 403;
                    }];
                    readonly request: "GET /api/catalog/pvt/product/{product_id}";
                    readonly response_fields: readonly ["Id", "Name"];
                };
                readonly actions: readonly [{
                    readonly name: "get_product";
                    readonly request: "GET /api/catalog/pvt/product/{product_id}";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read one product in the selected account's private catalog.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.vtex.com/docs/api-reference/catalog-api#product", "https://developers.vtex.com/docs/guides/api-authentication-using-api-keys", "https://developers.vtex.com/docs/guides/managing-products"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.vtex_owner_product_receipt";
            readonly detail: "Verify the product read with a scoped application key pair from the account owner. Guided credential checking requires support for saving both secret fields.";
        }];
    };
};
export default _default;
