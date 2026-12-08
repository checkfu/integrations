declare const _default: {
    readonly format: 1;
    readonly id: "close";
    readonly name: "Close";
    readonly reference: {
        readonly domain: "close.com";
        readonly categories: readonly ["crm"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "API key";
                readonly permissions: "The key is scoped to one Close user and organization.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create a key in Close Settings for the selected organization.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developer.close.com/api/resources/users/get-me";
                readonly base_url: "https://api.close.com/api/v1";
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
                    readonly request: "GET /me/";
                    readonly account: "{id}";
                    readonly response_fields: readonly ["id"];
                };
                readonly actions: readonly [{
                    readonly name: "get_current_user";
                    readonly request: "GET /me/";
                    readonly summary: "Read the signed-in Close user and their organization memberships.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.close.com/api/overview/api-key-authentication/", "https://developer.close.com/api/resources/users/get-me"];
                readonly quote: "-u yourapikey:";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.close.com/api/resources/users/get-me"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.close_owner_read_receipt";
            readonly detail: "An owner-issued credential and a positive live read receipt remain pending.";
        }];
    };
};
export default _default;
