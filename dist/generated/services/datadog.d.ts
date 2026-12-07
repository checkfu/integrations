declare const _default: {
    readonly format: 1;
    readonly id: "datadog";
    readonly name: "Datadog";
    readonly reference: {
        readonly domain: "datadoghq.com";
        readonly categories: readonly ["monitoring"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.{site}/v1/mcp";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }, {
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_token";
                }];
                readonly requires: "A Datadog account with the Webhooks integration installed.";
                readonly setup: readonly ["In Datadog, open the Webhooks integration and create a webhook. Give it a name and this URL: {events_url}", "In the webhook's Custom Headers, which must be JSON, add a header holding a long random value you choose: {\"X-Webhook-Token\": \"<your value>\"}. Paste the same value in the box below.", "In the webhook's Payload, which Datadog lets you write yourself, send JSON with at least these fields: {\"event_type\": \"$EVENT_TYPE\", \"id\": \"$ID\", \"title\": \"$EVENT_TITLE\", \"transition\": \"$ALERT_TRANSITION\", \"link\": \"$LINK\"}. Add any other variables you want.", "Mention the webhook as @webhook-<name> in a monitor's notification message, or use it from another Datadog feature that sends to webhooks."];
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "token";
                    readonly header: "X-Webhook-Token";
                };
                readonly event_type: "{body.event_type}";
                readonly event_id: "{body.id}";
                readonly types: readonly [{
                    readonly type: "ci_pipelines_alert";
                    readonly summary: "Sent for a CI Pipelines monitor.";
                }, {
                    readonly type: "ci_tests_alert";
                    readonly summary: "Sent for a CI Tests monitor.";
                }, {
                    readonly type: "composite_monitor";
                    readonly summary: "Sent for a Composite monitor.";
                }, {
                    readonly type: "error_tracking_alert";
                    readonly summary: "Sent for an Error Tracking monitor.";
                }, {
                    readonly type: "event_alert";
                    readonly summary: "Sent for an Event monitor (V1 endpoint).";
                }, {
                    readonly type: "event_v2_alert";
                    readonly summary: "Sent for an Event monitor (V2 endpoint).";
                }, {
                    readonly type: "log_alert";
                    readonly summary: "Sent for a Logs monitor.";
                }, {
                    readonly type: "monitor_slo_alert";
                    readonly summary: "Sent for a Monitor-based SLO.";
                }, {
                    readonly type: "metric_slo_alert";
                    readonly summary: "Sent for a Metric-based SLO.";
                }, {
                    readonly type: "outlier_monitor";
                    readonly summary: "Sent for an Outlier monitor.";
                }, {
                    readonly type: "process_alert";
                    readonly summary: "Sent for a Process monitor.";
                }, {
                    readonly type: "query_alert_monitor";
                    readonly summary: "Sent for a Metric, Anomaly or Forecast monitor.";
                }, {
                    readonly type: "rum_alert";
                    readonly summary: "Sent for a RUM monitor.";
                }, {
                    readonly type: "service_check";
                    readonly summary: "Sent for a Host or Service Check monitor.";
                }, {
                    readonly type: "synthetics_alert";
                    readonly summary: "Sent for a Synthetics monitor.";
                }, {
                    readonly type: "trace_analytics_alert";
                    readonly summary: "Sent for a Trace Analytics monitor.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "site";
            readonly label: "Datadog site";
            readonly placeholder: "datadoghq.com";
            readonly help: "The site parameter of your Datadog organization, such as datadoghq.com (US1), us3.datadoghq.com or datadoghq.eu. In Datadog, your site is listed at the top of the My Preferences page. The US1-FED and US2-FED sites are not supported by the MCP server.";
            readonly host: {
                readonly suffixes: readonly ["datadoghq.com", "datadoghq.eu"];
            };
        }];
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Datadog";
                readonly permissions: "Whatever the Datadog user who signs in can do through the MCP server. Datadog says the server forwards the signed-in user's credentials. This sign-in works on the MCP server only.";
                readonly discover: "https://mcp.{site}/v1/mcp";
            };
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Personal or Service Access Token";
                readonly permissions: "The access of the token itself: a personal access token acts as its user, a service access token as its service account, limited to the scopes chosen when it was created. Datadog says an AI client's OAuth application scopes do not apply to token connections. This token works on the MCP server only.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "In Datadog, create a personal access token (for yourself) or a service access token (for a shared or automated workflow, from a service account), select only the scopes the agent needs, and set an expiration date.";
                }];
            };
            readonly webhook_token: {
                readonly type: "secret";
                readonly label: "Webhook shared token";
                readonly permissions: "Proves a delivery came from your Datadog webhook. Grants no access to Datadog.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Shared token";
                    readonly secret: true;
                    readonly help: "A long random value you choose. Put the same value in the webhook's custom headers in Datadog, under the header name given in the setup steps.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.datadoghq.com/llms.txt", "https://www.datadoghq.com/about/resources/", "https://docs.datadoghq.com/llms.txt", "https://docs.datadoghq.com/api/latest.md", "https://status.datadoghq.com/", "https://www.datadoghq.com/pricing/"];
            };
            readonly mcp: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://docs.datadoghq.com/mcp_server/setup.md", "https://docs.datadoghq.com/mcp_server.md"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.datadoghq.com/api/latest/authentication/", "https://raw.githubusercontent.com/DataDog/datadog-api-client-typescript/master/.generator/schemas/v1/openapi.yaml"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.datadoghq.com/mcp_server/setup.md"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.datadoghq.com/integrations/webhooks/", "https://docs.datadoghq.com/api/latest/webhooks-integration.md"];
            };
            readonly settings: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://docs.datadoghq.com/getting_started/site.md"];
            };
        };
    };
};
export default _default;
