declare const _default: {
    readonly format: 1;
    readonly id: "dbt-cloud";
    readonly name: "dbt Cloud";
    readonly reference: {
        readonly domain: "getdbt.com";
        readonly categories: readonly ["analytics", "databases"];
        readonly credentials: {
            readonly token: {
                readonly type: "secret";
                readonly label: "dbt API token";
                readonly permissions: "The personal access token or service token must have permission to read projects in the configured account. A service token's permissions depend on its assigned role and plan.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "access_host";
            readonly label: "dbt account Access URL hostname";
            readonly help: "Enter the hostname from Account settings. This covers documented multi-tenant hosts and the default legacy US hostname.";
            readonly placeholder: "example.us1.dbt.com";
            readonly pattern: "^(?:cloud\\.getdbt\\.com|[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.(?:us[1235]|eu[1234]|au[12]|jp1)\\.dbt\\.com)$";
            readonly host: {
                readonly suffixes: readonly ["dbt.com", "getdbt.com"];
            };
        }, {
            readonly id: "account_id";
            readonly label: "dbt account ID";
            readonly help: "Enter the numeric account ID from the same account's settings.";
            readonly placeholder: "12345";
            readonly pattern: "^[1-9][0-9]{0,15}$";
        }];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.getdbt.com/docs/dbt-apis/admin-api";
                readonly base_url: "https://{access_host}";
                readonly accepts: readonly [{
                    readonly credential: "token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Token {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/v3/accounts/{account_id}/projects/?limit=1";
                    readonly expect: {
                        readonly "status.is_success": true;
                    };
                    readonly response_fields: readonly ["data"];
                };
                readonly actions: readonly [{
                    readonly name: "list_projects";
                    readonly request: "GET /api/v3/accounts/{account_id}/projects/?limit=20";
                    readonly summary: "List up to twenty projects the token can read in the configured dbt account.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.getdbt.com/docs/dbt-apis/admin-api", "https://docs.getdbt.com/docs/dbt-apis/overview", "https://docs.getdbt.com/docs/dbt-apis/service-tokens", "https://raw.githubusercontent.com/dbt-labs/dbt-cloud-openapi-spec/master/openapi-v3.yaml", "https://raw.githubusercontent.com/dbt-labs/terraform-provider-dbtcloud/main/pkg/dbt_cloud/client.go"];
                readonly quote: "Authorization: Token";
            };
            readonly settings: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.getdbt.com/docs/platform/about-platform/access-regions-ip-addresses", "https://docs.getdbt.com/docs/deploy/dbt-state-cicd"];
                readonly quote: "ACCOUNT_PREFIX.us1.dbt.com";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.dbt_owner_read";
            readonly detail: "Verify a project read with a real token and confirm the account's network allowlist if configured.";
        }, {
            readonly surface: "api";
            readonly needs: "openapi.dbt_json_import";
            readonly detail: "The official Admin v3 specification is YAML. JSON-only importers need a converted document.";
        }, {
            readonly surface: "settings";
            readonly needs: "settings.dbt_single_tenant_host";
            readonly detail: "Custom single-tenant and VPC vanity addresses are outside the documented multi-tenant hostname pattern.";
        }];
    };
};
export default _default;
