export declare const subscriptions: {
    readonly airtable: {
        readonly base: "https://api.airtable.com";
        readonly subscribe: {
            readonly credential: "token";
            readonly request: "POST /v0/bases/{baseId}/webhooks";
            readonly inputs: readonly [{
                readonly id: "baseId";
                readonly label: "Base ID";
            }];
            readonly body: {
                readonly notificationUrl: "{events_url}";
                readonly specification: {
                    readonly options: {
                        readonly filters: {
                            readonly dataTypes: readonly ["tableData"];
                        };
                    };
                };
            };
            readonly secret: {
                readonly from_response: "{macSecretBase64}";
            };
            readonly id: "{id}";
            readonly unsubscribe: "DELETE /v0/bases/{baseId}/webhooks/{subscription_id}";
            readonly lasts_seconds: 604800;
            readonly expires_at: "{expirationTime}";
            readonly renew: {
                readonly request: "POST /v0/bases/{baseId}/webhooks/{subscription_id}/refresh";
            };
        };
    };
    readonly github: {
        readonly base: "https://api.github.com";
        readonly types: readonly [{
            readonly type: "branch_protection_configuration";
        }, {
            readonly type: "branch_protection_rule";
        }, {
            readonly type: "check_run";
        }, {
            readonly type: "check_suite";
        }, {
            readonly type: "code_scanning_alert";
        }, {
            readonly type: "commit_comment";
        }, {
            readonly type: "create";
        }, {
            readonly type: "custom_property";
        }, {
            readonly type: "custom_property_values";
        }, {
            readonly type: "delete";
        }, {
            readonly type: "dependabot_alert";
        }, {
            readonly type: "deploy_key";
        }, {
            readonly type: "deployment";
        }, {
            readonly type: "deployment_protection_rule";
        }, {
            readonly type: "deployment_review";
        }, {
            readonly type: "deployment_status";
        }, {
            readonly type: "discussion";
        }, {
            readonly type: "discussion_comment";
        }, {
            readonly type: "fork";
        }, {
            readonly type: "github_app_authorization";
        }, {
            readonly type: "gollum";
        }, {
            readonly type: "installation";
        }, {
            readonly type: "installation_repositories";
        }, {
            readonly type: "installation_target";
        }, {
            readonly type: "issue_comment";
        }, {
            readonly type: "issue_dependencies";
        }, {
            readonly type: "issue_relates_to";
        }, {
            readonly type: "issues";
        }, {
            readonly type: "label";
        }, {
            readonly type: "marketplace_purchase";
        }, {
            readonly type: "member";
        }, {
            readonly type: "membership";
        }, {
            readonly type: "merge_group";
        }, {
            readonly type: "meta";
        }, {
            readonly type: "milestone";
        }, {
            readonly type: "org_block";
        }, {
            readonly type: "organization";
        }, {
            readonly type: "package";
        }, {
            readonly type: "page_build";
        }, {
            readonly type: "personal_access_token_request";
        }, {
            readonly type: "project";
        }, {
            readonly type: "project_card";
        }, {
            readonly type: "project_column";
        }, {
            readonly type: "projects_v2";
        }, {
            readonly type: "projects_v2_item";
        }, {
            readonly type: "projects_v2_status_update";
        }, {
            readonly type: "public";
        }, {
            readonly type: "pull_request";
        }, {
            readonly type: "pull_request_review";
        }, {
            readonly type: "pull_request_review_comment";
        }, {
            readonly type: "pull_request_review_thread";
        }, {
            readonly type: "push";
        }, {
            readonly type: "registry_package";
        }, {
            readonly type: "release";
        }, {
            readonly type: "repository";
        }, {
            readonly type: "repository_advisory";
        }, {
            readonly type: "repository_dispatch";
        }, {
            readonly type: "repository_import";
        }, {
            readonly type: "repository_ruleset";
        }, {
            readonly type: "repository_vulnerability_alert";
        }, {
            readonly type: "secret_scanning_alert";
        }, {
            readonly type: "secret_scanning_alert_location";
        }, {
            readonly type: "secret_scanning_scan";
        }, {
            readonly type: "security_advisory";
        }, {
            readonly type: "security_and_analysis";
        }, {
            readonly type: "sponsorship";
        }, {
            readonly type: "star";
        }, {
            readonly type: "status";
        }, {
            readonly type: "sub_issues";
        }, {
            readonly type: "team";
        }, {
            readonly type: "team_add";
        }, {
            readonly type: "watch";
        }, {
            readonly type: "workflow_dispatch";
        }, {
            readonly type: "workflow_job";
        }, {
            readonly type: "workflow_run";
        }];
        readonly subscribe: {
            readonly credential: "token";
            readonly request: "POST /repos/{owner}/{repo}/hooks";
            readonly inputs: readonly [{
                readonly id: "owner";
                readonly label: "Repository owner";
                readonly help: "The account that owns the repository, as in github.com/OWNER/repository.";
            }, {
                readonly id: "repo";
                readonly label: "Repository name";
                readonly help: "The repository's name, without .git.";
            }];
            readonly body: {
                readonly name: "web";
                readonly active: true;
                readonly events: "{types}";
                readonly config: {
                    readonly url: "{events_url}";
                    readonly content_type: "json";
                    readonly secret: "{secret}";
                };
            };
            readonly secret: {
                readonly generate: true;
            };
            readonly id: "{id}";
            readonly unsubscribe: "DELETE /repos/{owner}/{repo}/hooks/{subscription_id}";
        };
    };
    readonly mautic: {
        readonly base: "https://{host}";
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Mautic hostname";
            readonly placeholder: "mautic.example.com";
            readonly help: "Enter the hostname of your HTTPS Mautic site with the REST API enabled at /api.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly types: readonly [{
            readonly type: "mautic.lead_post_save_new";
        }, {
            readonly type: "mautic.lead_post_save_update";
        }];
        readonly subscribe: {
            readonly credential: "access_token";
            readonly request: "POST /api/hooks/new";
            readonly inputs: readonly [{
                readonly id: "name";
                readonly label: "Webhook name";
            }];
            readonly body: {
                readonly name: "{name}";
                readonly webhookUrl: "{events_url}";
                readonly triggers: "{types}";
                readonly secret: "{secret}";
                readonly isPublished: true;
            };
            readonly secret: {
                readonly generate: true;
            };
            readonly expect: {
                readonly "hook.isPublished": true;
            };
            readonly id: "{hook.id}";
            readonly unsubscribe: "DELETE /api/hooks/{subscription_id}/delete";
        };
    };
    readonly resend: {
        readonly base: "https://api.resend.com";
        readonly types: readonly [{
            readonly type: "email.sent";
        }, {
            readonly type: "email.delivered";
        }, {
            readonly type: "email.delivery_delayed";
        }, {
            readonly type: "email.bounced";
        }, {
            readonly type: "email.complained";
        }, {
            readonly type: "email.opened";
        }, {
            readonly type: "email.clicked";
        }, {
            readonly type: "email.failed";
        }, {
            readonly type: "email.scheduled";
        }, {
            readonly type: "email.suppressed";
        }, {
            readonly type: "email.received";
        }, {
            readonly type: "domain.created";
        }, {
            readonly type: "domain.updated";
        }, {
            readonly type: "domain.deleted";
        }, {
            readonly type: "contact.created";
        }, {
            readonly type: "contact.updated";
        }, {
            readonly type: "contact.deleted";
        }, {
            readonly type: "contact.topics.updated";
        }, {
            readonly type: "suppression.added";
        }, {
            readonly type: "suppression.removed";
        }, {
            readonly type: "topic.created";
        }, {
            readonly type: "topic.updated";
        }, {
            readonly type: "topic.deleted";
        }, {
            readonly type: "inbox.created";
        }, {
            readonly type: "inbox.updated";
        }, {
            readonly type: "inbox.deleted";
        }, {
            readonly type: "inbox.thread.created";
        }, {
            readonly type: "inbox.thread.folder.updated";
        }, {
            readonly type: "inbox.thread.assigned";
        }, {
            readonly type: "inbox.thread.unassigned";
        }, {
            readonly type: "inbox.thread.labels.updated";
        }, {
            readonly type: "inbox.email.received";
        }, {
            readonly type: "inbox.email.sent";
        }, {
            readonly type: "inbox.draft.created";
        }, {
            readonly type: "inbox.draft.updated";
        }, {
            readonly type: "inbox.draft.sent";
        }, {
            readonly type: "inbox.draft.deleted";
        }];
        readonly subscribe: {
            readonly credential: "api_key";
            readonly request: "POST /webhooks";
            readonly body: {
                readonly endpoint: "{events_url}";
                readonly events: "{types}";
            };
            readonly secret: {
                readonly from_response: "{signing_secret}";
            };
            readonly id: "{id}";
            readonly unsubscribe: "DELETE /webhooks/{subscription_id}";
        };
    };
    readonly telegram: {
        readonly base: "https://api.telegram.org";
        readonly types: readonly [{
            readonly type: "message";
        }, {
            readonly type: "edited_message";
        }, {
            readonly type: "channel_post";
        }, {
            readonly type: "edited_channel_post";
        }, {
            readonly type: "business_connection";
        }, {
            readonly type: "business_message";
        }, {
            readonly type: "edited_business_message";
        }, {
            readonly type: "deleted_business_messages";
        }, {
            readonly type: "guest_message";
        }, {
            readonly type: "message_reaction";
        }, {
            readonly type: "message_reaction_count";
        }, {
            readonly type: "inline_query";
        }, {
            readonly type: "chosen_inline_result";
        }, {
            readonly type: "callback_query";
        }, {
            readonly type: "widget_query";
        }, {
            readonly type: "shared_widget_query";
        }, {
            readonly type: "shipping_query";
        }, {
            readonly type: "pre_checkout_query";
        }, {
            readonly type: "purchased_paid_media";
        }, {
            readonly type: "poll";
        }, {
            readonly type: "poll_answer";
        }, {
            readonly type: "my_chat_member";
        }, {
            readonly type: "chat_member";
        }, {
            readonly type: "chat_join_request";
        }, {
            readonly type: "chat_boost";
        }, {
            readonly type: "removed_chat_boost";
        }, {
            readonly type: "managed_bot";
        }, {
            readonly type: "subscription";
        }, {
            readonly type: "stopped_message_generation";
        }];
        readonly subscribe: {
            readonly credential: "bot_token";
            readonly request: "POST /setWebhook";
            readonly body: {
                readonly url: "{events_url}";
                readonly allowed_updates: "{types}";
                readonly secret_token: "{secret}";
            };
            readonly secret: {
                readonly generate: true;
                readonly pattern: "^[A-Za-z0-9_-]{1,256}$";
            };
            readonly expect: {
                readonly ok: true;
                readonly result: true;
            };
            readonly unsubscribe: "POST /deleteWebhook";
        };
    };
    readonly typeform: {
        readonly base: "https://api.typeform.com";
        readonly types: readonly [{
            readonly type: "form_response";
            readonly subscribe_as: "event_types.form_response";
        }];
        readonly subscribe: {
            readonly credential: "token";
            readonly request: "PUT /forms/{form_id}/webhooks/{tag}";
            readonly inputs: readonly [{
                readonly id: "form_id";
                readonly label: "Form ID";
                readonly help: "Find it in your form URL: in https://mysite.typeform.com/to/u6nXL7 the form ID is u6nXL7.";
            }, {
                readonly id: "tag";
                readonly label: "Webhook name";
                readonly help: "Any unique name you want to use for this webhook on the form.";
            }];
            readonly types_as: "flags";
            readonly body: {
                readonly url: "{events_url}";
                readonly enabled: true;
                readonly secret: "{secret}";
                readonly event_types: {
                    readonly form_response: false;
                    readonly form_response_partial: false;
                };
            };
            readonly secret: {
                readonly generate: true;
            };
            readonly id: "{tag}";
            readonly expect: {
                readonly enabled: true;
                readonly verify_ssl: true;
            };
            readonly unsubscribe: "DELETE /forms/{form_id}/webhooks/{subscription_id}";
        };
    };
};
