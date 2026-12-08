declare const _default: {
    readonly format: 1;
    readonly id: "easypost";
    readonly name: "EasyPost";
    readonly reference: {
        readonly domain: "easypost.com";
        readonly categories: readonly ["commerce"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "EasyPost API key";
                readonly permissions: "Test and production keys grant account access in their own mode. The catalog reads shipments.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Copy a Test or Production API key from the EasyPost dashboard for the desired mode.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.easypost.com/docs/shipments";
                readonly base_url: "https://api.easypost.com/v2";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{key}";
                            readonly password: "";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /shipments?page_size=1";
                    readonly response_fields: readonly ["shipments"];
                };
                readonly actions: readonly [{
                    readonly name: "list_recent_shipments";
                    readonly request: "GET /shipments";
                    readonly summary: "List shipments from the default recent shipment window.";
                    readonly input: {
                        readonly page_size: {
                            readonly type: "integer";
                            readonly description: "Number of shipments to return, up to 100.";
                        };
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.easypost.com/docs/authentication", "https://docs.easypost.com/docs/shipments"];
                readonly quote: "no password is required";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.easypost.com/docs/shipments"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.easypost_owner_read_receipt";
            readonly detail: "An authorized account key and a positive live read receipt remain pending.";
        }];
    };
};
export default _default;
