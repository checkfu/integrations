declare const _default: {
    readonly format: 1;
    readonly id: "sentry";
    readonly name: "Sentry";
    readonly reference: {
        readonly domain: "sentry.io";
        readonly categories: readonly ["error-monitoring"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.sentry.dev/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/getsentry/sentry-api-schema/main/openapi-derefed.json";
                readonly document_base_url: "https://sentry.io/api/0";
                readonly document_operations: readonly ["retrieveApiIndex"];
                readonly base_url: "https://sentry.io";
                readonly accepts: readonly [{
                    readonly credential: "auth_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "app";
                }];
                readonly check: {
                    readonly request: "GET /api/0/";
                    readonly account: "{user.name}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "client_secret";
                }];
                readonly requires: "Sentry's tutorial for creating an internal integration lists an organization-level role of Manager or Admin. An integration cannot be given permissions greater than your own. Error webhooks are available only on a Business or Enterprise plan.";
                readonly setup: readonly ["In Sentry, open Settings, then Custom Integrations (Sentry's documentation also calls this page Developer Settings). Open your internal integration, or choose Create New Integration, select Internal Integration, choose Next and give it a name.", "Webhook URL: {events_url}", "Under Permissions, select what the events you want need (preprod artifact webhooks, for example, need project:read or higher), then select the webhooks to receive, such as issue, comment, error, seer or preprod_artifact.", "To receive alerts as well, turn on Alert Action, and add \"Send a notification via\" followed by your integration's name as an action on each alert.", "Choose Save Changes, then copy the integration's Client Secret into the box below."];
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "Sentry-Hook-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{header.Sentry-Hook-Resource}.{body.action}";
                readonly event_id: "{header.Request-ID}";
                readonly types: readonly [{
                    readonly type: "installation.created";
                    readonly summary: "The integration was installed. Only a public Sentry integration receives installation webhooks.";
                }, {
                    readonly type: "installation.deleted";
                    readonly summary: "The integration was uninstalled. Only a public Sentry integration receives installation webhooks.";
                }, {
                    readonly type: "event_alert.triggered";
                    readonly summary: "An issue alert rule fired with this integration as an action; the payload carries the event that triggered the alert. Only integrations made available as alert actions receive it.";
                }, {
                    readonly type: "metric_alert.critical";
                    readonly summary: "A metric alert's incident reached the critical threshold. Only integrations made available as alert actions receive it.";
                }, {
                    readonly type: "metric_alert.warning";
                    readonly summary: "A metric alert's incident reached the warning threshold. Only integrations made available as alert actions receive it.";
                }, {
                    readonly type: "metric_alert.resolved";
                    readonly summary: "A metric alert's incident was resolved. Only integrations made available as alert actions receive it.";
                }, {
                    readonly type: "activity_alert.triggered";
                    readonly summary: "An alert set to trigger on issue activity, such as a Seer root cause or pull request, fired. Only integrations made available as alert actions receive it.";
                }, {
                    readonly type: "issue.created";
                    readonly summary: "An issue was created.";
                }, {
                    readonly type: "issue.resolved";
                    readonly summary: "An issue's status changed to resolved.";
                }, {
                    readonly type: "issue.assigned";
                    readonly summary: "An issue was assigned.";
                }, {
                    readonly type: "issue.archived";
                    readonly summary: "An issue was archived (ignored).";
                }, {
                    readonly type: "issue.unresolved";
                    readonly summary: "An issue's status changed to unresolved, for example because it is escalating or regressed.";
                }, {
                    readonly type: "comment.created";
                    readonly summary: "A comment was created on an issue.";
                }, {
                    readonly type: "comment.updated";
                    readonly summary: "A comment on an issue was updated.";
                }, {
                    readonly type: "comment.deleted";
                    readonly summary: "A comment on an issue was deleted.";
                }, {
                    readonly type: "error.created";
                    readonly summary: "An error was created. Available only on a Business or Enterprise plan.";
                }, {
                    readonly type: "seer.root_cause_started";
                    readonly summary: "Triggered when root cause analysis begins.";
                }, {
                    readonly type: "seer.root_cause_completed";
                    readonly summary: "Triggered when root cause analysis completes with results.";
                }, {
                    readonly type: "seer.solution_started";
                    readonly summary: "Triggered when solution generation begins.";
                }, {
                    readonly type: "seer.solution_completed";
                    readonly summary: "Triggered when a solution has been generated.";
                }, {
                    readonly type: "seer.coding_started";
                    readonly summary: "Triggered when the coding step (code fix generation) begins.";
                }, {
                    readonly type: "seer.coding_completed";
                    readonly summary: "Triggered when code changes are ready.";
                }, {
                    readonly type: "seer.pr_created";
                    readonly summary: "Triggered when pull request(s) are created.";
                }, {
                    readonly type: "seer.pr_ready_for_review";
                    readonly summary: "Triggered when pull request(s) are ready for review: right away for non-draft PRs, or when a draft PR is marked ready.";
                }, {
                    readonly type: "seer.stopped";
                    readonly summary: "Triggered when a run stops early, before it can produce code changes.";
                }, {
                    readonly type: "seer.errored";
                    readonly summary: "Triggered when a run fails.";
                }, {
                    readonly type: "preprod_artifact.size_analysis_completed";
                    readonly summary: "Triggered when size analysis of a mobile build completes or fails.";
                }, {
                    readonly type: "preprod_artifact.build_distribution_completed";
                    readonly summary: "Triggered when build distribution processing of a mobile build completes or fails.";
                }];
            };
            readonly cli: readonly [{
                readonly name: "Sentry CLI";
                readonly command: "sentry";
                readonly install: readonly [{
                    readonly manager: "npm";
                    readonly package: "sentry";
                    readonly version: "0.51.0";
                }];
                readonly credential: "auth_token";
                readonly env: "SENTRY_AUTH_TOKEN";
                readonly hosts: readonly ["sentry.io"];
            }, {
                readonly name: "sentry-cli";
                readonly command: "sentry-cli";
                readonly install: readonly [{
                    readonly manager: "npm";
                    readonly package: "@sentry/cli";
                    readonly version: "3.8.2";
                }];
                readonly credential: "auth_token";
                readonly env: "SENTRY_AUTH_TOKEN";
                readonly hosts: readonly ["sentry.io"];
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Sentry";
                readonly permissions: "What you approve on the consent screen: your Sentry account, reached through the MCP server, limited to the skills (groups of tools: inspect, seer, triage, project-management) you choose there. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.sentry.dev/mcp";
            };
            readonly auth_token: {
                readonly type: "secret";
                readonly label: "Auth token";
                readonly permissions: "Only the scopes chosen for the token. An internal integration's token reaches every project in its organization, and its scopes can be edited later. A personal token reaches every organization and project its user can, and its scopes cannot be edited later. This token works on the API only.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Auth token";
                    readonly secret: true;
                    readonly help: "Sentry recommends an internal integration's token: in Settings, open Custom Integrations, choose Create New Integration, select Internal Integration, pick the permissions the agent needs, save, and copy the token shown under Tokens. A personal token from User settings, Personal Tokens also works.";
                }];
            };
            readonly app: {
                readonly type: "oauth";
                readonly label: "Sign in with your Sentry OAuth application";
                readonly permissions: "The scopes listed here, which you approve on Sentry's consent page, and only in the one organization you select there: read organization, project and team data, create and change projects and teams, and read and update issues. The pass lasts 30 days and is renewed for you.";
                readonly authorization_url: "https://sentry.io/oauth/authorize/";
                readonly token_url: "https://sentry.io/oauth/token/";
                readonly scopes: readonly ["org:read", "project:read", "project:write", "team:read", "team:write", "event:write"];
                readonly client: {
                    readonly setup: readonly ["In Sentry, open Settings, then API, then Applications (sentry.io/settings/account/api/applications/) and create an application.", "Add this under Authorized Redirect URIs: {redirect_url}", "Note the Client ID and generate a Client secret, then copy both into the boxes below."];
                };
            };
            readonly client_secret: {
                readonly type: "secret";
                readonly label: "Integration Client Secret";
                readonly permissions: "Used here only to prove an event came from Sentry. It is the Client Secret of your Sentry integration. On a public integration the same secret also takes part in obtaining the integration's API tokens, so keep it as safe as a token.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Client Secret";
                    readonly secret: true;
                    readonly help: "The Client Secret of the integration whose Webhook URL points here. Sentry signs every webhook with it.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://sentry.io/branding/", "https://sentry.io/welcome/"];
            };
            readonly mcp: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://mcp.sentry.dev/llms.txt", "https://mcp.sentry.dev", "https://docs.sentry.io/ai"];
            };
            readonly api: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://docs.sentry.io/api/requests/", "https://docs.sentry.io/api/auth/", "https://docs.sentry.io/api/", "https://docs.sentry.io/organization/data-storage-location/", "https://docs.sentry.io/api/users/retrieve-the-current-credentials/", "https://docs.sentry.io/api/events/list-an-organizations-issues/", "https://docs.sentry.io/api/ratelimits/"];
            };
            readonly credentials: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://docs.sentry.io/account/auth-tokens/", "https://docs.sentry.io/integrations/integration-platform/internal-integration/", "https://docs.sentry.io/api/guides/create-auth-token/", "https://docs.sentry.io/api/permissions/"];
            };
            readonly app: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://docs.sentry.io/api/auth/", "https://docs.sentry.io/product/partnership-platform/oauth-integration/"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.sentry.io/integrations/integration-platform/webhooks/", "https://docs.sentry.io/integrations/integration-platform.md", "https://docs.sentry.io/api/guides/create-auth-token/", "https://docs.sentry.io/integrations/integration-platform/webhooks/installation.md", "https://docs.sentry.io/integrations/integration-platform/webhooks/issue-alerts.md", "https://docs.sentry.io/integrations/integration-platform/webhooks/metric-alerts.md", "https://docs.sentry.io/integrations/integration-platform/webhooks/activity-alerts.md", "https://docs.sentry.io/integrations/integration-platform/webhooks/issues.md", "https://docs.sentry.io/integrations/integration-platform/webhooks/comments.md", "https://docs.sentry.io/integrations/integration-platform/webhooks/errors.md", "https://docs.sentry.io/integrations/integration-platform/webhooks/seer.md", "https://docs.sentry.io/integrations/integration-platform/webhooks/preprod-artifacts.md"];
            };
            readonly cli: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.sentry.io/cli/installation/", "https://docs.sentry.io/cli/configuration/", "https://cli.sentry.dev/getting-started/", "https://cli.sentry.dev/configuration/"];
            };
        };
    };
};
export default _default;
