export default {
    "format": 1,
    "id": "dbt-cloud",
    "name": "dbt Cloud",
    "reference": {
        "domain": "getdbt.com",
        "categories": [
            "analytics",
            "databases"
        ],
        "credentials": {
            "token": {
                "type": "secret",
                "label": "dbt API token",
                "permissions": "The personal access token or service token must have permission to read projects in the configured account. A service token's permissions depend on its assigned role and plan.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true
                    }
                ]
            }
        },
        "settings": [
            {
                "id": "access_host",
                "label": "dbt account Access URL hostname",
                "help": "Enter the hostname from Account settings. This covers documented multi-tenant hosts and the default legacy US hostname.",
                "placeholder": "example.us1.dbt.com",
                "pattern": "^(?:cloud\\.getdbt\\.com|[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.(?:us[1235]|eu[1234]|au[12]|jp1)\\.dbt\\.com)$",
                "host": {
                    "suffixes": [
                        "dbt.com",
                        "getdbt.com"
                    ]
                }
            },
            {
                "id": "account_id",
                "label": "dbt account ID",
                "help": "Enter the numeric account ID from the same account's settings.",
                "placeholder": "12345",
                "pattern": "^[1-9][0-9]{0,15}$"
            }
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.getdbt.com/docs/dbt-apis/admin-api",
                "base_url": "https://{access_host}",
                "accepts": [
                    {
                        "credential": "token",
                        "send": {
                            "header": "Authorization",
                            "value": "Token {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /api/v3/accounts/{account_id}/projects/?limit=1",
                    "expect": {
                        "status.is_success": true
                    },
                    "response_fields": [
                        "data"
                    ]
                },
                "actions": [
                    {
                        "name": "list_projects",
                        "request": "GET /api/v3/accounts/{account_id}/projects/?limit=20",
                        "summary": "List up to twenty projects the token can read in the configured dbt account."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.getdbt.com/docs/dbt-apis/admin-api",
                    "https://docs.getdbt.com/docs/dbt-apis/overview",
                    "https://docs.getdbt.com/docs/dbt-apis/service-tokens",
                    "https://raw.githubusercontent.com/dbt-labs/dbt-cloud-openapi-spec/master/openapi-v3.yaml",
                    "https://raw.githubusercontent.com/dbt-labs/terraform-provider-dbtcloud/main/pkg/dbt_cloud/client.go"
                ],
                "quote": "Authorization: Token"
            },
            "settings": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.getdbt.com/docs/platform/about-platform/access-regions-ip-addresses",
                    "https://docs.getdbt.com/docs/deploy/dbt-state-cicd"
                ],
                "quote": "ACCOUNT_PREFIX.us1.dbt.com"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.dbt_owner_read",
                "detail": "Verify a project read with a real token and confirm the account's network allowlist if configured."
            },
            {
                "surface": "api",
                "needs": "openapi.dbt_json_import",
                "detail": "The official Admin v3 specification is YAML. JSON-only importers need a converted document."
            },
            {
                "surface": "settings",
                "needs": "settings.dbt_single_tenant_host",
                "detail": "Custom single-tenant and VPC vanity addresses are outside the documented multi-tenant hostname pattern."
            }
        ]
    }
};
