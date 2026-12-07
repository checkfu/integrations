export const subscriptions = {
    "airtable": {
        "base": "https://api.airtable.com",
        "subscribe": {
            "credential": "token",
            "request": "POST /v0/bases/{baseId}/webhooks",
            "inputs": [
                {
                    "id": "baseId",
                    "label": "Base ID"
                }
            ],
            "body": {
                "notificationUrl": "{events_url}",
                "specification": {
                    "options": {
                        "filters": {
                            "dataTypes": [
                                "tableData"
                            ]
                        }
                    }
                }
            },
            "secret": {
                "from_response": "{macSecretBase64}"
            },
            "id": "{id}",
            "unsubscribe": "DELETE /v0/bases/{baseId}/webhooks/{subscription_id}",
            "lasts_seconds": 604800,
            "expires_at": "{expirationTime}",
            "renew": {
                "request": "POST /v0/bases/{baseId}/webhooks/{subscription_id}/refresh"
            }
        }
    },
    "github": {
        "base": "https://api.github.com",
        "types": [
            {
                "type": "branch_protection_configuration"
            },
            {
                "type": "branch_protection_rule"
            },
            {
                "type": "check_run"
            },
            {
                "type": "check_suite"
            },
            {
                "type": "code_scanning_alert"
            },
            {
                "type": "commit_comment"
            },
            {
                "type": "create"
            },
            {
                "type": "custom_property"
            },
            {
                "type": "custom_property_values"
            },
            {
                "type": "delete"
            },
            {
                "type": "dependabot_alert"
            },
            {
                "type": "deploy_key"
            },
            {
                "type": "deployment"
            },
            {
                "type": "deployment_protection_rule"
            },
            {
                "type": "deployment_review"
            },
            {
                "type": "deployment_status"
            },
            {
                "type": "discussion"
            },
            {
                "type": "discussion_comment"
            },
            {
                "type": "fork"
            },
            {
                "type": "github_app_authorization"
            },
            {
                "type": "gollum"
            },
            {
                "type": "installation"
            },
            {
                "type": "installation_repositories"
            },
            {
                "type": "installation_target"
            },
            {
                "type": "issue_comment"
            },
            {
                "type": "issue_dependencies"
            },
            {
                "type": "issue_relates_to"
            },
            {
                "type": "issues"
            },
            {
                "type": "label"
            },
            {
                "type": "marketplace_purchase"
            },
            {
                "type": "member"
            },
            {
                "type": "membership"
            },
            {
                "type": "merge_group"
            },
            {
                "type": "meta"
            },
            {
                "type": "milestone"
            },
            {
                "type": "org_block"
            },
            {
                "type": "organization"
            },
            {
                "type": "package"
            },
            {
                "type": "page_build"
            },
            {
                "type": "personal_access_token_request"
            },
            {
                "type": "project"
            },
            {
                "type": "project_card"
            },
            {
                "type": "project_column"
            },
            {
                "type": "projects_v2"
            },
            {
                "type": "projects_v2_item"
            },
            {
                "type": "projects_v2_status_update"
            },
            {
                "type": "public"
            },
            {
                "type": "pull_request"
            },
            {
                "type": "pull_request_review"
            },
            {
                "type": "pull_request_review_comment"
            },
            {
                "type": "pull_request_review_thread"
            },
            {
                "type": "push"
            },
            {
                "type": "registry_package"
            },
            {
                "type": "release"
            },
            {
                "type": "repository"
            },
            {
                "type": "repository_advisory"
            },
            {
                "type": "repository_dispatch"
            },
            {
                "type": "repository_import"
            },
            {
                "type": "repository_ruleset"
            },
            {
                "type": "repository_vulnerability_alert"
            },
            {
                "type": "secret_scanning_alert"
            },
            {
                "type": "secret_scanning_alert_location"
            },
            {
                "type": "secret_scanning_scan"
            },
            {
                "type": "security_advisory"
            },
            {
                "type": "security_and_analysis"
            },
            {
                "type": "sponsorship"
            },
            {
                "type": "star"
            },
            {
                "type": "status"
            },
            {
                "type": "sub_issues"
            },
            {
                "type": "team"
            },
            {
                "type": "team_add"
            },
            {
                "type": "watch"
            },
            {
                "type": "workflow_dispatch"
            },
            {
                "type": "workflow_job"
            },
            {
                "type": "workflow_run"
            }
        ],
        "subscribe": {
            "credential": "token",
            "request": "POST /repos/{owner}/{repo}/hooks",
            "inputs": [
                {
                    "id": "owner",
                    "label": "Repository owner",
                    "help": "The account that owns the repository, as in github.com/OWNER/repository."
                },
                {
                    "id": "repo",
                    "label": "Repository name",
                    "help": "The repository's name, without .git."
                }
            ],
            "body": {
                "name": "web",
                "active": true,
                "events": "{types}",
                "config": {
                    "url": "{events_url}",
                    "content_type": "json",
                    "secret": "{secret}"
                }
            },
            "secret": {
                "generate": true
            },
            "id": "{id}",
            "unsubscribe": "DELETE /repos/{owner}/{repo}/hooks/{subscription_id}"
        }
    },
    "mautic": {
        "base": "https://{host}",
        "settings": [
            {
                "id": "host",
                "label": "Mautic hostname",
                "placeholder": "mautic.example.com",
                "help": "Enter the hostname of your HTTPS Mautic site with the REST API enabled at /api.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "types": [
            {
                "type": "mautic.lead_post_save_new"
            },
            {
                "type": "mautic.lead_post_save_update"
            }
        ],
        "subscribe": {
            "credential": "access_token",
            "request": "POST /api/hooks/new",
            "inputs": [
                {
                    "id": "name",
                    "label": "Webhook name"
                }
            ],
            "body": {
                "name": "{name}",
                "webhookUrl": "{events_url}",
                "triggers": "{types}",
                "secret": "{secret}",
                "isPublished": true
            },
            "secret": {
                "generate": true
            },
            "expect": {
                "hook.isPublished": true
            },
            "id": "{hook.id}",
            "unsubscribe": "DELETE /api/hooks/{subscription_id}/delete"
        }
    },
    "resend": {
        "base": "https://api.resend.com",
        "types": [
            {
                "type": "email.sent"
            },
            {
                "type": "email.delivered"
            },
            {
                "type": "email.delivery_delayed"
            },
            {
                "type": "email.bounced"
            },
            {
                "type": "email.complained"
            },
            {
                "type": "email.opened"
            },
            {
                "type": "email.clicked"
            },
            {
                "type": "email.failed"
            },
            {
                "type": "email.scheduled"
            },
            {
                "type": "email.suppressed"
            },
            {
                "type": "email.received"
            },
            {
                "type": "domain.created"
            },
            {
                "type": "domain.updated"
            },
            {
                "type": "domain.deleted"
            },
            {
                "type": "contact.created"
            },
            {
                "type": "contact.updated"
            },
            {
                "type": "contact.deleted"
            },
            {
                "type": "contact.topics.updated"
            },
            {
                "type": "suppression.added"
            },
            {
                "type": "suppression.removed"
            },
            {
                "type": "topic.created"
            },
            {
                "type": "topic.updated"
            },
            {
                "type": "topic.deleted"
            },
            {
                "type": "inbox.created"
            },
            {
                "type": "inbox.updated"
            },
            {
                "type": "inbox.deleted"
            },
            {
                "type": "inbox.thread.created"
            },
            {
                "type": "inbox.thread.folder.updated"
            },
            {
                "type": "inbox.thread.assigned"
            },
            {
                "type": "inbox.thread.unassigned"
            },
            {
                "type": "inbox.thread.labels.updated"
            },
            {
                "type": "inbox.email.received"
            },
            {
                "type": "inbox.email.sent"
            },
            {
                "type": "inbox.draft.created"
            },
            {
                "type": "inbox.draft.updated"
            },
            {
                "type": "inbox.draft.sent"
            },
            {
                "type": "inbox.draft.deleted"
            }
        ],
        "subscribe": {
            "credential": "api_key",
            "request": "POST /webhooks",
            "body": {
                "endpoint": "{events_url}",
                "events": "{types}"
            },
            "secret": {
                "from_response": "{signing_secret}"
            },
            "id": "{id}",
            "unsubscribe": "DELETE /webhooks/{subscription_id}"
        }
    },
    "telegram": {
        "base": "https://api.telegram.org",
        "types": [
            {
                "type": "message"
            },
            {
                "type": "edited_message"
            },
            {
                "type": "channel_post"
            },
            {
                "type": "edited_channel_post"
            },
            {
                "type": "business_connection"
            },
            {
                "type": "business_message"
            },
            {
                "type": "edited_business_message"
            },
            {
                "type": "deleted_business_messages"
            },
            {
                "type": "guest_message"
            },
            {
                "type": "message_reaction"
            },
            {
                "type": "message_reaction_count"
            },
            {
                "type": "inline_query"
            },
            {
                "type": "chosen_inline_result"
            },
            {
                "type": "callback_query"
            },
            {
                "type": "widget_query"
            },
            {
                "type": "shared_widget_query"
            },
            {
                "type": "shipping_query"
            },
            {
                "type": "pre_checkout_query"
            },
            {
                "type": "purchased_paid_media"
            },
            {
                "type": "poll"
            },
            {
                "type": "poll_answer"
            },
            {
                "type": "my_chat_member"
            },
            {
                "type": "chat_member"
            },
            {
                "type": "chat_join_request"
            },
            {
                "type": "chat_boost"
            },
            {
                "type": "removed_chat_boost"
            },
            {
                "type": "managed_bot"
            },
            {
                "type": "subscription"
            },
            {
                "type": "stopped_message_generation"
            }
        ],
        "subscribe": {
            "credential": "bot_token",
            "request": "POST /setWebhook",
            "body": {
                "url": "{events_url}",
                "allowed_updates": "{types}",
                "secret_token": "{secret}"
            },
            "secret": {
                "generate": true,
                "pattern": "^[A-Za-z0-9_-]{1,256}$"
            },
            "expect": {
                "ok": true,
                "result": true
            },
            "unsubscribe": "POST /deleteWebhook"
        }
    },
    "typeform": {
        "base": "https://api.typeform.com",
        "types": [
            {
                "type": "form_response",
                "subscribe_as": "event_types.form_response"
            }
        ],
        "subscribe": {
            "credential": "token",
            "request": "PUT /forms/{form_id}/webhooks/{tag}",
            "inputs": [
                {
                    "id": "form_id",
                    "label": "Form ID",
                    "help": "Find it in your form URL: in https://mysite.typeform.com/to/u6nXL7 the form ID is u6nXL7."
                },
                {
                    "id": "tag",
                    "label": "Webhook name",
                    "help": "Any unique name you want to use for this webhook on the form."
                }
            ],
            "types_as": "flags",
            "body": {
                "url": "{events_url}",
                "enabled": true,
                "secret": "{secret}",
                "event_types": {
                    "form_response": false,
                    "form_response_partial": false
                }
            },
            "secret": {
                "generate": true
            },
            "id": "{tag}",
            "expect": {
                "enabled": true,
                "verify_ssl": true
            },
            "unsubscribe": "DELETE /forms/{form_id}/webhooks/{subscription_id}"
        }
    }
};
