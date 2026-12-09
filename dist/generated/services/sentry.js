export default {
    "format": 1,
    "id": "sentry",
    "name": "Sentry",
    "reference": {
        "domain": "sentry.io",
        "categories": [
            "error-monitoring"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.sentry.dev/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/getsentry/sentry-api-schema/main/openapi-derefed.json",
                "document_base_url": "https://sentry.io/api/0",
                "document_operations": [
                    "retrieveApiIndex"
                ],
                "base_url": "https://sentry.io",
                "accepts": [
                    {
                        "credential": "auth_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    },
                    {
                        "credential": "app"
                    }
                ],
                "check": {
                    "request": "GET /api/0/",
                    "account": "{user.name}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "client_secret"
                    }
                ],
                "requires": "Sentry's tutorial for creating an internal integration lists an organization-level role of Manager or Admin. An integration cannot be given permissions greater than your own. Error webhooks are available only on a Business or Enterprise plan.",
                "setup": [
                    "In Sentry, open Settings, then Custom Integrations (Sentry's documentation also calls this page Developer Settings). Open your internal integration, or choose Create New Integration, select Internal Integration, choose Next and give it a name.",
                    "Webhook URL: {events_url}",
                    "Under Permissions, select what the events you want need (preprod artifact webhooks, for example, need project:read or higher), then select the webhooks to receive, such as issue, comment, error, seer or preprod_artifact.",
                    "To receive alerts as well, turn on Alert Action, and add \"Send a notification via\" followed by your integration's name as an action on each alert.",
                    "Choose Save Changes, then copy the integration's Client Secret into the box below."
                ],
                "by_hand": true,
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "Sentry-Hook-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{header.Sentry-Hook-Resource}.{body.action}",
                "event_id": "{header.Request-ID}",
                "types": [
                    {
                        "type": "installation.created",
                        "summary": "The integration was installed. Only a public Sentry integration receives installation webhooks."
                    },
                    {
                        "type": "installation.deleted",
                        "summary": "The integration was uninstalled. Only a public Sentry integration receives installation webhooks."
                    },
                    {
                        "type": "event_alert.triggered",
                        "summary": "An issue alert rule fired with this integration as an action; the payload carries the event that triggered the alert. Only integrations made available as alert actions receive it."
                    },
                    {
                        "type": "metric_alert.critical",
                        "summary": "A metric alert's incident reached the critical threshold. Only integrations made available as alert actions receive it."
                    },
                    {
                        "type": "metric_alert.warning",
                        "summary": "A metric alert's incident reached the warning threshold. Only integrations made available as alert actions receive it."
                    },
                    {
                        "type": "metric_alert.resolved",
                        "summary": "A metric alert's incident was resolved. Only integrations made available as alert actions receive it."
                    },
                    {
                        "type": "activity_alert.triggered",
                        "summary": "An alert set to trigger on issue activity, such as a Seer root cause or pull request, fired. Only integrations made available as alert actions receive it."
                    },
                    {
                        "type": "issue.created",
                        "summary": "An issue was created."
                    },
                    {
                        "type": "issue.resolved",
                        "summary": "An issue's status changed to resolved."
                    },
                    {
                        "type": "issue.assigned",
                        "summary": "An issue was assigned."
                    },
                    {
                        "type": "issue.archived",
                        "summary": "An issue was archived (ignored)."
                    },
                    {
                        "type": "issue.unresolved",
                        "summary": "An issue's status changed to unresolved, for example because it is escalating or regressed."
                    },
                    {
                        "type": "comment.created",
                        "summary": "A comment was created on an issue."
                    },
                    {
                        "type": "comment.updated",
                        "summary": "A comment on an issue was updated."
                    },
                    {
                        "type": "comment.deleted",
                        "summary": "A comment on an issue was deleted."
                    },
                    {
                        "type": "error.created",
                        "summary": "An error was created. Available only on a Business or Enterprise plan."
                    },
                    {
                        "type": "seer.root_cause_started",
                        "summary": "Triggered when root cause analysis begins."
                    },
                    {
                        "type": "seer.root_cause_completed",
                        "summary": "Triggered when root cause analysis completes with results."
                    },
                    {
                        "type": "seer.solution_started",
                        "summary": "Triggered when solution generation begins."
                    },
                    {
                        "type": "seer.solution_completed",
                        "summary": "Triggered when a solution has been generated."
                    },
                    {
                        "type": "seer.coding_started",
                        "summary": "Triggered when the coding step (code fix generation) begins."
                    },
                    {
                        "type": "seer.coding_completed",
                        "summary": "Triggered when code changes are ready."
                    },
                    {
                        "type": "seer.pr_created",
                        "summary": "Triggered when pull request(s) are created."
                    },
                    {
                        "type": "seer.pr_ready_for_review",
                        "summary": "Triggered when pull request(s) are ready for review: right away for non-draft PRs, or when a draft PR is marked ready."
                    },
                    {
                        "type": "seer.stopped",
                        "summary": "Triggered when a run stops early, before it can produce code changes."
                    },
                    {
                        "type": "seer.errored",
                        "summary": "Triggered when a run fails."
                    },
                    {
                        "type": "preprod_artifact.size_analysis_completed",
                        "summary": "Triggered when size analysis of a mobile build completes or fails."
                    },
                    {
                        "type": "preprod_artifact.build_distribution_completed",
                        "summary": "Triggered when build distribution processing of a mobile build completes or fails."
                    }
                ]
            },
            "cli": [
                {
                    "name": "Sentry CLI",
                    "command": "sentry",
                    "install": [
                        {
                            "manager": "npm",
                            "package": "sentry",
                            "version": "0.51.0"
                        }
                    ],
                    "credential": "auth_token",
                    "env": "SENTRY_AUTH_TOKEN",
                    "hosts": [
                        "sentry.io"
                    ]
                },
                {
                    "name": "sentry-cli",
                    "command": "sentry-cli",
                    "install": [
                        {
                            "manager": "npm",
                            "package": "@sentry/cli",
                            "version": "3.8.2"
                        }
                    ],
                    "credential": "auth_token",
                    "env": "SENTRY_AUTH_TOKEN",
                    "hosts": [
                        "sentry.io"
                    ]
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Sentry",
                "permissions": "What you approve on the consent screen: your Sentry account, reached through the MCP server, limited to the skills (groups of tools: inspect, seer, triage, project-management) you choose there. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://mcp.sentry.dev/mcp"
            },
            "auth_token": {
                "type": "secret",
                "label": "Auth token",
                "permissions": "Only the scopes chosen for the token. An internal integration's token reaches every project in its organization, and its scopes can be edited later. A personal token reaches every organization and project its user can, and its scopes cannot be edited later. This token works on the API only.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Auth token",
                        "secret": true,
                        "help": "Sentry recommends an internal integration's token: in Settings, open Custom Integrations, choose Create New Integration, select Internal Integration, pick the permissions the agent needs, save, and copy the token shown under Tokens. A personal token from User settings, Personal Tokens also works."
                    }
                ]
            },
            "app": {
                "type": "oauth",
                "label": "Sign in with your Sentry OAuth application",
                "permissions": "The scopes listed here, which you approve on Sentry's consent page, and only in the one organization you select there: read organization, project and team data, create and change projects and teams, and read and update issues. The pass lasts 30 days and is renewed for you.",
                "authorization_url": "https://sentry.io/oauth/authorize/",
                "token_url": "https://sentry.io/oauth/token/",
                "scopes": [
                    "org:read",
                    "project:read",
                    "project:write",
                    "team:read",
                    "team:write",
                    "event:write"
                ],
                "client": {
                    "setup": [
                        "In Sentry, open Settings, then API, then Applications (sentry.io/settings/account/api/applications/) and create an application.",
                        "Add this under Authorized Redirect URIs: {redirect_url}",
                        "Note the Client ID and generate a Client secret, then copy both into the boxes below."
                    ]
                }
            },
            "client_secret": {
                "type": "secret",
                "label": "Integration Client Secret",
                "permissions": "Used here only to prove an event came from Sentry. It is the Client Secret of your Sentry integration. On a public integration the same secret also takes part in obtaining the integration's API tokens, so keep it as safe as a token.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Client Secret",
                        "secret": true,
                        "help": "The Client Secret of the integration whose Webhook URL points here. Sentry signs every webhook with it."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://sentry.io/branding/",
                    "https://sentry.io/welcome/"
                ]
            },
            "mcp": {
                "read": "2026-11-28",
                "from": [
                    "https://mcp.sentry.dev/llms.txt",
                    "https://mcp.sentry.dev",
                    "https://docs.sentry.io/ai"
                ]
            },
            "api": {
                "read": "2026-11-28",
                "from": [
                    "https://docs.sentry.io/api/requests/",
                    "https://docs.sentry.io/api/auth/",
                    "https://docs.sentry.io/api/",
                    "https://docs.sentry.io/organization/data-storage-location/",
                    "https://docs.sentry.io/api/users/retrieve-the-current-credentials/",
                    "https://docs.sentry.io/api/events/list-an-organizations-issues/",
                    "https://docs.sentry.io/api/ratelimits/"
                ]
            },
            "credentials": {
                "read": "2026-11-28",
                "from": [
                    "https://docs.sentry.io/account/auth-tokens/",
                    "https://docs.sentry.io/integrations/integration-platform/internal-integration/",
                    "https://docs.sentry.io/api/guides/create-auth-token/",
                    "https://docs.sentry.io/api/permissions/"
                ]
            },
            "app": {
                "read": "2026-11-28",
                "from": [
                    "https://docs.sentry.io/api/auth/",
                    "https://docs.sentry.io/product/partnership-platform/oauth-integration/"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.sentry.io/integrations/integration-platform/webhooks/",
                    "https://docs.sentry.io/integrations/integration-platform.md",
                    "https://docs.sentry.io/api/guides/create-auth-token/",
                    "https://docs.sentry.io/integrations/integration-platform/webhooks/installation.md",
                    "https://docs.sentry.io/integrations/integration-platform/webhooks/issue-alerts.md",
                    "https://docs.sentry.io/integrations/integration-platform/webhooks/metric-alerts.md",
                    "https://docs.sentry.io/integrations/integration-platform/webhooks/activity-alerts.md",
                    "https://docs.sentry.io/integrations/integration-platform/webhooks/issues.md",
                    "https://docs.sentry.io/integrations/integration-platform/webhooks/comments.md",
                    "https://docs.sentry.io/integrations/integration-platform/webhooks/errors.md",
                    "https://docs.sentry.io/integrations/integration-platform/webhooks/seer.md",
                    "https://docs.sentry.io/integrations/integration-platform/webhooks/preprod-artifacts.md"
                ]
            },
            "cli": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.sentry.io/cli/installation/",
                    "https://docs.sentry.io/cli/configuration/",
                    "https://cli.sentry.dev/getting-started/",
                    "https://cli.sentry.dev/configuration/"
                ]
            }
        }
    }
};
