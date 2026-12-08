declare const _default: {
    readonly format: 1;
    readonly id: "dialpad";
    readonly name: "Dialpad";
    readonly reference: {
        readonly domain: "dialpad.com";
        readonly categories: readonly ["communications"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Dialpad company API key";
                readonly permissions: "A company admin issues the key. Use a key that can read the company record.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Company API key";
                    readonly secret: true;
                    readonly help: "Create a company API key in Dialpad admin settings and choose its scopes.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.dialpad.com/reference/companyget";
                readonly base_url: "https://dialpad.com/api/v2";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /company";
                    readonly response_fields: readonly ["id"];
                };
                readonly actions: readonly [{
                    readonly name: "get_company";
                    readonly request: "GET /company";
                    readonly summary: "Read the company record associated with the Dialpad API key.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.dialpad.com/docs/authentication-basics", "https://developers.dialpad.com/reference/companyget"];
                readonly quote: "Bearer";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.dialpad.com/reference/companyget"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.dialpad_owner_read_receipt";
            readonly detail: "An authorized account key and a positive live read receipt remain pending.";
        }];
    };
};
export default _default;
