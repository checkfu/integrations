export default {
    "format": 1,
    "id": "grafana",
    "name": "Grafana",
    "reference": {
        "domain": "grafana.com",
        "categories": [
            "monitoring"
        ],
        "credentials": {
            "service_account_token": {
                "type": "secret",
                "label": "Grafana instance service account token",
                "permissions": "Grant the service account dashboards:read in the intended Grafana stack. The check and named action list dashboards visible to that account.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Service account token",
                        "secret": true,
                        "help": "Create this token in the service account settings of the Grafana stack."
                    }
                ]
            },
            "cloud_mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Grafana Cloud MCP",
                "permissions": "The connection acts as the Grafana Cloud user with the stack, tool areas, and access level approved during consent. Leave Read access selected and clear both Query any data source and Write access to omit raw SQL and write tools. A stack without tool-area controls grants all tool areas allowed by the selected access level.",
                "discover": "https://mcp.grafana.com/mcp",
                "registration": "client_id_document",
                "client": {
                    "setup": [
                        "Enable Grafana Cloud MCP for the stack and complete the browser consent flow with a user who has the required Grafana Assistant permissions."
                    ]
                }
            }
        },
        "settings": [
            {
                "id": "stack_host",
                "label": "Grafana Cloud stack hostname",
                "help": "Enter the hostname of the Grafana Cloud stack where the service account was created.",
                "placeholder": "example.grafana.net",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.grafana\\.net$",
                "host": {
                    "suffixes": [
                        "grafana.net"
                    ]
                }
            },
            {
                "id": "namespace",
                "label": "Grafana Cloud dashboard namespace",
                "help": "Enter stacks- followed by the instance ID for the stack.",
                "placeholder": "stacks-12345",
                "pattern": "^stacks-[0-9]+$"
            }
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://grafana.com/docs/grafana/latest/developer-resources/api-reference/http-api/dashboard/",
                "base_url": "https://{stack_host}",
                "accepts": [
                    {
                        "credential": "service_account_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /apis/dashboard.grafana.app/v1/namespaces/{namespace}/dashboards?limit=1",
                    "expect": {
                        "kind": "DashboardList"
                    },
                    "response_fields": [
                        "items"
                    ]
                },
                "actions": [
                    {
                        "name": "list_one_dashboard",
                        "request": "GET /apis/dashboard.grafana.app/v1/namespaces/{namespace}/dashboards?limit=1",
                        "summary": "List up to one dashboard visible to the service account in the configured namespace."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.grafana.com/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "cloud_mcp_sign_in"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://grafana.com/docs/grafana/latest/developer-resources/api-reference/http-api/dashboard/",
                    "https://grafana.com/docs/grafana/latest/administration/service-accounts/"
                ],
                "quote": "Authorization: Bearer <SERVICE_ACCOUNT_TOKEN>"
            },
            "cloud_access_policy": {
                "read": "2026-12-07",
                "from": [
                    "https://grafana.com/docs/grafana-cloud/platform/security-and-account-management/security-and-access/authentication-and-permissions/access-policies/"
                ],
                "quote": "Grafana Cloud Access Policies do not authorize access to the Grafana instance HTTP API."
            },
            "settings": {
                "read": "2026-12-07",
                "from": [
                    "https://grafana.com/docs/grafana-cloud/platform/security-and-account-management/security-and-access/authentication-and-permissions/",
                    "https://grafana.com/docs/grafana/latest/developer-resources/api-reference/http-api/apis/"
                ],
                "quote": "stacks-<STACK_ID>"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://grafana.com/docs/grafana/latest/developer-resources/api-reference/http-api/dashboard/"
                ]
            },
            "openapi": {
                "read": "2026-12-07",
                "from": [
                    "https://play.grafana.org/openapi/v3/apis/dashboard.grafana.app/v1"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://grafana.com/docs/grafana-cloud/ai-tools/mcp-servers/cloud-mcp/",
                    "https://grafana.com/docs/grafana-cloud/ai-tools/mcp-servers/cloud-mcp/#choose-an-access-level",
                    "https://grafana.com/docs/grafana-cloud/ai-tools/mcp-servers/cloud-mcp/register-oauth-client/",
                    "https://mcp.grafana.com/.well-known/oauth-protected-resource/mcp",
                    "https://mcp.grafana.com/.well-known/oauth-authorization-server/mcp"
                ],
                "quote": "https://mcp.grafana.com/mcp/oauth/token"
            },
            "self_hosted_mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://grafana.com/docs/grafana/latest/ai-tools/mcp/configure/authentication/"
                ],
                "quote": "GRAFANA_SERVICE_ACCOUNT_TOKEN"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://grafana.com/docs/grafana/latest/alerting/configure-notifications/manage-contact-points/integrations/webhook-notifier/",
                    "https://grafana.com/docs/grafana/latest/developer-resources/api-reference/http-api/alert-notifications/"
                ],
                "quote": "X-Grafana-Alerting-Signature"
            },
            "signing_input": {
                "read": "2026-12-07",
                "from": [
                    "https://grafana.com/docs/grafana/latest/alerting/configure-notifications/manage-contact-points/integrations/webhook-notifier/"
                ],
                "quote": "HMAC(timestamp + \":\" + body)"
            },
            "signing_algorithm": {
                "read": "2026-12-07",
                "from": [
                    "https://grafana.com/docs/grafana/latest/alerting/configure-notifications/manage-contact-points/integrations/webhook-notifier/"
                ],
                "quote": "Grafana signs the webhook payload with a shared secret using HMAC-SHA256."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.grafana_scoped_tool_projection",
                "detail": "The public dashboard OpenAPI includes writes and a configurable list operation. The bounded GET uses a fixed namespace and limit, so the broad OpenAPI document stays source evidence and is excluded from the catalog tool preset."
            },
            {
                "surface": "api",
                "needs": "api.deployment_host",
                "detail": "REST is scoped to Grafana Cloud stack hostnames. Self-managed and custom-domain instance routes remain unqualified. Cloud Access Policy tokens protect separate Cloud and telemetry APIs."
            },
            {
                "surface": "mcp",
                "needs": "mcp.stack_authorization",
                "detail": "Hosted OAuth discovery is available. Stack enablement and authenticated tool access require Grafana Cloud Assistant permissions and consent. The separate open-source MCP is deployed by the operator and uses Grafana instance credentials."
            },
            {
                "surface": "events",
                "needs": "events.signed_delivery_fixture",
                "detail": "Grafana Alerting sends webhooks through contact points, managed by the alert notifications receivers API. Its hex HMAC-SHA256 covers the raw body or the timestamp, a colon, and the raw body. A vendor-signed delivery fixture remains unverified."
            }
        ]
    }
};
