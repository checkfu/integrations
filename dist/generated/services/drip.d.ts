declare const _default: {
    readonly format: 1;
    readonly id: "drip";
    readonly name: "Drip";
    readonly reference: {
        readonly domain: "drip.com";
        readonly categories: readonly ["marketing"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Drip API token";
                readonly permissions: "This key acts with the permissions of its Drip user. The catalog reads account metadata.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "Copy the API token from your Drip user settings.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developer.drip.com/";
                readonly base_url: "https://api.getdrip.com/v2";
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
                    readonly request: "GET /accounts";
                    readonly response_fields: readonly ["accounts"];
                };
                readonly actions: readonly [{
                    readonly name: "list_accounts";
                    readonly request: "GET /accounts";
                    readonly summary: "List the Drip accounts visible to the token.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.drip.com/"];
                readonly quote: "basic_auth(\"YOUR_API_KEY\", \"\")";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.drip.com/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.drip_owner_read_receipt";
            readonly detail: "An authorized account key and a positive live read receipt remain pending.";
        }];
    };
};
export default _default;
