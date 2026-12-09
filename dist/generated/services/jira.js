export default {
    "format": 1,
    "id": "jira",
    "name": "Jira",
    "reference": {
        "domain": "atlassian.com",
        "categories": [
            "issue-tracking"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.atlassian.com/v2/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    },
                    {
                        "credential": "mcp_api_token",
                        "send": {
                            "basic": {
                                "username": "{email}",
                                "password": "{token}"
                            }
                        }
                    },
                    {
                        "credential": "service_account_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://developer.atlassian.com/cloud/jira/platform/swagger-v3.v3.json",
                "document_operations": [
                    "getAllProjectRoles"
                ],
                "base_url": "https://{site}.atlassian.net",
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "basic": {
                                "username": "{email}",
                                "password": "{token}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /rest/api/3/myself",
                    "account": "{displayName}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "requires": "The \"Administer Jira\" global permission.",
                "setup": [
                    "In Jira, choose Settings, then System, and under Advanced select WebHooks.",
                    "Create a webhook with a name and the URL below.",
                    "URL: {events_url}",
                    "Enter the secret and choose which events to send. Jira cannot show the secret again once saved, so keep a copy.",
                    "Paste the same secret into the box below."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-Hub-Signature",
                    "header_format": "sha256={signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{body.webhookEvent}",
                "event_id": "{header.X-Atlassian-Webhook-Identifier}",
                "types": [
                    {
                        "type": "jira:issue_created",
                        "summary": "Sent when an issue is created."
                    },
                    {
                        "type": "jira:issue_updated",
                        "summary": "Sent when an issue is updated; the payload carries a changelog."
                    },
                    {
                        "type": "jira:issue_deleted",
                        "summary": "Sent when an issue is deleted."
                    },
                    {
                        "type": "issue_property_set",
                        "summary": "Sent when an issue property is set."
                    },
                    {
                        "type": "issue_property_deleted",
                        "summary": "Sent when an issue property is deleted."
                    },
                    {
                        "type": "worklog_created",
                        "summary": "Sent when a worklog is created."
                    },
                    {
                        "type": "worklog_updated",
                        "summary": "Sent when a worklog is updated."
                    },
                    {
                        "type": "worklog_deleted",
                        "summary": "Sent when a worklog is deleted."
                    },
                    {
                        "type": "comment_created",
                        "summary": "Sent when a comment is created."
                    },
                    {
                        "type": "comment_updated",
                        "summary": "Sent when a comment is updated."
                    },
                    {
                        "type": "comment_deleted",
                        "summary": "Sent when a comment is deleted."
                    },
                    {
                        "type": "attachment_created",
                        "summary": "Sent when an attachment is created."
                    },
                    {
                        "type": "attachment_deleted",
                        "summary": "Sent when an attachment is deleted."
                    },
                    {
                        "type": "issuelink_created",
                        "summary": "Sent when an issue link is created."
                    },
                    {
                        "type": "issuelink_deleted",
                        "summary": "Sent when an issue link is deleted."
                    },
                    {
                        "type": "issuetype_created",
                        "summary": "Sent when an issue type is created."
                    },
                    {
                        "type": "issuetype_updated",
                        "summary": "Sent when an issue type is updated."
                    },
                    {
                        "type": "issuetype_deleted",
                        "summary": "Sent when an issue type is deleted."
                    },
                    {
                        "type": "project_created",
                        "summary": "Sent when a project is created."
                    },
                    {
                        "type": "project_updated",
                        "summary": "Sent when a project is updated."
                    },
                    {
                        "type": "project_deleted",
                        "summary": "Sent when a project is deleted."
                    },
                    {
                        "type": "project_soft_deleted",
                        "summary": "Sent when a project is soft deleted."
                    },
                    {
                        "type": "project_restored_deleted",
                        "summary": "Sent when a deleted project is restored."
                    },
                    {
                        "type": "project_archived",
                        "summary": "Sent when a project is archived."
                    },
                    {
                        "type": "project_restored_archived",
                        "summary": "Sent when an archived project is restored."
                    },
                    {
                        "type": "jira:version_released",
                        "summary": "Sent when a version is released."
                    },
                    {
                        "type": "jira:version_unreleased",
                        "summary": "Sent when a version is unreleased."
                    },
                    {
                        "type": "jira:version_created",
                        "summary": "Sent when a version is created."
                    },
                    {
                        "type": "jira:version_moved",
                        "summary": "Sent when a version is moved."
                    },
                    {
                        "type": "jira:version_updated",
                        "summary": "Sent when a version is updated."
                    },
                    {
                        "type": "jira:version_deleted",
                        "summary": "Sent when a version is deleted or merged."
                    },
                    {
                        "type": "filter_created",
                        "summary": "Sent when a filter is created."
                    },
                    {
                        "type": "filter_updated",
                        "summary": "Sent when a filter is updated."
                    },
                    {
                        "type": "filter_deleted",
                        "summary": "Sent when a filter is deleted."
                    },
                    {
                        "type": "user_created",
                        "summary": "Sent when a user is created."
                    },
                    {
                        "type": "user_updated",
                        "summary": "Sent when a user is updated."
                    },
                    {
                        "type": "user_deleted",
                        "summary": "Sent when a user is deleted."
                    },
                    {
                        "type": "option_voting_changed",
                        "summary": "Sent when the voting option is changed."
                    },
                    {
                        "type": "option_watching_changed",
                        "summary": "Sent when the watching option is changed."
                    },
                    {
                        "type": "option_unassigned_issues_changed",
                        "summary": "Sent when the unassigned issues option is changed."
                    },
                    {
                        "type": "option_subtasks_changed",
                        "summary": "Sent when the subtasks option is changed."
                    },
                    {
                        "type": "option_issuelinks_changed",
                        "summary": "Sent when the issue links option is changed."
                    },
                    {
                        "type": "option_timetracking_changed",
                        "summary": "Sent when the time tracking option is changed."
                    },
                    {
                        "type": "option_timetracking_provider_changed",
                        "summary": "Sent when the time tracking provider is changed."
                    },
                    {
                        "type": "sprint_created",
                        "summary": "Sent when a sprint is created."
                    },
                    {
                        "type": "sprint_deleted",
                        "summary": "Sent when a sprint is deleted."
                    },
                    {
                        "type": "sprint_updated",
                        "summary": "Sent when a sprint is updated."
                    },
                    {
                        "type": "sprint_started",
                        "summary": "Sent when a sprint is started."
                    },
                    {
                        "type": "sprint_closed",
                        "summary": "Sent when a sprint is closed."
                    },
                    {
                        "type": "board_created",
                        "summary": "Sent when a board is created."
                    },
                    {
                        "type": "board_updated",
                        "summary": "Sent when a board is updated."
                    },
                    {
                        "type": "board_deleted",
                        "summary": "Sent when a board is deleted."
                    },
                    {
                        "type": "board_configuration_changed",
                        "summary": "Sent when a board's configuration is changed."
                    },
                    {
                        "type": "jira_expression_evaluation_failed",
                        "summary": "Sent when a Jira expression evaluation fails."
                    },
                    {
                        "type": "app_access_to_objects_blocked",
                        "summary": "Sent when an app's access to objects is blocked."
                    },
                    {
                        "type": "app_access_to_objects_in_container_blocked",
                        "summary": "Sent when an app's access to objects in a container is blocked."
                    }
                ]
            }
        },
        "settings": [
            {
                "id": "site",
                "label": "Jira site",
                "placeholder": "your-domain",
                "help": "The first part of your Jira address. If the address is https://your-domain.atlassian.net, enter your-domain.",
                "pattern": "^[A-Za-z0-9-]+$"
            }
        ],
        "credentials": {
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Atlassian",
                "permissions": "What the signed-in person can see and do in Jira and the other Atlassian products the Rovo MCP server reaches; Atlassian says actions respect the person's existing permissions. This sign-in works on the MCP server only, not on the REST API.",
                "discover": "https://mcp.atlassian.com/v2/mcp"
            },
            "mcp_api_token": {
                "type": "secret",
                "label": "Personal API token (MCP server)",
                "permissions": "What the token's owner can do, limited to the scopes chosen when the token was created. An organization admin must have API token authentication turned on for the Atlassian Rovo MCP server. Sent to the MCP server only.",
                "fields": [
                    {
                        "id": "email",
                        "label": "Atlassian account email",
                        "placeholder": "you@example.com",
                        "help": "The email address of the Atlassian account that owns the token."
                    },
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true,
                        "help": "Create one at id.atlassian.com/manage/api-tokens, with the scopes the agent needs."
                    }
                ]
            },
            "service_account_key": {
                "type": "secret",
                "label": "Service account API key (MCP server)",
                "permissions": "What the service account can do, limited to the scopes chosen when the key was created. Atlassian says the key should include read:me and read:account, or the server cannot identify the account or find its sites.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Service account API key",
                        "secret": true,
                        "help": "An Atlassian admin creates a service account and generates an API key with the required scopes."
                    }
                ]
            },
            "api_token": {
                "type": "secret",
                "label": "Personal API token (REST API)",
                "permissions": "Everything the token's owner can do in Jira through the REST API. Atlassian's basic-auth page mentions no scopes for these tokens. It can be revoked at any time in the owner's Atlassian account.",
                "fields": [
                    {
                        "id": "email",
                        "label": "Atlassian account email",
                        "placeholder": "you@example.com",
                        "help": "The email address of the Atlassian account that owns the token."
                    },
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true,
                        "help": "Create one at id.atlassian.com/manage/api-tokens."
                    }
                ]
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Webhook secret",
                "permissions": "Proves an event came from Jira. Grants no access to Jira.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook secret",
                        "secret": true,
                        "help": "The secret entered in Jira's webhook form. Jira cannot show it again after the webhook is saved."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.atlassian.com/software/jira",
                    "https://atlassian.design/foundations/logos",
                    "https://www.atlassian.com/legal/trademark",
                    "https://support.atlassian.com/jira-software-cloud/",
                    "https://developer.atlassian.com/cloud/jira/platform/",
                    "https://developer.atlassian.com/cloud/jira/platform/rest/v3/",
                    "https://status.atlassian.com",
                    "https://developer.atlassian.com/cloud/jira/platform/changelog/"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://support.atlassian.com/atlassian-ai-gateway/docs/get-started-with-the-atlassian-remote-mcp-server/",
                    "https://support.atlassian.com/atlassian-ai-gateway/docs/configure-authentication-via-api-token/",
                    "https://support.atlassian.com/security-and-access-policies/docs/control-atlassian-mcp-server-settings/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.atlassian.com/cloud/jira/platform/basic-auth-for-rest-apis/",
                    "https://support.atlassian.com/atlassian-ai-gateway/docs/configure-authentication-via-api-token/",
                    "https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps.md",
                    "https://developer.atlassian.com/cloud/jira/platform/scopes-for-oauth-2-3LO-and-forge-apps.md"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://www.atlassian.com/blog/development/update-to-jira-clouds-swagger-openapi-docs",
                    "https://developer.atlassian.com/cloud/jira/platform/basic-auth-for-rest-apis/",
                    "https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-myself/"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.atlassian.com/cloud/jira/platform/webhooks/",
                    "https://support.atlassian.com/jira-cloud-administration/docs/manage-webhooks/"
                ]
            }
        }
    }
};
