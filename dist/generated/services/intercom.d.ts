declare const _default: {
    readonly format: 1;
    readonly id: "intercom";
    readonly name: "Intercom";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "intercom.com";
        readonly categories: readonly ["customer-support"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://{region.mcp}/mcp";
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
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/intercom/Intercom-OpenAPI/main/descriptions/2.18/api.intercom.io.yaml";
                readonly document_operations: readonly ["identifyAdmin"];
                readonly base_url: "https://{region.api}";
                readonly headers: {
                    readonly "Intercom-Version": "2.18";
                };
                readonly reads: readonly ["PreviewMergeContact"];
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "app";
                }];
                readonly check: {
                    readonly request: "GET /me";
                    readonly account: "{app.name}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "client_secret";
                }];
                readonly requires: "An Intercom app in the Developer Hub of a paid or development workspace, with the permissions each chosen topic lists selected on the app's Authentication page.";
                readonly setup: readonly ["Open your app in the Developer Hub (app.intercom.com/a/apps/_/developer-hub) and, under the Configure menu, select Webhooks.", "Enter this as the endpoint URL: {events_url}", "Choose the topics to receive from the Webhook topics dropdown. If a topic shows a permissions error, select the permission it names on the app's Authentication page.", "Click Save. Notifications then arrive from every workspace where the app is installed.", "On the app's Basic Information page, copy the client secret into the box below."];
                readonly handshake: {
                    readonly when: {
                        readonly method: "HEAD";
                    };
                    readonly respond: {
                        readonly status: 200;
                    };
                };
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "hmac_sha1";
                    readonly encoding: "hex";
                    readonly header: "X-Hub-Signature";
                    readonly header_format: "sha1={signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{body.topic}";
                readonly event_id: "{body.id}";
                readonly ignore_types: readonly ["ping"];
                readonly examples: readonly [{
                    readonly name: "Notification signed with an app client secret";
                    readonly source: "https://developers.intercom.com/docs/references/preview/webhooks/webhook-models";
                    readonly at: "2026-12-08T03:00:00Z";
                    readonly secret: "fixture-intercom-signing-secret";
                    readonly headers: {
                        readonly "X-Hub-Signature": "sha1=652cfb5062c21ce8ca99128bb12edc19e62b2612";
                    };
                    readonly body: "{\"type\":\"notification_event\",\"topic\":\"company.created\",\"id\":\"fixture-intercom-notification\",\"app_id\":\"workspacefixture\",\"created_at\":1796698800,\"delivery_attempts\":1,\"first_sent_at\":1796698800,\"data\":{\"item\":{\"type\":\"company\",\"id\":\"fixture-company\",\"name\":\"Example Company\"}}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "company.created";
                        readonly id: "fixture-intercom-notification";
                        readonly account: null;
                    };
                }];
                readonly types: readonly [{
                    readonly type: "admin.added_to_workspace";
                    readonly summary: "An Admin being added to workspace";
                }, {
                    readonly type: "admin.away_mode_updated";
                    readonly summary: "Admin away mode updates";
                }, {
                    readonly type: "admin.activity_log_event.created";
                    readonly summary: "Run each time a new admin activity log is created";
                }, {
                    readonly type: "admin.removed_from_workspace";
                    readonly summary: "An Admin being removed from a workspace";
                }, {
                    readonly type: "admin.logged_in";
                    readonly summary: "An Admin logging into a workspace";
                }, {
                    readonly type: "admin.logged_out";
                    readonly summary: "An Admin manually logging out of Intercom in the current workspace or when the Admin's session expires after signing in through SAML SSO";
                }, {
                    readonly type: "article.created";
                    readonly summary: "Article creations";
                }, {
                    readonly type: "article.updated";
                    readonly summary: "Article updates";
                }, {
                    readonly type: "article.published";
                    readonly summary: "Article published";
                }, {
                    readonly type: "article.unpublished";
                    readonly summary: "Article unpublished";
                }, {
                    readonly type: "article.deleted";
                    readonly summary: "Article deletions";
                }, {
                    readonly type: "audience.created";
                    readonly summary: "Audience created";
                }, {
                    readonly type: "audience.updated";
                    readonly summary: "Audience updated (name, predicates, or role predicates)";
                }, {
                    readonly type: "audience.deleted";
                    readonly summary: "Audience deleted";
                }, {
                    readonly type: "audience.member_added";
                    readonly summary: "Content added as a member of an audience";
                }, {
                    readonly type: "audience.member_removed";
                    readonly summary: "Content removed as a member of an audience";
                }, {
                    readonly type: "call.started";
                    readonly summary: "A call has started. Intercom Phone calls only.";
                }, {
                    readonly type: "call.ended";
                    readonly summary: "A connected call has ended. Not triggered for calls abandoned during routing. Intercom Phone calls only.";
                }, {
                    readonly type: "call.transcription_available";
                    readonly summary: "A call transcription is available. Intercom Phone calls only.";
                }, {
                    readonly type: "call.recording_available";
                    readonly summary: "A call recording is available. Intercom Phone calls only.";
                }, {
                    readonly type: "content_import_source.created";
                    readonly summary: "Content import source created";
                }, {
                    readonly type: "content_import_source.updated";
                    readonly summary: "Content import source updated (URL, sync behavior, or status)";
                }, {
                    readonly type: "content_import_source.deleted";
                    readonly summary: "Content import source deleted";
                }, {
                    readonly type: "company.created";
                    readonly summary: "Company creations";
                }, {
                    readonly type: "company.deleted";
                    readonly summary: "Company deletions";
                }, {
                    readonly type: "company.updated";
                    readonly summary: "Company being updated";
                }, {
                    readonly type: "company.contact.attached";
                    readonly summary: "Company attached to a Contact";
                }, {
                    readonly type: "company.contact.detached";
                    readonly summary: "Company detached from a Contact";
                }, {
                    readonly type: "contact.archived";
                    readonly summary: "Contacts archived";
                }, {
                    readonly type: "contact.deleted";
                    readonly summary: "Contacts deleted";
                }, {
                    readonly type: "contact.email.updated";
                    readonly summary: "A Contact email address is updated";
                }, {
                    readonly type: "contact.lead.added_email";
                    readonly summary: "An email address is added to a Contact (Lead)";
                }, {
                    readonly type: "contact.lead.created";
                    readonly summary: "Contact creations (Lead)";
                }, {
                    readonly type: "contact.lead.signed_up";
                    readonly summary: "Contacts converting from Leads to Users";
                }, {
                    readonly type: "contact.lead.tag.created";
                    readonly summary: "Contacts being tagged (Lead)";
                }, {
                    readonly type: "contact.lead.tag.deleted";
                    readonly summary: "Contacts being untagged (Lead)";
                }, {
                    readonly type: "contact.lead.updated";
                    readonly summary: "Contacts being updated (Lead)";
                }, {
                    readonly type: "contact.merged";
                    readonly summary: "Contacts being merged (User and Lead)";
                }, {
                    readonly type: "contact.subscribed";
                    readonly summary: "Contacts subscribing to email";
                }, {
                    readonly type: "contact.unarchived";
                    readonly summary: "Contacts unarchived";
                }, {
                    readonly type: "contact.unsubscribed";
                    readonly summary: "Contacts unsubscribing from email";
                }, {
                    readonly type: "contact.user.created";
                    readonly summary: "Contact creations (User)";
                }, {
                    readonly type: "contact.user.tag.created";
                    readonly summary: "Contacts being tagged (User)";
                }, {
                    readonly type: "contact.user.tag.deleted";
                    readonly summary: "Contacts being untagged (User)";
                }, {
                    readonly type: "contact.user.updated";
                    readonly summary: "Contact updated (User)";
                }, {
                    readonly type: "conversation.admin.assigned";
                    readonly summary: "Admin conversation assignments";
                }, {
                    readonly type: "conversation.admin.closed";
                    readonly summary: "Admin conversation closed";
                }, {
                    readonly type: "conversation.admin.noted";
                    readonly summary: "Admin conversation notes";
                }, {
                    readonly type: "conversation.admin.open.assigned";
                    readonly summary: "Admin open conversation assignments";
                }, {
                    readonly type: "conversation.admin.opened";
                    readonly summary: "Admin conversation opens";
                }, {
                    readonly type: "conversation.admin.replied";
                    readonly summary: "Admin conversation replies";
                }, {
                    readonly type: "conversation.admin.replied.translated";
                    readonly summary: "Admin conversation reply translated";
                }, {
                    readonly type: "conversation.admin.single.created";
                    readonly summary: "Admin initiated 1:1 conversations";
                }, {
                    readonly type: "conversation.admin.snoozed";
                    readonly summary: "Admin conversation snoozes";
                }, {
                    readonly type: "conversation.admin.unsnoozed";
                    readonly summary: "Admin conversation unsnoozes";
                }, {
                    readonly type: "conversation.operator.replied";
                    readonly summary: "Fin/Bot replies to a conversation";
                }, {
                    readonly type: "conversation.deleted";
                    readonly summary: "Conversation deleted";
                }, {
                    readonly type: "conversation_part.redacted";
                    readonly summary: "Conversation parts being deleted";
                }, {
                    readonly type: "conversation_part.tag.created";
                    readonly summary: "Conversation parts being tagged";
                }, {
                    readonly type: "conversation.priority.updated";
                    readonly summary: "Conversation priority updated";
                }, {
                    readonly type: "conversation.rating.added";
                    readonly summary: "Conversations getting a rating";
                }, {
                    readonly type: "conversation.read";
                    readonly summary: "Contacts reading conversations (User and Lead)";
                }, {
                    readonly type: "conversation.user.created";
                    readonly summary: "Contact initiated conversations (User and Lead)";
                }, {
                    readonly type: "conversation.user.replied";
                    readonly summary: "Contact conversation replies (Visitor, Lead and User)";
                }, {
                    readonly type: "conversation.contact.attached";
                    readonly summary: "Contact attached to a conversation";
                }, {
                    readonly type: "conversation.contact.detached";
                    readonly summary: "Contact detached from a conversation";
                }, {
                    readonly type: "conversation.company.updated";
                    readonly summary: "Company association updated on a conversation";
                }, {
                    readonly type: "content_stat.banner";
                    readonly summary: "Banner message events: receipt (Banner displayed), goal_success, click, collected_email, reaction";
                }, {
                    readonly type: "content_stat.carousel";
                    readonly summary: "Mobile carousel events: receipt (Carousel displayed), goal_success, button_tap, completion, dismissal, permission_grant";
                }, {
                    readonly type: "content_stat.chat";
                    readonly summary: "Chat message events: receipt (Chat delivered), goal_success, open, click, collected_email, reply";
                }, {
                    readonly type: "content_stat.checklist";
                    readonly summary: "Checklist events: receipt (Checklist shown), goal_success";
                }, {
                    readonly type: "content_stat.custom_bot";
                    readonly summary: "Custom Bot events: receipt, goal_success, reply, completion";
                }, {
                    readonly type: "content_stat.email";
                    readonly summary: "Email events: receipt (Email sent), goal_success, open, click, reply. Email failure events: hard_bounce, soft_bounce, spam_complaint, unsubscribe";
                }, {
                    readonly type: "content_stat.news_item";
                    readonly summary: "News Item events: receipt (News Item displayed), open, click, reaction";
                }, {
                    readonly type: "content_stat.post";
                    readonly summary: "Post message events: receipt (Post sent), goal_success, open, click, Reply, reaction";
                }, {
                    readonly type: "content_stat.push";
                    readonly summary: "Push message events: receipt (Push sent), goal_success, Open. Push message failure events: push_failure";
                }, {
                    readonly type: "content_stat.series";
                    readonly summary: "Series campaign events: receipt, goal_success, series_completion, series_disengagement, series_exit";
                }, {
                    readonly type: "content_stat.series.webhook";
                    readonly summary: "Series Webhook events: receipt. Series Webhook failure event: failure";
                }, {
                    readonly type: "content_stat.sms";
                    readonly summary: "SMS message events: receipt (SMS sent), goal_success, keyword_reply. Failure stat types include: sms_failure, unsubscribe";
                }, {
                    readonly type: "content_stat.survey";
                    readonly summary: "Survey events: receipt (Survey shown), goal_success, answer, click, completion, dismissal";
                }, {
                    readonly type: "content_stat.tooltip_group";
                    readonly summary: "Tooltip events: receipt, goal_success";
                }, {
                    readonly type: "content_stat.tour";
                    readonly summary: "Product tour events: receipt (Tour shown), goal_success, tour_step_failure, completion";
                }, {
                    readonly type: "dynamic_content.created";
                    readonly summary: "Dynamic content creations. Available from API version 2.17.";
                }, {
                    readonly type: "dynamic_content.updated";
                    readonly summary: "Dynamic content updates. Available from API version 2.17.";
                }, {
                    readonly type: "dynamic_content.deleted";
                    readonly summary: "Dynamic content deletions. Available from API version 2.17.";
                }, {
                    readonly type: "event.created";
                    readonly summary: "Events created";
                }, {
                    readonly type: "api.request.completed";
                    readonly summary: "Successful v3 API request completed";
                }, {
                    readonly type: "incident.created";
                    readonly summary: "Fin detected a new incident";
                }, {
                    readonly type: "incident.updated";
                    readonly summary: "A new spike of conversations was grouped into an existing incident";
                }, {
                    readonly type: "internal_article.created";
                    readonly summary: "Internal article creations";
                }, {
                    readonly type: "internal_article.updated";
                    readonly summary: "Internal article updates";
                }, {
                    readonly type: "internal_article.deleted";
                    readonly summary: "Internal article deletions";
                }, {
                    readonly type: "job.completed";
                    readonly summary: "Job completed";
                }, {
                    readonly type: "messenger.deployment_completed";
                    readonly summary: "A new version of the web Messenger was released";
                }, {
                    readonly type: "granular.unsubscribe";
                    readonly summary: "A User unsubscribes from a message subscription type";
                }, {
                    readonly type: "granular.subscribe";
                    readonly summary: "A User subscribes from a message subscription type";
                }, {
                    readonly type: "ticket.created";
                    readonly summary: "Ticket created";
                }, {
                    readonly type: "ticket.state.updated";
                    readonly summary: "Ticket state updated";
                }, {
                    readonly type: "ticket.note.created";
                    readonly summary: "Ticket note created";
                }, {
                    readonly type: "ticket.admin.assigned";
                    readonly summary: "Ticket admin assigned";
                }, {
                    readonly type: "ticket.team.assigned";
                    readonly summary: "Ticket team assigned";
                }, {
                    readonly type: "ticket.contact.attached";
                    readonly summary: "Ticket contact attached";
                }, {
                    readonly type: "ticket.contact.detached";
                    readonly summary: "Ticket contact detached";
                }, {
                    readonly type: "ticket.attribute.updated";
                    readonly summary: "Ticket attribute updated";
                }, {
                    readonly type: "ticket.admin.replied";
                    readonly summary: "Ticket admin replied";
                }, {
                    readonly type: "ticket.admin.replied.translated";
                    readonly summary: "Ticket admin reply translated";
                }, {
                    readonly type: "ticket.contact.replied";
                    readonly summary: "Ticket contact replied";
                }, {
                    readonly type: "ticket.closed";
                    readonly summary: "Ticket conversation closed";
                }, {
                    readonly type: "ticket.rating.provided";
                    readonly summary: "Ticket getting a rating";
                }, {
                    readonly type: "ticket.resolved";
                    readonly summary: "Ticket state transitioned to resolved";
                }, {
                    readonly type: "ticket.admin.snoozed";
                    readonly summary: "Ticket admin snoozed";
                }, {
                    readonly type: "ticket.admin.unsnoozed";
                    readonly summary: "Ticket admin unsnoozed";
                }, {
                    readonly type: "visitor.signed_up";
                    readonly summary: "Contacts converting from Visitors to Users";
                }, {
                    readonly type: "data_connector.execution.completed";
                    readonly summary: "Data Connector action execution completed";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Region";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US";
                readonly hosts: {
                    readonly mcp: "mcp.intercom.com";
                    readonly api: "api.intercom.io";
                    readonly app: "app.intercom.com";
                };
            }, {
                readonly value: "eu";
                readonly label: "EU";
                readonly hosts: {
                    readonly mcp: "mcp.eu.intercom.com";
                    readonly api: "api.eu.intercom.io";
                    readonly app: "app.eu.intercom.com";
                };
            }, {
                readonly value: "au";
                readonly label: "Australia";
                readonly surfaces: readonly ["api", "events"];
                readonly hosts: {
                    readonly api: "api.au.intercom.io";
                    readonly app: "app.au.intercom.com";
                };
            }];
            readonly default: "us";
        }];
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Intercom";
                readonly permissions: "What Intercom's consent page lists: view conversations and add internal notes to them, view contacts and companies, view, create and update articles, view Fin audiences, and use Fin Operator. You act as the teammate who signs in. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://{region.mcp}/mcp";
            };
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Access token";
                readonly permissions: "The permissions selected for the Intercom app the token belongs to, in the workspace where that app is installed. The token is issued to the teammate who installed the app or last regenerated the token, and it reaches only the conversations that teammate can access.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "In the Developer Hub (app.intercom.com/a/apps/_/developer-hub), open your app, then Configure, then Authentication, and copy the Access Token. Intercom says to treat it like a password and not to give it to a third party.";
                }];
            };
            readonly app: {
                readonly type: "oauth";
                readonly label: "Sign in with your Intercom app";
                readonly permissions: "The permissions selected on your app's Authentication page in the Developer Hub. They are set on the app, not requested at sign-in. The token reaches only the conversations that the teammate who signs in can access.";
                readonly authorization_url: "https://{region.app}/oauth";
                readonly token_url: "https://api.intercom.io/auth/eagle/token";
                readonly scopes: readonly [];
                readonly client: {
                    readonly setup: readonly ["Open your app in the Developer Hub (app.intercom.com/a/apps/_/developer-hub) and go to its Authentication page.", "Tick Use OAuth.", "Under Redirect URLs, add: {redirect_url}", "Select the permissions the agent should have. Include Read one admin or Read admins, which the connection check needs.", "On the app's Basic Information page, copy the client ID and client secret into the boxes below."];
                };
            };
            readonly client_secret: {
                readonly type: "secret";
                readonly label: "App client secret";
                readonly permissions: "Used here only to prove a webhook notification came from Intercom. It is the client secret of your Intercom app. Together with the app's client ID, the same secret is what turns a sign-in code into an access token, so keep it as safe as a token.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Client secret";
                    readonly secret: true;
                    readonly help: "The client secret on the Basic Information page of the Intercom app whose Webhooks page points here. Intercom signs every notification with it.";
                }];
            };
        };
        readonly sources: {
            readonly settings: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://developers.intercom.com/docs/guides/mcp", "https://developers.intercom.com/docs/build-an-integration/learn-more/authentication/setting-up-oauth", "https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis"];
            };
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.intercom.com", "https://www.intercom.com/press", "https://www.intercom.com/legal/trademark-usage", "https://www.intercom.com/legal/terms-and-policies", "https://www.intercom.com/help/en/", "https://developers.intercom.com/docs.md", "https://developers.intercom.com/docs/references/introduction.md", "https://www.intercom.com/pricing", "https://www.intercom.com/changes/en"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.intercom.com/docs/guides/mcp", "https://developers.intercom.com/docs/guides/mcp"];
            };
            readonly api: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://developers.intercom.com/docs/references/rest-api/api.intercom.io", "https://developers.intercom.com/docs/build-an-integration/learn-more/authentication"];
            };
            readonly credentials: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://developers.intercom.com/docs/build-an-integration/learn-more/authentication", "https://developers.intercom.com/docs/build-an-integration/learn-more/authentication/oauth-scopes"];
            };
            readonly app: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://developers.intercom.com/docs/build-an-integration/learn-more/authentication/setting-up-oauth"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly quote: "The `X-Hub-Signature` header value starts with the string";
                readonly from: readonly ["https://developers.intercom.com/docs/references/preview/webhooks/webhook-models", "https://developers.intercom.com/docs/webhooks/setting-up-webhooks", "https://developers.intercom.com/docs/webhooks", "https://developers.intercom.com/docs/webhooks/webhook-notifications.md"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.intercom_scoped_delivery";
            readonly detail: "Verify a private app with its real HEAD setup probe and a signed event, and confirm workspace admission for an app installed in more than one workspace.";
        }];
    };
};
export default _default;
