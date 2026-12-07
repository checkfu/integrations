export default {
    "format": 1,
    "id": "better-stack",
    "name": "Better Stack",
    "reference": {
        "domain": "betterstack.com",
        "categories": [
            "monitoring",
            "incident-management",
            "infrastructure"
        ],
        "settings": [
            {
                "id": "monitor_id",
                "label": "Better Stack monitor ID",
                "placeholder": "12345",
                "pattern": "^[0-9]+$",
                "help": "Use the numeric monitor ID from the selected Incidents team."
            }
        ],
        "credentials": {
            "incidents_team_key": {
                "type": "secret",
                "label": "Better Stack Incidents team API token",
                "permissions": "Use a team-scoped Incidents token, with read-only access where available. This request reads the selected monitor's availability; the token may authorize other resources in the same team.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Incidents team API token",
                        "secret": true,
                        "help": "Open API tokens, select Team-based tokens, choose the monitor's team, and create a dedicated Incidents token."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://betterstack.com/docs/uptime/api/get-a-monitors-availability-summary/",
                "base_url": "https://incidents.betterstack.com/api/v4",
                "accepts": [
                    {
                        "credential": "incidents_team_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /monitors/{monitor_id}/sla?from=now-7d&to=now",
                    "expect": {
                        "data.type": "monitor_sla"
                    },
                    "response_fields": [
                        "data.attributes.availability"
                    ]
                },
                "actions": [
                    {
                        "name": "get_monitor_availability",
                        "request": "GET /monitors/{monitor_id}/sla?from=now-7d&to=now",
                        "summary": "Read the selected monitor's availability, downtime, and incident-duration aggregates from the start of the UTC day seven days ago through the current UTC day."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://betterstack.com/docs/uptime/api/getting-started-with-uptime-api/",
                    "https://betterstack.com/docs/uptime/api/team-maintenance/end/"
                ],
                "quote": "An Incidents API token is a team-scoped token for managing your Incidents resources."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://betterstack.com/docs/uptime/api/get-a-monitors-availability-summary/"
                ],
                "quote": "Get a monitor's availability and SLA summary for a date range."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://betterstack.com/docs/getting-started/integrations/mcp/",
                    "https://betterstack.com/docs/getting-started/integrations/mcp/tools/",
                    "https://mcp.betterstack.com/.well-known/oauth-protected-resource"
                ],
                "quote": "Get a collector's settings and the secret it authenticates with."
            },
            "incident_events": {
                "read": "2026-12-07",
                "from": [
                    "https://betterstack.com/docs/uptime/webhooks/",
                    "https://betterstack.com/docs/uptime/api/create-outgoing-webhook-integration/",
                    "https://betterstack.com/docs/uptime/status-pages/subscribing-to-status-updates/subscribing-with-webhooks/"
                ],
                "quote": "Not require authentication headers. Use URL-based auth if needed"
            },
            "cloud_events": {
                "read": "2026-12-07",
                "from": [
                    "https://betterstack.com/docs/cloud/integrations/webhooks/",
                    "https://betterstack.com/docs/cloud/api/webhooks/create-webhook/"
                ],
                "quote": "the HMAC-SHA256 of the raw request body"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.better_stack_owner_team_sla_receipt",
                "detail": "An anonymous V4 availability read for a synthetic monitor returned 401 with an invalid Team API token message. The credential check requires the documented monitor_sla receipt with availability data. The receipt ID does not identify the team or token owner. An owner-authorized team token and monitor receipt remain unverified. The named request relies on a selected monitor and a fixed date query, which the generated OpenAPI action cannot represent."
            },
            {
                "surface": "mcp",
                "needs": "mcp.better_stack_narrow_read_and_oauth_discovery",
                "detail": "The hosted read-only address https://mcp.betterstack.com/readonly returned 401 and advertised resource metadata for the base server rather than the /readonly address. The tool reference includes reads of collector secrets and source tokens. Better Stack documents that documentation and file-upload helpers remain available after tool selection. A narrower tool selection, matching OAuth resource, and owner-authorized tool access remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.better_stack_incidents_authenticated_delivery",
                "detail": "Incidents outgoing integration creation supports custom request templates and headers. The separate status page webhook documents event headers and URL-based authentication. A vendor signature fixture and receiver-owned registration lifecycle for those surfaces remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.better_stack_cloud_signed_fixture",
                "detail": "Better Stack Cloud documents X-Signature with a sha256= prefix over the exact request body and a dedicated signing secret. Cloud uses zone-specific hosts and separate registration. A complete signed vendor vector and owner-authorized lifecycle remain unverified."
            }
        ]
    }
};
