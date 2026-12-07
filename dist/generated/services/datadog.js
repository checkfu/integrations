export default {
    "format": 1,
    "id": "datadog",
    "name": "Datadog",
    "reference": {
        "domain": "datadoghq.com",
        "categories": [
            "monitoring"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.{site}/v1/mcp",
                "accepts": [
                    {
                        "credential": "sign_in"
                    },
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_token"
                    }
                ],
                "requires": "A Datadog account with the Webhooks integration installed.",
                "setup": [
                    "In Datadog, open the Webhooks integration and create a webhook. Give it a name and this URL: {events_url}",
                    "In the webhook's Custom Headers, which must be JSON, add a header holding a long random value you choose: {\"X-Webhook-Token\": \"<your value>\"}. Paste the same value in the box below.",
                    "In the webhook's Payload, which Datadog lets you write yourself, send JSON with at least these fields: {\"event_type\": \"$EVENT_TYPE\", \"id\": \"$ID\", \"title\": \"$EVENT_TITLE\", \"transition\": \"$ALERT_TRANSITION\", \"link\": \"$LINK\"}. Add any other variables you want.",
                    "Mention the webhook as @webhook-<name> in a monitor's notification message, or use it from another Datadog feature that sends to webhooks."
                ],
                "by_hand": true,
                "verify": {
                    "type": "token",
                    "header": "X-Webhook-Token"
                },
                "event_type": "{body.event_type}",
                "event_id": "{body.id}",
                "types": [
                    {
                        "type": "ci_pipelines_alert",
                        "summary": "Sent for a CI Pipelines monitor."
                    },
                    {
                        "type": "ci_tests_alert",
                        "summary": "Sent for a CI Tests monitor."
                    },
                    {
                        "type": "composite_monitor",
                        "summary": "Sent for a Composite monitor."
                    },
                    {
                        "type": "error_tracking_alert",
                        "summary": "Sent for an Error Tracking monitor."
                    },
                    {
                        "type": "event_alert",
                        "summary": "Sent for an Event monitor (V1 endpoint)."
                    },
                    {
                        "type": "event_v2_alert",
                        "summary": "Sent for an Event monitor (V2 endpoint)."
                    },
                    {
                        "type": "log_alert",
                        "summary": "Sent for a Logs monitor."
                    },
                    {
                        "type": "monitor_slo_alert",
                        "summary": "Sent for a Monitor-based SLO."
                    },
                    {
                        "type": "metric_slo_alert",
                        "summary": "Sent for a Metric-based SLO."
                    },
                    {
                        "type": "outlier_monitor",
                        "summary": "Sent for an Outlier monitor."
                    },
                    {
                        "type": "process_alert",
                        "summary": "Sent for a Process monitor."
                    },
                    {
                        "type": "query_alert_monitor",
                        "summary": "Sent for a Metric, Anomaly or Forecast monitor."
                    },
                    {
                        "type": "rum_alert",
                        "summary": "Sent for a RUM monitor."
                    },
                    {
                        "type": "service_check",
                        "summary": "Sent for a Host or Service Check monitor."
                    },
                    {
                        "type": "synthetics_alert",
                        "summary": "Sent for a Synthetics monitor."
                    },
                    {
                        "type": "trace_analytics_alert",
                        "summary": "Sent for a Trace Analytics monitor."
                    }
                ]
            }
        },
        "settings": [
            {
                "id": "site",
                "label": "Datadog site",
                "placeholder": "datadoghq.com",
                "help": "The site parameter of your Datadog organization, such as datadoghq.com (US1), us3.datadoghq.com or datadoghq.eu. In Datadog, your site is listed at the top of the My Preferences page. The US1-FED and US2-FED sites are not supported by the MCP server.",
                "host": {
                    "suffixes": [
                        "datadoghq.com",
                        "datadoghq.eu"
                    ]
                }
            }
        ],
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Datadog",
                "permissions": "Whatever the Datadog user who signs in can do through the MCP server. Datadog says the server forwards the signed-in user's credentials. This sign-in works on the MCP server only.",
                "discover": "https://mcp.{site}/v1/mcp"
            },
            "access_token": {
                "type": "secret",
                "label": "Personal or Service Access Token",
                "permissions": "The access of the token itself: a personal access token acts as its user, a service access token as its service account, limited to the scopes chosen when it was created. Datadog says an AI client's OAuth application scopes do not apply to token connections. This token works on the MCP server only.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "In Datadog, create a personal access token (for yourself) or a service access token (for a shared or automated workflow, from a service account), select only the scopes the agent needs, and set an expiration date."
                    }
                ]
            },
            "webhook_token": {
                "type": "secret",
                "label": "Webhook shared token",
                "permissions": "Proves a delivery came from your Datadog webhook. Grants no access to Datadog.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Shared token",
                        "secret": true,
                        "help": "A long random value you choose. Put the same value in the webhook's custom headers in Datadog, under the header name given in the setup steps."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.datadoghq.com/llms.txt",
                    "https://www.datadoghq.com/about/resources/",
                    "https://docs.datadoghq.com/llms.txt",
                    "https://docs.datadoghq.com/api/latest.md",
                    "https://status.datadoghq.com/",
                    "https://www.datadoghq.com/pricing/"
                ]
            },
            "mcp": {
                "read": "2026-11-30",
                "from": [
                    "https://docs.datadoghq.com/mcp_server/setup.md",
                    "https://docs.datadoghq.com/mcp_server.md"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.datadoghq.com/api/latest/authentication/",
                    "https://raw.githubusercontent.com/DataDog/datadog-api-client-typescript/master/.generator/schemas/v1/openapi.yaml"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.datadoghq.com/mcp_server/setup.md"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.datadoghq.com/integrations/webhooks/",
                    "https://docs.datadoghq.com/api/latest/webhooks-integration.md"
                ]
            },
            "settings": {
                "read": "2026-11-30",
                "from": [
                    "https://docs.datadoghq.com/getting_started/site.md"
                ]
            }
        }
    }
};
