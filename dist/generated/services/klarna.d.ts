declare const _default: {
    readonly format: 1;
    readonly id: "klarna";
    readonly name: "Klarna";
    readonly reference: {
        readonly domain: "klarna.com";
        readonly categories: readonly ["payments"];
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Klarna region and environment";
            readonly default: "europe";
            readonly choices: readonly [{
                readonly value: "europe";
                readonly label: "Europe";
                readonly hosts: {
                    readonly api: "api.klarna.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "north_america";
                readonly label: "North America";
                readonly hosts: {
                    readonly api: "api-na.klarna.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "oceania";
                readonly label: "Oceania";
                readonly hosts: {
                    readonly api: "api-oc.klarna.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "europe_playground";
                readonly label: "Europe playground";
                readonly hosts: {
                    readonly api: "api.playground.klarna.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "north_america_playground";
                readonly label: "North America playground";
                readonly hosts: {
                    readonly api: "api-na.playground.klarna.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "oceania_playground";
                readonly label: "Oceania playground";
                readonly hosts: {
                    readonly api: "api-oc.playground.klarna.com";
                };
                readonly surfaces: readonly ["api"];
            }];
        }, {
            readonly id: "order_id";
            readonly label: "Klarna order ID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Use the Klarna order UUID returned for an order in the selected merchant environment.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Klarna merchant API key";
                readonly permissions: "The credential is tied to the merchant ID. Use the key issued for the selected region and environment.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Use the API key retrieved from the Klarna Partner Portal.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{region.api}/ordermanagement/v1";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Basic {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /orders/{order_id}";
                    readonly response_fields: readonly ["order_id", "status"];
                };
                readonly actions: readonly [{
                    readonly name: "get_order";
                    readonly request: "GET /orders/{order_id}";
                    readonly summary: "Read the selected order's status and amounts. The order can include the customer's address.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.klarna.com/acquirer/klarna/get-started/integration-resilience/api-urls/", "https://docs.klarna.com/acquirer/klarna/after-payments/order-management/manage-orders-with-the-api/view-and-change-orders/"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.klarna.com/acquirer/klarna/get-started/integration-resilience/authentication/"];
                readonly quote: "Authorization: Basic <API key>";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.klarna_owner_order";
            readonly detail: "Verify an owner-issued merchant key against one existing order in the matching environment.";
        }];
    };
};
export default _default;
