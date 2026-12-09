declare const _default: {
    readonly format: 1;
    readonly id: "jira";
    readonly name: "Jira";
    readonly reference: {
        readonly domain: "atlassian.com";
        readonly categories: readonly ["issue-tracking"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.atlassian.com/v2/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }, {
                    readonly credential: "mcp_api_token";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{email}";
                            readonly password: "{token}";
                        };
                    };
                }, {
                    readonly credential: "service_account_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://developer.atlassian.com/cloud/jira/platform/swagger-v3.v3.json";
                readonly document_operations: readonly ["getAllProjectRoles"];
                readonly base_url: "https://{site}.atlassian.net";
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{email}";
                            readonly password: "{token}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /rest/api/3/myself";
                    readonly account: "{displayName}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly requires: "The \"Administer Jira\" global permission.";
                readonly setup: readonly ["In Jira, choose Settings, then System, and under Advanced select WebHooks.", "Create a webhook with a name and the URL below.", "URL: {events_url}", "Enter the secret and choose which events to send. Jira cannot show the secret again once saved, so keep a copy.", "Paste the same secret into the box below."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-Hub-Signature";
                    readonly header_format: "sha256={signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{body.webhookEvent}";
                readonly event_id: "{header.X-Atlassian-Webhook-Identifier}";
                readonly types: readonly [{
                    readonly type: "jira:issue_created";
                    readonly summary: "Sent when an issue is created.";
                }, {
                    readonly type: "jira:issue_updated";
                    readonly summary: "Sent when an issue is updated; the payload carries a changelog.";
                }, {
                    readonly type: "jira:issue_deleted";
                    readonly summary: "Sent when an issue is deleted.";
                }, {
                    readonly type: "issue_property_set";
                    readonly summary: "Sent when an issue property is set.";
                }, {
                    readonly type: "issue_property_deleted";
                    readonly summary: "Sent when an issue property is deleted.";
                }, {
                    readonly type: "worklog_created";
                    readonly summary: "Sent when a worklog is created.";
                }, {
                    readonly type: "worklog_updated";
                    readonly summary: "Sent when a worklog is updated.";
                }, {
                    readonly type: "worklog_deleted";
                    readonly summary: "Sent when a worklog is deleted.";
                }, {
                    readonly type: "comment_created";
                    readonly summary: "Sent when a comment is created.";
                }, {
                    readonly type: "comment_updated";
                    readonly summary: "Sent when a comment is updated.";
                }, {
                    readonly type: "comment_deleted";
                    readonly summary: "Sent when a comment is deleted.";
                }, {
                    readonly type: "attachment_created";
                    readonly summary: "Sent when an attachment is created.";
                }, {
                    readonly type: "attachment_deleted";
                    readonly summary: "Sent when an attachment is deleted.";
                }, {
                    readonly type: "issuelink_created";
                    readonly summary: "Sent when an issue link is created.";
                }, {
                    readonly type: "issuelink_deleted";
                    readonly summary: "Sent when an issue link is deleted.";
                }, {
                    readonly type: "issuetype_created";
                    readonly summary: "Sent when an issue type is created.";
                }, {
                    readonly type: "issuetype_updated";
                    readonly summary: "Sent when an issue type is updated.";
                }, {
                    readonly type: "issuetype_deleted";
                    readonly summary: "Sent when an issue type is deleted.";
                }, {
                    readonly type: "project_created";
                    readonly summary: "Sent when a project is created.";
                }, {
                    readonly type: "project_updated";
                    readonly summary: "Sent when a project is updated.";
                }, {
                    readonly type: "project_deleted";
                    readonly summary: "Sent when a project is deleted.";
                }, {
                    readonly type: "project_soft_deleted";
                    readonly summary: "Sent when a project is soft deleted.";
                }, {
                    readonly type: "project_restored_deleted";
                    readonly summary: "Sent when a deleted project is restored.";
                }, {
                    readonly type: "project_archived";
                    readonly summary: "Sent when a project is archived.";
                }, {
                    readonly type: "project_restored_archived";
                    readonly summary: "Sent when an archived project is restored.";
                }, {
                    readonly type: "jira:version_released";
                    readonly summary: "Sent when a version is released.";
                }, {
                    readonly type: "jira:version_unreleased";
                    readonly summary: "Sent when a version is unreleased.";
                }, {
                    readonly type: "jira:version_created";
                    readonly summary: "Sent when a version is created.";
                }, {
                    readonly type: "jira:version_moved";
                    readonly summary: "Sent when a version is moved.";
                }, {
                    readonly type: "jira:version_updated";
                    readonly summary: "Sent when a version is updated.";
                }, {
                    readonly type: "jira:version_deleted";
                    readonly summary: "Sent when a version is deleted or merged.";
                }, {
                    readonly type: "filter_created";
                    readonly summary: "Sent when a filter is created.";
                }, {
                    readonly type: "filter_updated";
                    readonly summary: "Sent when a filter is updated.";
                }, {
                    readonly type: "filter_deleted";
                    readonly summary: "Sent when a filter is deleted.";
                }, {
                    readonly type: "user_created";
                    readonly summary: "Sent when a user is created.";
                }, {
                    readonly type: "user_updated";
                    readonly summary: "Sent when a user is updated.";
                }, {
                    readonly type: "user_deleted";
                    readonly summary: "Sent when a user is deleted.";
                }, {
                    readonly type: "option_voting_changed";
                    readonly summary: "Sent when the voting option is changed.";
                }, {
                    readonly type: "option_watching_changed";
                    readonly summary: "Sent when the watching option is changed.";
                }, {
                    readonly type: "option_unassigned_issues_changed";
                    readonly summary: "Sent when the unassigned issues option is changed.";
                }, {
                    readonly type: "option_subtasks_changed";
                    readonly summary: "Sent when the subtasks option is changed.";
                }, {
                    readonly type: "option_issuelinks_changed";
                    readonly summary: "Sent when the issue links option is changed.";
                }, {
                    readonly type: "option_timetracking_changed";
                    readonly summary: "Sent when the time tracking option is changed.";
                }, {
                    readonly type: "option_timetracking_provider_changed";
                    readonly summary: "Sent when the time tracking provider is changed.";
                }, {
                    readonly type: "sprint_created";
                    readonly summary: "Sent when a sprint is created.";
                }, {
                    readonly type: "sprint_deleted";
                    readonly summary: "Sent when a sprint is deleted.";
                }, {
                    readonly type: "sprint_updated";
                    readonly summary: "Sent when a sprint is updated.";
                }, {
                    readonly type: "sprint_started";
                    readonly summary: "Sent when a sprint is started.";
                }, {
                    readonly type: "sprint_closed";
                    readonly summary: "Sent when a sprint is closed.";
                }, {
                    readonly type: "board_created";
                    readonly summary: "Sent when a board is created.";
                }, {
                    readonly type: "board_updated";
                    readonly summary: "Sent when a board is updated.";
                }, {
                    readonly type: "board_deleted";
                    readonly summary: "Sent when a board is deleted.";
                }, {
                    readonly type: "board_configuration_changed";
                    readonly summary: "Sent when a board's configuration is changed.";
                }, {
                    readonly type: "jira_expression_evaluation_failed";
                    readonly summary: "Sent when a Jira expression evaluation fails.";
                }, {
                    readonly type: "app_access_to_objects_blocked";
                    readonly summary: "Sent when an app's access to objects is blocked.";
                }, {
                    readonly type: "app_access_to_objects_in_container_blocked";
                    readonly summary: "Sent when an app's access to objects in a container is blocked.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "site";
            readonly label: "Jira site";
            readonly placeholder: "your-domain";
            readonly help: "The first part of your Jira address. If the address is https://your-domain.atlassian.net, enter your-domain.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Atlassian";
                readonly permissions: "What the signed-in person can see and do in Jira and the other Atlassian products the Rovo MCP server reaches; Atlassian says actions respect the person's existing permissions. This sign-in works on the MCP server only, not on the REST API.";
                readonly discover: "https://mcp.atlassian.com/v2/mcp";
            };
            readonly mcp_api_token: {
                readonly type: "secret";
                readonly label: "Personal API token (MCP server)";
                readonly permissions: "What the token's owner can do, limited to the scopes chosen when the token was created. An organization admin must have API token authentication turned on for the Atlassian Rovo MCP server. Sent to the MCP server only.";
                readonly fields: readonly [{
                    readonly id: "email";
                    readonly label: "Atlassian account email";
                    readonly placeholder: "you@example.com";
                    readonly help: "The email address of the Atlassian account that owns the token.";
                }, {
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "Create one at id.atlassian.com/manage/api-tokens, with the scopes the agent needs.";
                }];
            };
            readonly service_account_key: {
                readonly type: "secret";
                readonly label: "Service account API key (MCP server)";
                readonly permissions: "What the service account can do, limited to the scopes chosen when the key was created. Atlassian says the key should include read:me and read:account, or the server cannot identify the account or find its sites.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Service account API key";
                    readonly secret: true;
                    readonly help: "An Atlassian admin creates a service account and generates an API key with the required scopes.";
                }];
            };
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Personal API token (REST API)";
                readonly permissions: "Everything the token's owner can do in Jira through the REST API. Atlassian's basic-auth page mentions no scopes for these tokens. It can be revoked at any time in the owner's Atlassian account.";
                readonly fields: readonly [{
                    readonly id: "email";
                    readonly label: "Atlassian account email";
                    readonly placeholder: "you@example.com";
                    readonly help: "The email address of the Atlassian account that owns the token.";
                }, {
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "Create one at id.atlassian.com/manage/api-tokens.";
                }];
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Webhook secret";
                readonly permissions: "Proves an event came from Jira. Grants no access to Jira.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook secret";
                    readonly secret: true;
                    readonly help: "The secret entered in Jira's webhook form. Jira cannot show it again after the webhook is saved.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.atlassian.com/software/jira", "https://atlassian.design/foundations/logos", "https://www.atlassian.com/legal/trademark", "https://support.atlassian.com/jira-software-cloud/", "https://developer.atlassian.com/cloud/jira/platform/", "https://developer.atlassian.com/cloud/jira/platform/rest/v3/", "https://status.atlassian.com", "https://developer.atlassian.com/cloud/jira/platform/changelog/"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://support.atlassian.com/atlassian-ai-gateway/docs/get-started-with-the-atlassian-remote-mcp-server/", "https://support.atlassian.com/atlassian-ai-gateway/docs/configure-authentication-via-api-token/", "https://support.atlassian.com/security-and-access-policies/docs/control-atlassian-mcp-server-settings/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.atlassian.com/cloud/jira/platform/basic-auth-for-rest-apis/", "https://support.atlassian.com/atlassian-ai-gateway/docs/configure-authentication-via-api-token/", "https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps.md", "https://developer.atlassian.com/cloud/jira/platform/scopes-for-oauth-2-3LO-and-forge-apps.md"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.atlassian.com/blog/development/update-to-jira-clouds-swagger-openapi-docs", "https://developer.atlassian.com/cloud/jira/platform/basic-auth-for-rest-apis/", "https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-myself/"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.atlassian.com/cloud/jira/platform/webhooks/", "https://support.atlassian.com/jira-cloud-administration/docs/manage-webhooks/"];
            };
        };
    };
};
export default _default;
