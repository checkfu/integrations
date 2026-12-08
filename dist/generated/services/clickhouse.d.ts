declare const _default: {
    readonly format: 1;
    readonly id: "clickhouse";
    readonly name: "ClickHouse Cloud";
    readonly reference: {
        readonly domain: "clickhouse.com";
        readonly categories: readonly ["databases"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Cloud API key and secret";
                readonly permissions: "The key inherits its configured ClickHouse Cloud role. The organization list identifies the scope of the key.";
                readonly two_secrets: {
                    readonly fields: readonly ["key", "secret"];
                    readonly reason: "Each request uses the key ID as the HTTP Basic username and the key secret as the password.";
                    readonly join: "basic_pair";
                };
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Key ID";
                    readonly secret: true;
                    readonly help: "Create an API key in the ClickHouse Cloud organization and copy its ID and secret.";
                }, {
                    readonly id: "secret";
                    readonly label: "Key secret";
                    readonly secret: true;
                    readonly help: "Paste the secret shown with this API key.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://clickhouse.com/docs/cloud/manage/api/swagger";
                readonly base_url: "https://api.clickhouse.cloud/v1";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{key}";
                            readonly password: "{secret}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /organizations";
                    readonly response_fields: readonly ["result"];
                };
                readonly actions: readonly [{
                    readonly name: "list_organizations";
                    readonly request: "GET /organizations";
                    readonly summary: "List the organizations accessible to this Cloud API key.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://clickhouse.com/docs/cloud/manage/api/api-overview", "https://clickhouse.com/docs/cloud/manage/api/swagger"];
                readonly quote: "Basic <encoded-value>";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://clickhouse.com/docs/cloud/manage/api/swagger"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.clickhouse_owner_read_receipt";
            readonly detail: "An owner-issued credential and a positive live read receipt remain pending.";
        }];
    };
};
export default _default;
