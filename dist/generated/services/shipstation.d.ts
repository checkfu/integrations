declare const _default: {
    readonly format: 1;
    readonly id: "shipstation";
    readonly name: "ShipStation";
    readonly reference: {
        readonly domain: "shipstation.com";
        readonly categories: readonly ["commerce"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "ShipStation V2 API key";
                readonly permissions: "Acts on the ShipStation account that issued the key. The key can also authorize shipment and label operations.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "V2 API key";
                    readonly secret: true;
                    readonly help: "Generate a V2 key in ShipStation API Settings, or use the API customer key issued for the ShipStation API product.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.shipstation.com/apis/openapi/carriers/list_carriers.md";
                readonly base_url: "https://api.shipstation.com/v2";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "API-Key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /carriers?page_size=1&include_extended_details=false";
                    readonly response_fields: readonly ["carriers"];
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.shipstation.com/v2/carriers?page_size=1&include_extended_details=false";
                        };
                        readonly auth_headers: {
                            readonly "API-Key": "fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly carriers: readonly [];
                            };
                            readonly account: null;
                        };
                        readonly action: "list_first_carrier";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "list_first_carrier";
                    readonly request: "GET /carriers?page_size=1&include_extended_details=false";
                    readonly summary: "Read the first connected carrier without the extended package or option lists.";
                    readonly response_media_type: "application/json";
                }];
            };
        };
        readonly sources: {
            readonly key: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.shipstation.com/authentication", "https://docs.shipstation.com/api-overview"];
                readonly quote: "include an `API-Key` header in each API call";
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.shipstation.com/apis/openapi/carriers/list_carriers.md", "https://docs.shipstation.com/apis/openapi"];
                readonly quote: "List all carriers that have been added to this account.";
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.shipstation.com/apis/docs/guides/webhooks-overview", "https://docs.shipstation.com/apis/docs/guides/webhooks-validation"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.shipstation_v2_owner_receipt";
            readonly detail: "Verify the one-carrier response with a permitted account key. The credential check returns status without retaining carrier details. The named read is restricted to the documented V2 host.";
        }, {
            readonly surface: "events";
            readonly needs: "events.shipstation_v2_signed_registration";
            readonly detail: "Verify a ShipStation V2 signed delivery against the environment public key, its replay identity, and the create and remove receipts. V1 and V2 contracts differ.";
        }];
    };
};
export default _default;
