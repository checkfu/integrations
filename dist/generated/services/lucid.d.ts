declare const _default: {
    readonly format: 1;
    readonly id: "lucid";
    readonly name: "Lucid";
    readonly reference: {
        readonly domain: "lucid.co";
        readonly categories: readonly ["whiteboards"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Lucid API key";
                readonly permissions: "Assign the AccountReadonly grant to a dedicated key for the intended account. A licensed Lucid account and access to developer tools are required, and the Lucid administrator can disable key creation.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Generate the key in the intended Lucid account's developer settings.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.lucid.co/v1";
                readonly headers: {
                    readonly "Lucid-Api-Version": "1";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /accounts/me";
                    readonly response_fields: readonly ["id"];
                };
                readonly actions: readonly [{
                    readonly name: "get_current_account";
                    readonly request: "GET /accounts/me";
                    readonly summary: "Read the authenticated Lucid account's ID, name, and enabled account features.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.lucid.co/reference/getaccountinformation"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.lucid.co/docs/api-keys", "https://developer.lucid.co/reference/using-the-key", "https://developer.lucid.co/reference/headers"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.lucid_owner_account_key";
            readonly detail: "Verify an AccountReadonly key against the intended account and its expected account ID.";
        }];
    };
};
export default _default;
