declare const _default: {
    readonly format: 1;
    readonly id: "checkly";
    readonly name: "Checkly";
    readonly reference: {
        readonly domain: "checklyhq.com";
        readonly categories: readonly ["monitoring"];
        readonly settings: readonly [{
            readonly id: "account_id";
            readonly label: "Checkly account ID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Copy the account ID from your Checkly API key settings.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Checkly API key";
                readonly permissions: "The key operates with its configured account access. These calls check the selected account and read its plan entitlements.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Checkly API key";
                    readonly secret: true;
                    readonly help: "Create an API key in the Checkly user settings or use an authorized service key for the selected account.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://www.checklyhq.com/docs/api-reference/overview/";
                readonly base_url: "https://api.checklyhq.com/v1";
                readonly headers: {
                    readonly "X-Checkly-Account": "{account_id}";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /accounts/me";
                    readonly account: "{id}";
                    readonly response_fields: readonly ["id"];
                };
                readonly actions: readonly [{
                    readonly name: "read_account_entitlements";
                    readonly request: "GET /accounts/me/entitlements";
                    readonly summary: "Read the plan, locations and entitlements for the configured Checkly account.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.checklyhq.com/docs/api-reference/overview/"];
                readonly quote: "Authentication to the API is performed using the Bearer auth method in the Authorization header and using the Account ID.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.checklyhq.com/docs/api-reference/overview/", "https://api.checklyhq.com/openapi.json"];
                readonly quote: "Fetch current account entitlements";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.checkly_owner_account_entitlements_receipt";
            readonly detail: "The catalog uses the account-scoped identity and entitlements routes from the current OpenAPI. A scoped owner key and a positive receipt from the selected account remain pending.";
        }];
    };
};
export default _default;
