export default {
    "format": 1,
    "id": "intercom",
    "name": "Intercom",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "intercom.com",
        "categories": [
            "customer-support"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://{region.mcp}/mcp",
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
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/intercom/Intercom-OpenAPI/main/descriptions/2.18/api.intercom.io.yaml",
                "document_operations": [
                    "identifyAdmin"
                ],
                "base_url": "https://{region.api}",
                "headers": {
                    "Intercom-Version": "2.18"
                },
                "reads": [
                    "PreviewMergeContact"
                ],
                "accepts": [
                    {
                        "credential": "access_token",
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
                    "request": "GET /me",
                    "account": "{app.name}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "client_secret"
                    }
                ],
                "requires": "An Intercom app in the Developer Hub of a paid or development workspace, with the permissions each chosen topic lists selected on the app's Authentication page.",
                "setup": [
                    "Open your app in the Developer Hub (app.intercom.com/a/apps/_/developer-hub) and, under the Configure menu, select Webhooks.",
                    "Enter this as the endpoint URL: {events_url}",
                    "Choose the topics to receive from the Webhook topics dropdown. If a topic shows a permissions error, select the permission it names on the app's Authentication page.",
                    "Click Save. Notifications then arrive from every workspace where the app is installed.",
                    "On the app's Basic Information page, copy the client secret into the box below."
                ],
                "handshake": {
                    "when": {
                        "method": "HEAD"
                    },
                    "respond": {
                        "status": 200
                    }
                },
                "by_hand": true,
                "verify": {
                    "type": "hmac_sha1",
                    "encoding": "hex",
                    "header": "X-Hub-Signature",
                    "header_format": "sha1={signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{body.topic}",
                "event_id": "{body.id}",
                "ignore_types": [
                    "ping"
                ],
                "examples": [
                    {
                        "name": "Notification signed with an app client secret",
                        "source": "https://developers.intercom.com/docs/references/preview/webhooks/webhook-models",
                        "at": "2026-12-08T03:00:00Z",
                        "secret": "fixture-intercom-signing-secret",
                        "headers": {
                            "X-Hub-Signature": "sha1=652cfb5062c21ce8ca99128bb12edc19e62b2612"
                        },
                        "body": "{\"type\":\"notification_event\",\"topic\":\"company.created\",\"id\":\"fixture-intercom-notification\",\"app_id\":\"workspacefixture\",\"created_at\":1796698800,\"delivery_attempts\":1,\"first_sent_at\":1796698800,\"data\":{\"item\":{\"type\":\"company\",\"id\":\"fixture-company\",\"name\":\"Example Company\"}}}",
                        "expected": {
                            "proof": "signature",
                            "event": "company.created",
                            "id": "fixture-intercom-notification",
                            "account": null
                        }
                    }
                ],
                "types": [
                    {
                        "type": "admin.added_to_workspace",
                        "summary": "An Admin being added to workspace"
                    },
                    {
                        "type": "admin.away_mode_updated",
                        "summary": "Admin away mode updates"
                    },
                    {
                        "type": "admin.activity_log_event.created",
                        "summary": "Run each time a new admin activity log is created"
                    },
                    {
                        "type": "admin.removed_from_workspace",
                        "summary": "An Admin being removed from a workspace"
                    },
                    {
                        "type": "admin.logged_in",
                        "summary": "An Admin logging into a workspace"
                    },
                    {
                        "type": "admin.logged_out",
                        "summary": "An Admin manually logging out of Intercom in the current workspace or when the Admin's session expires after signing in through SAML SSO"
                    },
                    {
                        "type": "article.created",
                        "summary": "Article creations"
                    },
                    {
                        "type": "article.updated",
                        "summary": "Article updates"
                    },
                    {
                        "type": "article.published",
                        "summary": "Article published"
                    },
                    {
                        "type": "article.unpublished",
                        "summary": "Article unpublished"
                    },
                    {
                        "type": "article.deleted",
                        "summary": "Article deletions"
                    },
                    {
                        "type": "audience.created",
                        "summary": "Audience created"
                    },
                    {
                        "type": "audience.updated",
                        "summary": "Audience updated (name, predicates, or role predicates)"
                    },
                    {
                        "type": "audience.deleted",
                        "summary": "Audience deleted"
                    },
                    {
                        "type": "audience.member_added",
                        "summary": "Content added as a member of an audience"
                    },
                    {
                        "type": "audience.member_removed",
                        "summary": "Content removed as a member of an audience"
                    },
                    {
                        "type": "call.started",
                        "summary": "A call has started. Intercom Phone calls only."
                    },
                    {
                        "type": "call.ended",
                        "summary": "A connected call has ended. Not triggered for calls abandoned during routing. Intercom Phone calls only."
                    },
                    {
                        "type": "call.transcription_available",
                        "summary": "A call transcription is available. Intercom Phone calls only."
                    },
                    {
                        "type": "call.recording_available",
                        "summary": "A call recording is available. Intercom Phone calls only."
                    },
                    {
                        "type": "content_import_source.created",
                        "summary": "Content import source created"
                    },
                    {
                        "type": "content_import_source.updated",
                        "summary": "Content import source updated (URL, sync behavior, or status)"
                    },
                    {
                        "type": "content_import_source.deleted",
                        "summary": "Content import source deleted"
                    },
                    {
                        "type": "company.created",
                        "summary": "Company creations"
                    },
                    {
                        "type": "company.deleted",
                        "summary": "Company deletions"
                    },
                    {
                        "type": "company.updated",
                        "summary": "Company being updated"
                    },
                    {
                        "type": "company.contact.attached",
                        "summary": "Company attached to a Contact"
                    },
                    {
                        "type": "company.contact.detached",
                        "summary": "Company detached from a Contact"
                    },
                    {
                        "type": "contact.archived",
                        "summary": "Contacts archived"
                    },
                    {
                        "type": "contact.deleted",
                        "summary": "Contacts deleted"
                    },
                    {
                        "type": "contact.email.updated",
                        "summary": "A Contact email address is updated"
                    },
                    {
                        "type": "contact.lead.added_email",
                        "summary": "An email address is added to a Contact (Lead)"
                    },
                    {
                        "type": "contact.lead.created",
                        "summary": "Contact creations (Lead)"
                    },
                    {
                        "type": "contact.lead.signed_up",
                        "summary": "Contacts converting from Leads to Users"
                    },
                    {
                        "type": "contact.lead.tag.created",
                        "summary": "Contacts being tagged (Lead)"
                    },
                    {
                        "type": "contact.lead.tag.deleted",
                        "summary": "Contacts being untagged (Lead)"
                    },
                    {
                        "type": "contact.lead.updated",
                        "summary": "Contacts being updated (Lead)"
                    },
                    {
                        "type": "contact.merged",
                        "summary": "Contacts being merged (User and Lead)"
                    },
                    {
                        "type": "contact.subscribed",
                        "summary": "Contacts subscribing to email"
                    },
                    {
                        "type": "contact.unarchived",
                        "summary": "Contacts unarchived"
                    },
                    {
                        "type": "contact.unsubscribed",
                        "summary": "Contacts unsubscribing from email"
                    },
                    {
                        "type": "contact.user.created",
                        "summary": "Contact creations (User)"
                    },
                    {
                        "type": "contact.user.tag.created",
                        "summary": "Contacts being tagged (User)"
                    },
                    {
                        "type": "contact.user.tag.deleted",
                        "summary": "Contacts being untagged (User)"
                    },
                    {
                        "type": "contact.user.updated",
                        "summary": "Contact updated (User)"
                    },
                    {
                        "type": "conversation.admin.assigned",
                        "summary": "Admin conversation assignments"
                    },
                    {
                        "type": "conversation.admin.closed",
                        "summary": "Admin conversation closed"
                    },
                    {
                        "type": "conversation.admin.noted",
                        "summary": "Admin conversation notes"
                    },
                    {
                        "type": "conversation.admin.open.assigned",
                        "summary": "Admin open conversation assignments"
                    },
                    {
                        "type": "conversation.admin.opened",
                        "summary": "Admin conversation opens"
                    },
                    {
                        "type": "conversation.admin.replied",
                        "summary": "Admin conversation replies"
                    },
                    {
                        "type": "conversation.admin.replied.translated",
                        "summary": "Admin conversation reply translated"
                    },
                    {
                        "type": "conversation.admin.single.created",
                        "summary": "Admin initiated 1:1 conversations"
                    },
                    {
                        "type": "conversation.admin.snoozed",
                        "summary": "Admin conversation snoozes"
                    },
                    {
                        "type": "conversation.admin.unsnoozed",
                        "summary": "Admin conversation unsnoozes"
                    },
                    {
                        "type": "conversation.operator.replied",
                        "summary": "Fin/Bot replies to a conversation"
                    },
                    {
                        "type": "conversation.deleted",
                        "summary": "Conversation deleted"
                    },
                    {
                        "type": "conversation_part.redacted",
                        "summary": "Conversation parts being deleted"
                    },
                    {
                        "type": "conversation_part.tag.created",
                        "summary": "Conversation parts being tagged"
                    },
                    {
                        "type": "conversation.priority.updated",
                        "summary": "Conversation priority updated"
                    },
                    {
                        "type": "conversation.rating.added",
                        "summary": "Conversations getting a rating"
                    },
                    {
                        "type": "conversation.read",
                        "summary": "Contacts reading conversations (User and Lead)"
                    },
                    {
                        "type": "conversation.user.created",
                        "summary": "Contact initiated conversations (User and Lead)"
                    },
                    {
                        "type": "conversation.user.replied",
                        "summary": "Contact conversation replies (Visitor, Lead and User)"
                    },
                    {
                        "type": "conversation.contact.attached",
                        "summary": "Contact attached to a conversation"
                    },
                    {
                        "type": "conversation.contact.detached",
                        "summary": "Contact detached from a conversation"
                    },
                    {
                        "type": "conversation.company.updated",
                        "summary": "Company association updated on a conversation"
                    },
                    {
                        "type": "content_stat.banner",
                        "summary": "Banner message events: receipt (Banner displayed), goal_success, click, collected_email, reaction"
                    },
                    {
                        "type": "content_stat.carousel",
                        "summary": "Mobile carousel events: receipt (Carousel displayed), goal_success, button_tap, completion, dismissal, permission_grant"
                    },
                    {
                        "type": "content_stat.chat",
                        "summary": "Chat message events: receipt (Chat delivered), goal_success, open, click, collected_email, reply"
                    },
                    {
                        "type": "content_stat.checklist",
                        "summary": "Checklist events: receipt (Checklist shown), goal_success"
                    },
                    {
                        "type": "content_stat.custom_bot",
                        "summary": "Custom Bot events: receipt, goal_success, reply, completion"
                    },
                    {
                        "type": "content_stat.email",
                        "summary": "Email events: receipt (Email sent), goal_success, open, click, reply. Email failure events: hard_bounce, soft_bounce, spam_complaint, unsubscribe"
                    },
                    {
                        "type": "content_stat.news_item",
                        "summary": "News Item events: receipt (News Item displayed), open, click, reaction"
                    },
                    {
                        "type": "content_stat.post",
                        "summary": "Post message events: receipt (Post sent), goal_success, open, click, Reply, reaction"
                    },
                    {
                        "type": "content_stat.push",
                        "summary": "Push message events: receipt (Push sent), goal_success, Open. Push message failure events: push_failure"
                    },
                    {
                        "type": "content_stat.series",
                        "summary": "Series campaign events: receipt, goal_success, series_completion, series_disengagement, series_exit"
                    },
                    {
                        "type": "content_stat.series.webhook",
                        "summary": "Series Webhook events: receipt. Series Webhook failure event: failure"
                    },
                    {
                        "type": "content_stat.sms",
                        "summary": "SMS message events: receipt (SMS sent), goal_success, keyword_reply. Failure stat types include: sms_failure, unsubscribe"
                    },
                    {
                        "type": "content_stat.survey",
                        "summary": "Survey events: receipt (Survey shown), goal_success, answer, click, completion, dismissal"
                    },
                    {
                        "type": "content_stat.tooltip_group",
                        "summary": "Tooltip events: receipt, goal_success"
                    },
                    {
                        "type": "content_stat.tour",
                        "summary": "Product tour events: receipt (Tour shown), goal_success, tour_step_failure, completion"
                    },
                    {
                        "type": "dynamic_content.created",
                        "summary": "Dynamic content creations. Available from API version 2.17."
                    },
                    {
                        "type": "dynamic_content.updated",
                        "summary": "Dynamic content updates. Available from API version 2.17."
                    },
                    {
                        "type": "dynamic_content.deleted",
                        "summary": "Dynamic content deletions. Available from API version 2.17."
                    },
                    {
                        "type": "event.created",
                        "summary": "Events created"
                    },
                    {
                        "type": "api.request.completed",
                        "summary": "Successful v3 API request completed"
                    },
                    {
                        "type": "incident.created",
                        "summary": "Fin detected a new incident"
                    },
                    {
                        "type": "incident.updated",
                        "summary": "A new spike of conversations was grouped into an existing incident"
                    },
                    {
                        "type": "internal_article.created",
                        "summary": "Internal article creations"
                    },
                    {
                        "type": "internal_article.updated",
                        "summary": "Internal article updates"
                    },
                    {
                        "type": "internal_article.deleted",
                        "summary": "Internal article deletions"
                    },
                    {
                        "type": "job.completed",
                        "summary": "Job completed"
                    },
                    {
                        "type": "messenger.deployment_completed",
                        "summary": "A new version of the web Messenger was released"
                    },
                    {
                        "type": "granular.unsubscribe",
                        "summary": "A User unsubscribes from a message subscription type"
                    },
                    {
                        "type": "granular.subscribe",
                        "summary": "A User subscribes from a message subscription type"
                    },
                    {
                        "type": "ticket.created",
                        "summary": "Ticket created"
                    },
                    {
                        "type": "ticket.state.updated",
                        "summary": "Ticket state updated"
                    },
                    {
                        "type": "ticket.note.created",
                        "summary": "Ticket note created"
                    },
                    {
                        "type": "ticket.admin.assigned",
                        "summary": "Ticket admin assigned"
                    },
                    {
                        "type": "ticket.team.assigned",
                        "summary": "Ticket team assigned"
                    },
                    {
                        "type": "ticket.contact.attached",
                        "summary": "Ticket contact attached"
                    },
                    {
                        "type": "ticket.contact.detached",
                        "summary": "Ticket contact detached"
                    },
                    {
                        "type": "ticket.attribute.updated",
                        "summary": "Ticket attribute updated"
                    },
                    {
                        "type": "ticket.admin.replied",
                        "summary": "Ticket admin replied"
                    },
                    {
                        "type": "ticket.admin.replied.translated",
                        "summary": "Ticket admin reply translated"
                    },
                    {
                        "type": "ticket.contact.replied",
                        "summary": "Ticket contact replied"
                    },
                    {
                        "type": "ticket.closed",
                        "summary": "Ticket conversation closed"
                    },
                    {
                        "type": "ticket.rating.provided",
                        "summary": "Ticket getting a rating"
                    },
                    {
                        "type": "ticket.resolved",
                        "summary": "Ticket state transitioned to resolved"
                    },
                    {
                        "type": "ticket.admin.snoozed",
                        "summary": "Ticket admin snoozed"
                    },
                    {
                        "type": "ticket.admin.unsnoozed",
                        "summary": "Ticket admin unsnoozed"
                    },
                    {
                        "type": "visitor.signed_up",
                        "summary": "Contacts converting from Visitors to Users"
                    },
                    {
                        "type": "data_connector.execution.completed",
                        "summary": "Data Connector action execution completed"
                    }
                ]
            }
        },
        "settings": [
            {
                "id": "region",
                "label": "Region",
                "choices": [
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "mcp": "mcp.intercom.com",
                            "api": "api.intercom.io",
                            "app": "app.intercom.com"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "mcp": "mcp.eu.intercom.com",
                            "api": "api.eu.intercom.io",
                            "app": "app.eu.intercom.com"
                        }
                    },
                    {
                        "value": "au",
                        "label": "Australia",
                        "surfaces": [
                            "api",
                            "events"
                        ],
                        "hosts": {
                            "api": "api.au.intercom.io",
                            "app": "app.au.intercom.com"
                        }
                    }
                ],
                "default": "us"
            }
        ],
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Intercom",
                "permissions": "What Intercom's consent page lists: view conversations and add internal notes to them, view contacts and companies, view, create and update articles, view Fin audiences, and use Fin Operator. You act as the teammate who signs in. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://{region.mcp}/mcp"
            },
            "access_token": {
                "type": "secret",
                "label": "Access token",
                "permissions": "The permissions selected for the Intercom app the token belongs to, in the workspace where that app is installed. The token is issued to the teammate who installed the app or last regenerated the token, and it reaches only the conversations that teammate can access.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "In the Developer Hub (app.intercom.com/a/apps/_/developer-hub), open your app, then Configure, then Authentication, and copy the Access Token. Intercom says to treat it like a password and not to give it to a third party."
                    }
                ]
            },
            "app": {
                "type": "oauth",
                "label": "Sign in with your Intercom app",
                "permissions": "The permissions selected on your app's Authentication page in the Developer Hub. They are set on the app, not requested at sign-in. The token reaches only the conversations that the teammate who signs in can access.",
                "authorization_url": "https://{region.app}/oauth",
                "token_url": "https://api.intercom.io/auth/eagle/token",
                "scopes": [],
                "client": {
                    "setup": [
                        "Open your app in the Developer Hub (app.intercom.com/a/apps/_/developer-hub) and go to its Authentication page.",
                        "Tick Use OAuth.",
                        "Under Redirect URLs, add: {redirect_url}",
                        "Select the permissions the agent should have. Include Read one admin or Read admins, which the connection check needs.",
                        "On the app's Basic Information page, copy the client ID and client secret into the boxes below."
                    ]
                }
            },
            "client_secret": {
                "type": "secret",
                "label": "App client secret",
                "permissions": "Used here only to prove a webhook notification came from Intercom. It is the client secret of your Intercom app. Together with the app's client ID, the same secret is what turns a sign-in code into an access token, so keep it as safe as a token.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Client secret",
                        "secret": true,
                        "help": "The client secret on the Basic Information page of the Intercom app whose Webhooks page points here. Intercom signs every notification with it."
                    }
                ]
            }
        },
        "sources": {
            "settings": {
                "read": "2026-11-30",
                "from": [
                    "https://developers.intercom.com/docs/guides/mcp",
                    "https://developers.intercom.com/docs/build-an-integration/learn-more/authentication/setting-up-oauth",
                    "https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis"
                ]
            },
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.intercom.com",
                    "https://www.intercom.com/press",
                    "https://www.intercom.com/legal/trademark-usage",
                    "https://www.intercom.com/legal/terms-and-policies",
                    "https://www.intercom.com/help/en/",
                    "https://developers.intercom.com/docs.md",
                    "https://developers.intercom.com/docs/references/introduction.md",
                    "https://www.intercom.com/pricing",
                    "https://www.intercom.com/changes/en"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.intercom.com/docs/guides/mcp",
                    "https://developers.intercom.com/docs/guides/mcp"
                ]
            },
            "api": {
                "read": "2026-11-28",
                "from": [
                    "https://developers.intercom.com/docs/references/rest-api/api.intercom.io",
                    "https://developers.intercom.com/docs/build-an-integration/learn-more/authentication"
                ]
            },
            "credentials": {
                "read": "2026-11-28",
                "from": [
                    "https://developers.intercom.com/docs/build-an-integration/learn-more/authentication",
                    "https://developers.intercom.com/docs/build-an-integration/learn-more/authentication/oauth-scopes"
                ]
            },
            "app": {
                "read": "2026-11-28",
                "from": [
                    "https://developers.intercom.com/docs/build-an-integration/learn-more/authentication/setting-up-oauth"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "quote": "The `X-Hub-Signature` header value starts with the string",
                "from": [
                    "https://developers.intercom.com/docs/references/preview/webhooks/webhook-models",
                    "https://developers.intercom.com/docs/webhooks/setting-up-webhooks",
                    "https://developers.intercom.com/docs/webhooks",
                    "https://developers.intercom.com/docs/webhooks/webhook-notifications.md"
                ]
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.intercom_scoped_delivery",
                "detail": "Verify a private app with its real HEAD setup probe and a signed event, and confirm workspace admission for an app installed in more than one workspace."
            }
        ]
    }
};
