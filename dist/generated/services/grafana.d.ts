declare const _default: {
    readonly format: 1;
    readonly id: "grafana";
    readonly name: "Grafana";
    readonly reference: {
        readonly domain: "grafana.com";
        readonly categories: readonly ["monitoring"];
        readonly credentials: {
            readonly service_account_token: {
                readonly type: "secret";
                readonly label: "Grafana instance service account token";
                readonly permissions: "Grant the service account dashboards:read in the intended Grafana stack. The check and named action list dashboards visible to that account.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Service account token";
                    readonly secret: true;
                    readonly help: "Create this token in the service account settings of the Grafana stack.";
                }];
            };
            readonly cloud_mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Grafana Cloud MCP";
                readonly permissions: "The connection acts as the Grafana Cloud user with the stack, tool areas, and access level approved during consent. Leave Read access selected and clear both Query any data source and Write access to omit raw SQL and write tools. A stack without tool-area controls grants all tool areas allowed by the selected access level.";
                readonly discover: "https://mcp.grafana.com/mcp";
                readonly registration: "client_id_document";
                readonly client: {
                    readonly setup: readonly ["Enable Grafana Cloud MCP for the stack and complete the browser consent flow with a user who has the required Grafana Assistant permissions."];
                };
            };
        };
        readonly settings: readonly [{
            readonly id: "stack_host";
            readonly label: "Grafana Cloud stack hostname";
            readonly help: "Enter the hostname of the Grafana Cloud stack where the service account was created.";
            readonly placeholder: "example.grafana.net";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.grafana\\.net$";
            readonly host: {
                readonly suffixes: readonly ["grafana.net"];
            };
        }, {
            readonly id: "namespace";
            readonly label: "Grafana Cloud dashboard namespace";
            readonly help: "Enter stacks- followed by the instance ID for the stack.";
            readonly placeholder: "stacks-12345";
            readonly pattern: "^stacks-[0-9]+$";
        }];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://grafana.com/docs/grafana/latest/developer-resources/api-reference/http-api/dashboard/";
                readonly base_url: "https://{stack_host}";
                readonly accepts: readonly [{
                    readonly credential: "service_account_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /apis/dashboard.grafana.app/v1/namespaces/{namespace}/dashboards?limit=1";
                    readonly expect: {
                        readonly kind: "DashboardList";
                    };
                    readonly response_fields: readonly ["items"];
                };
                readonly actions: readonly [{
                    readonly name: "list_one_dashboard";
                    readonly request: "GET /apis/dashboard.grafana.app/v1/namespaces/{namespace}/dashboards?limit=1";
                    readonly summary: "List up to one dashboard visible to the service account in the configured namespace.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.grafana.com/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "cloud_mcp_sign_in";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://grafana.com/docs/grafana/latest/developer-resources/api-reference/http-api/dashboard/", "https://grafana.com/docs/grafana/latest/administration/service-accounts/"];
                readonly quote: "Authorization: Bearer <SERVICE_ACCOUNT_TOKEN>";
            };
            readonly cloud_access_policy: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://grafana.com/docs/grafana-cloud/platform/security-and-account-management/security-and-access/authentication-and-permissions/access-policies/"];
                readonly quote: "Grafana Cloud Access Policies do not authorize access to the Grafana instance HTTP API.";
            };
            readonly settings: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://grafana.com/docs/grafana-cloud/platform/security-and-account-management/security-and-access/authentication-and-permissions/", "https://grafana.com/docs/grafana/latest/developer-resources/api-reference/http-api/apis/"];
                readonly quote: "stacks-<STACK_ID>";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://grafana.com/docs/grafana/latest/developer-resources/api-reference/http-api/dashboard/"];
            };
            readonly openapi: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://play.grafana.org/openapi/v3/apis/dashboard.grafana.app/v1"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://grafana.com/docs/grafana-cloud/ai-tools/mcp-servers/cloud-mcp/", "https://grafana.com/docs/grafana-cloud/ai-tools/mcp-servers/cloud-mcp/#choose-an-access-level", "https://grafana.com/docs/grafana-cloud/ai-tools/mcp-servers/cloud-mcp/register-oauth-client/", "https://mcp.grafana.com/.well-known/oauth-protected-resource/mcp", "https://mcp.grafana.com/.well-known/oauth-authorization-server/mcp"];
                readonly quote: "https://mcp.grafana.com/mcp/oauth/token";
            };
            readonly self_hosted_mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://grafana.com/docs/grafana/latest/ai-tools/mcp/configure/authentication/"];
                readonly quote: "GRAFANA_SERVICE_ACCOUNT_TOKEN";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://grafana.com/docs/grafana/latest/alerting/configure-notifications/manage-contact-points/integrations/webhook-notifier/", "https://grafana.com/docs/grafana/latest/developer-resources/api-reference/http-api/alert-notifications/"];
                readonly quote: "X-Grafana-Alerting-Signature";
            };
            readonly signing_input: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://grafana.com/docs/grafana/latest/alerting/configure-notifications/manage-contact-points/integrations/webhook-notifier/"];
                readonly quote: "HMAC(timestamp + \":\" + body)";
            };
            readonly signing_algorithm: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://grafana.com/docs/grafana/latest/alerting/configure-notifications/manage-contact-points/integrations/webhook-notifier/"];
                readonly quote: "Grafana signs the webhook payload with a shared secret using HMAC-SHA256.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.grafana_scoped_tool_projection";
            readonly detail: "The public dashboard OpenAPI includes writes and a configurable list operation. The bounded GET uses a fixed namespace and limit, so the broad OpenAPI document stays source evidence and is excluded from the catalog tool preset.";
        }, {
            readonly surface: "api";
            readonly needs: "api.deployment_host";
            readonly detail: "REST is scoped to Grafana Cloud stack hostnames. Self-managed and custom-domain instance routes remain unqualified. Cloud Access Policy tokens protect separate Cloud and telemetry APIs.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.stack_authorization";
            readonly detail: "Hosted OAuth discovery is available. Stack enablement and authenticated tool access require Grafana Cloud Assistant permissions and consent. The separate open-source MCP is deployed by the operator and uses Grafana instance credentials.";
        }, {
            readonly surface: "events";
            readonly needs: "events.signed_delivery_fixture";
            readonly detail: "Grafana Alerting sends webhooks through contact points, managed by the alert notifications receivers API. Its hex HMAC-SHA256 covers the raw body or the timestamp, a colon, and the raw body. A vendor-signed delivery fixture remains unverified.";
        }];
    };
};
export default _default;
