declare const _default: {
    readonly format: 1;
    readonly id: "zendesk";
    readonly name: "Zendesk";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "zendesk.com";
        readonly categories: readonly ["customer-support"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://{subdomain}.zendesk.com/mcp";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://developer.zendesk.com/zendesk/oas.yaml";
                readonly document_operations: readonly ["ShowCurrentUser"];
                readonly base_url: "https://{subdomain}.zendesk.com";
                readonly reads: readonly ["ValidateTrigger"];
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{email}/token";
                            readonly password: "{api_token}";
                        };
                    };
                }, {
                    readonly credential: "app";
                }];
                readonly check: {
                    readonly request: "GET /api/v2/users/me";
                    readonly account: "{user.name}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly requires: "You must be an admin, or an agent in a custom role with permission to create webhooks. Trial accounts are limited to 10 webhooks and 60 invocations per minute. Use the Zendesk account ID included in signed events for account matching.";
                readonly setup: readonly ["In Zendesk Admin Center, click Apps and integrations in the sidebar, then select Webhooks > Webhooks, and click Create webhook.", "Select Zendesk events, select every event type you want from the dropdown, and click Next. Each webhook has its own signing secret and this connection holds one, so put all the event types on this one webhook.", "Enter a Name, and as the Endpoint URL enter: {events_url}", "Under Authentication, None required is enough. This connection does not look at an API key, basic or bearer credential; it checks each request's signature.", "Click Create webhook. A test sent with Test webhook before this point is signed with Zendesk's static test secret, not the webhook's own, and is refused here.", "Open the new webhook from the Webhooks page. On its details page click Reveal secret and copy the secret into the box below.", "Enter the decimal account ID from an invocation for this Zendesk instance. The captured request in the webhook's invocation attempts includes the account ID. Incoming deliveries are matched using the signed event payload."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "X-Zendesk-Webhook-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{timestamp}{body}";
                    readonly timestamp: {
                        readonly value: "{header.X-Zendesk-Webhook-Signature-Timestamp}";
                        readonly unit: "iso";
                        readonly tolerance_seconds: "host";
                    };
                };
                readonly event_type: "{body.type}";
                readonly event_id: "{body.id}";
                readonly event_account: "{body.account_id}";
                readonly field_formats: {
                    readonly account: "positive_int64_or_string";
                };
                readonly examples: readonly [{
                    readonly name: "Ticket assignment signed with the published Node verifier";
                    readonly source: "https://developer.zendesk.com/documentation/webhooks/verifying/";
                    readonly at: "2025-01-14T20:28:45Z";
                    readonly secret: "fixture-zendesk-webhook-secret";
                    readonly headers: {
                        readonly "X-Zendesk-Webhook-Signature-Timestamp": "2025-01-14T20:28:45Z";
                        readonly "X-Zendesk-Webhook-Signature": "NGC0NRJ/kAY2+xJ3o3rVwUMjO3h+xe0YYIxPXI9ASDQ=";
                    };
                    readonly body: "{\"account_id\":18763612,\"detail\":{\"id\":\"14038\",\"status\":\"OPEN\"},\"event\":{\"current\":\"1263082229389\",\"previous\":null},\"id\":\"fixture-zendesk-event\",\"subject\":\"zen:ticket:14038\",\"time\":\"2025-01-14T20:28:44.096553460Z\",\"type\":\"zen:event-type:ticket.agent_assignment_changed\",\"zendesk_event_version\":\"2022-11-06\"}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "zen:event-type:ticket.agent_assignment_changed";
                        readonly id: "fixture-zendesk-event";
                        readonly account: "18763612";
                    };
                }, {
                    readonly name: "Messaging metrics event with a quoted Zendesk account ID";
                    readonly source: "https://developer.zendesk.com/api-reference/webhooks/event-types/live-messaging-metrics-events/";
                    readonly at: "2025-01-14T20:28:45Z";
                    readonly secret: "fixture-zendesk-webhook-secret";
                    readonly headers: {
                        readonly "X-Zendesk-Webhook-Signature-Timestamp": "2025-01-14T20:28:45Z";
                        readonly "X-Zendesk-Webhook-Signature": "IF0Ys2Knz9t/Dr1Gd6Bwd2/kFkdB/MetbuNMxavnAco=";
                    };
                    readonly body: "{\"account_id\":\"2\",\"detail\":{\"account_id\":\"2\",\"metric\":\"active_in_queue\"},\"event\":{\"value\":\"1\"},\"id\":\"fixture-zendesk-metrics-event\",\"subject\":\"zen:messaging_live_metrics:active_in_queue:2:all\",\"time\":\"2025-01-14T20:28:44.096Z\",\"type\":\"zen:event-type:messaging_live_metrics.active_in_queue_all\",\"zendesk_event_version\":\"2022-12-06\"}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "zen:event-type:messaging_live_metrics.active_in_queue_all";
                        readonly id: "fixture-zendesk-metrics-event";
                        readonly account: "2";
                    };
                }];
                readonly types: readonly [{
                    readonly type: "zen:event-type:access_log.created";
                    readonly summary: "An access log was created.";
                }, {
                    readonly type: "zen:event-type:agent.state_changed";
                    readonly summary: "An agent's status for a specific channel changed. new_state indicates whether the agent's status is online, offline, or away on a particular channel.";
                }, {
                    readonly type: "zen:event-type:agent.work_item_added";
                    readonly summary: "A ticket, messaging conversation, or incoming call was assigned to an agent.";
                }, {
                    readonly type: "zen:event-type:agent.work_item_updated";
                    readonly summary: "A ticket, messaging conversation, or incoming call previously assigned to an agent was updated.";
                }, {
                    readonly type: "zen:event-type:agent.work_item_removed";
                    readonly summary: "A ticket, messaging conversation, or incoming call previously assigned to an agent was removed.";
                }, {
                    readonly type: "zen:event-type:agent.max_capacity_changed";
                    readonly summary: "The maximum number of work items per channel that can be assigned to an agent changed.";
                }, {
                    readonly type: "zen:event-type:agent.unified_state_changed";
                    readonly summary: "An agent's unified or custom status changed.";
                }, {
                    readonly type: "zen:event-type:agent.channel_created";
                    readonly summary: "An agent gained access to a specific channel.";
                }, {
                    readonly type: "zen:event-type:agent.channel_deleted";
                    readonly summary: "An agent lost access to a specific channel. This could be the result of role, permission, or account changes.";
                }, {
                    readonly type: "zen:event-type:agent.groups_updated";
                    readonly summary: "An agent’s group memberships were updated.";
                }, {
                    readonly type: "zen:event-type:article.author_changed";
                    readonly summary: "A help center article's author was changed.";
                }, {
                    readonly type: "zen:event-type:article.published";
                    readonly summary: "A help center article was published.";
                }, {
                    readonly type: "zen:event-type:article.subscription_created";
                    readonly summary: "A help center article subscription was created.";
                }, {
                    readonly type: "zen:event-type:article.unpublished";
                    readonly summary: "A help center article was unpublished.";
                }, {
                    readonly type: "zen:event-type:article.vote_created";
                    readonly summary: "A vote was added to a help center article.";
                }, {
                    readonly type: "zen:event-type:article.vote_changed";
                    readonly summary: "A vote was changed on a help center article.";
                }, {
                    readonly type: "zen:event-type:article.vote_removed";
                    readonly summary: "A vote was removed from a help center article.";
                }, {
                    readonly type: "zen:event-type:article.comment_created";
                    readonly summary: "A help center article comment was created.";
                }, {
                    readonly type: "zen:event-type:article.comment_changed";
                    readonly summary: "A help center article comment was edited.";
                }, {
                    readonly type: "zen:event-type:article.comment_published";
                    readonly summary: "A help center article comment was published.";
                }, {
                    readonly type: "zen:event-type:article.comment_unpublished";
                    readonly summary: "A help center article comment was marked as spam, hidden for moderation, or deleted.";
                }, {
                    readonly type: "zen:event-type:community_post.created";
                    readonly summary: "A community post was created.";
                }, {
                    readonly type: "zen:event-type:community_post.changed";
                    readonly summary: "A community post was changed.";
                }, {
                    readonly type: "zen:event-type:community_post.published";
                    readonly summary: "A community post was published.";
                }, {
                    readonly type: "zen:event-type:community_post.unpublished";
                    readonly summary: "A community post was unpublished.";
                }, {
                    readonly type: "zen:event-type:community_post.subscription_created";
                    readonly summary: "A user subscribed to a community post.";
                }, {
                    readonly type: "zen:event-type:community_post.vote_created";
                    readonly summary: "A vote was added to a community post.";
                }, {
                    readonly type: "zen:event-type:community_post.vote_changed";
                    readonly summary: "A vote was changed on a community post.";
                }, {
                    readonly type: "zen:event-type:community_post.vote_removed";
                    readonly summary: "A vote was removed from a community post.";
                }, {
                    readonly type: "zen:event-type:community_post.comment_created";
                    readonly summary: "A community post comment was created.";
                }, {
                    readonly type: "zen:event-type:community_post.comment_changed";
                    readonly summary: "A community post comment was changed.";
                }, {
                    readonly type: "zen:event-type:community_post.comment_published";
                    readonly summary: "A community post comment was published.";
                }, {
                    readonly type: "zen:event-type:community_post.comment_unpublished";
                    readonly summary: "A community post comment was marked as spam, hidden for moderation, or deleted.";
                }, {
                    readonly type: "zen:event-type:community_post.comment_vote_created";
                    readonly summary: "A vote was added to a community post comment.";
                }, {
                    readonly type: "zen:event-type:community_post.comment_vote_changed";
                    readonly summary: "A vote was changed on a community post comment.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.active_assigned_all";
                    readonly summary: "Number of active assigned conversations in total across all groups and via types.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.active_assigned_group";
                    readonly summary: "Number of active assigned conversations aggregated by group.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.active_assigned_via_type";
                    readonly summary: "Number of active assigned conversations aggregated by via type.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.active_in_queue_all";
                    readonly summary: "Number of active in queue conversations in total across all groups and via types.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.active_in_queue_group";
                    readonly summary: "Number of active in queue conversations aggregated by group.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.active_in_queue_via_type";
                    readonly summary: "Number of active in queue conversations aggregated by via type.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.inactive_assigned_all";
                    readonly summary: "Number of inactive assigned conversations in total across all groups and via types.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.inactive_assigned_group";
                    readonly summary: "Number of inactive assigned conversations aggregated by group.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.inactive_assigned_via_type";
                    readonly summary: "Number of inactive assigned conversations aggregated by via type.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.inactive_in_queue_all";
                    readonly summary: "Number of inactive in queue conversations in total across all groups and via types.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.inactive_in_queue_group";
                    readonly summary: "Number of inactive in queue conversations aggregated by group.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.inactive_in_queue_via_type";
                    readonly summary: "Number of inactive in queue conversations aggregated by via type.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.average_time_in_queue_all";
                    readonly summary: "Average time in queue (in seconds) of conversations in across all groups and via types.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.average_time_in_queue_group";
                    readonly summary: "Average time in queue (in seconds) of conversations aggregated by group.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.average_time_in_queue_via_type";
                    readonly summary: "Average time in queue (in seconds) of conversations aggregated by via type.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.longest_time_in_queue_all";
                    readonly summary: "Longest time in queue (in seconds) of conversations across all groups and via types.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.longest_time_in_queue_group";
                    readonly summary: "Longest time in queue (in seconds) of conversations aggregated by group.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.longest_time_in_queue_via_type";
                    readonly summary: "Longest time in queue (in seconds) of conversations aggregated by via type.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.average_requester_wait_time_all";
                    readonly summary: "Average requester wait time (in seconds) of conversations across all groups and via types.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.average_requester_wait_time_group";
                    readonly summary: "Average requester wait time (in seconds) of conversations aggregated by group.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.average_requester_wait_time_via_type";
                    readonly summary: "Average requester wait time (in seconds) of conversations aggregated by via type.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.longest_requester_wait_time_all";
                    readonly summary: "Longest requester wait time (in seconds) of conversations across all groups and via types.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.longest_requester_wait_time_group";
                    readonly summary: "Longest requester wait time (in seconds) of conversations aggregated by group.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.longest_requester_wait_time_via_type";
                    readonly summary: "Longest requester wait time (in seconds) of conversations aggregated by via type.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.average_handle_time_all";
                    readonly summary: "Average handle time (in seconds) of conversations aggregated across all groups and via types.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.average_handle_time_group";
                    readonly summary: "Average handle time (in seconds) of conversations aggregated by group.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.average_handle_time_via_type";
                    readonly summary: "Average handle time (in seconds) of conversations aggregated by via type.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.longest_handle_time_all";
                    readonly summary: "Longest handle time (in seconds) of all conversations aggregated across all groups and via types.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.longest_handle_time_group";
                    readonly summary: "Longest handle time (in seconds) of conversations aggregated by group.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.longest_handle_time_via_type";
                    readonly summary: "Longest handle time (in seconds) of conversations aggregated by via type.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.average_concurrency_all";
                    readonly summary: "Average number of tickets assigned to online agents across all groups and via type.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.average_concurrency_group";
                    readonly summary: "Average number of tickets assigned to online agents aggregated by group.";
                }, {
                    readonly type: "zen:event-type:messaging_live_metrics.average_concurrency_via_type";
                    readonly summary: "Average number of tickets assigned to online agents aggregated by via type.";
                }, {
                    readonly type: "zen:event-type:messaging_ticket.message_added";
                    readonly summary: "A chat message was added by an end user, agent, or trigger.";
                }, {
                    readonly type: "zen:event-type:chat_ticket.member_joined";
                    readonly summary: "A member joined a chat conversation.";
                }, {
                    readonly type: "zen:event-type:chat_ticket.listening_agents_changed";
                    readonly summary: "The agents listening to a chat conversation changed.";
                }, {
                    readonly type: "zen:event-type:omnichannel_config.omnichannel_routing_feature_changed";
                    readonly summary: "Omnichannel routing was turned on or off.";
                }, {
                    readonly type: "zen:event-type:organization.created";
                    readonly summary: "An organization was created.";
                }, {
                    readonly type: "zen:event-type:organization.custom_field_changed";
                    readonly summary: "A custom organization field was changed.";
                }, {
                    readonly type: "zen:event-type:organization.deleted";
                    readonly summary: "An organization was deleted.";
                }, {
                    readonly type: "zen:event-type:organization.external_id_changed";
                    readonly summary: "An organization's external id changed.";
                }, {
                    readonly type: "zen:event-type:organization.name_changed";
                    readonly summary: "An organization's name changed.";
                }, {
                    readonly type: "zen:event-type:organization.tags_changed";
                    readonly summary: "An organization's tags changed.";
                }, {
                    readonly type: "zen:event-type:ticket.agent_assignment_changed";
                    readonly summary: "A ticket was reassigned to another agent in Zendesk.";
                }, {
                    readonly type: "zen:event-type:ticket.attachment_linked_to_comment";
                    readonly summary: "An attachment was linked to a ticket comment in Zendesk.";
                }, {
                    readonly type: "zen:event-type:ticket.attachment_redacted_from_comment";
                    readonly summary: "An attachment was permanently redacted from an existing comment on a ticket.";
                }, {
                    readonly type: "zen:event-type:ticket.brand_changed";
                    readonly summary: "The brand associated with the ticket changed.";
                }, {
                    readonly type: "zen:event-type:ticket.comment_added";
                    readonly summary: "A comment was added when creating or updating a ticket.";
                }, {
                    readonly type: "zen:event-type:ticket.comment_made_private";
                    readonly summary: "A public comment was made private after being converted to an internal note.";
                }, {
                    readonly type: "zen:event-type:ticket.comment_redacted";
                    readonly summary: "Words or strings were permanently redacted from a ticket comment.";
                }, {
                    readonly type: "zen:event-type:ticket.custom_field_changed";
                    readonly summary: "The value of a custom ticket field changed.";
                }, {
                    readonly type: "zen:event-type:ticket.custom_status_changed";
                    readonly summary: "The ticket's custom status changed.";
                }, {
                    readonly type: "zen:event-type:ticket.description_changed";
                    readonly summary: "The ticket's description changed.";
                }, {
                    readonly type: "zen:event-type:ticket.external_id_changed";
                    readonly summary: "The external ticket id changed.";
                }, {
                    readonly type: "zen:event-type:ticket.email_ccs_changed";
                    readonly summary: "Users were added or removed from a ticket.";
                }, {
                    readonly type: "zen:event-type:ticket.followers_changed";
                    readonly summary: "Followers on a ticket changed.";
                }, {
                    readonly type: "zen:event-type:ticket.form_changed";
                    readonly summary: "The ticket's form changed.";
                }, {
                    readonly type: "zen:event-type:ticket.group_assignment_changed";
                    readonly summary: "A ticket was reassigned to another group of agents.";
                }, {
                    readonly type: "zen:event-type:ticket.organization_changed";
                    readonly summary: "The ticket's organization changed.";
                }, {
                    readonly type: "zen:event-type:ticket.priority_changed";
                    readonly summary: "A ticket's priority changed.";
                }, {
                    readonly type: "zen:event-type:ticket.problem_link_changed";
                    readonly summary: "The problem id associated with an incident type ticket changed.";
                }, {
                    readonly type: "zen:event-type:ticket.requester_changed";
                    readonly summary: "The ticket requester changed.";
                }, {
                    readonly type: "zen:event-type:ticket.status_changed";
                    readonly summary: "A ticket's status changed.";
                }, {
                    readonly type: "zen:event-type:ticket.subject_changed";
                    readonly summary: "A ticket's subject changed.";
                }, {
                    readonly type: "zen:event-type:ticket.submitter_changed";
                    readonly summary: "The submitter of a ticket changed.";
                }, {
                    readonly type: "zen:event-type:ticket.tags_changed";
                    readonly summary: "A ticket's tags changed.";
                }, {
                    readonly type: "zen:event-type:ticket.task_due_at_changed";
                    readonly summary: "The due date and time for a task on a ticket changed.";
                }, {
                    readonly type: "zen:event-type:ticket.created";
                    readonly summary: "A ticket was created.";
                }, {
                    readonly type: "zen:event-type:ticket.marked_as_spam";
                    readonly summary: "A ticket was marked as spam.";
                }, {
                    readonly type: "zen:event-type:ticket.merged";
                    readonly summary: "A ticket was merged.";
                }, {
                    readonly type: "zen:event-type:ticket.permanently_deleted";
                    readonly summary: "A ticket was permanently deleted.";
                }, {
                    readonly type: "zen:event-type:ticket.soft_deleted";
                    readonly summary: "A ticket was soft deleted.";
                }, {
                    readonly type: "zen:event-type:ticket.type_changed";
                    readonly summary: "The ticket type changed.";
                }, {
                    readonly type: "zen:event-type:ticket.sla_policy_changed";
                    readonly summary: "A ticket's SLA policy changed.";
                }, {
                    readonly type: "zen:event-type:ticket.schedule_changed";
                    readonly summary: "A ticket's schedule changed.";
                }, {
                    readonly type: "zen:event-type:ticket.ola_policy_changed";
                    readonly summary: "A ticket's operational-level agreements (OLA) policy changed.";
                }, {
                    readonly type: "zen:event-type:ticket.undeleted";
                    readonly summary: "A previously deleted ticket is restored to its active state.";
                }, {
                    readonly type: "zen:event-type:ticket.csat_requested";
                    readonly summary: "CSAT was requested for a ticket.";
                }, {
                    readonly type: "zen:event-type:ticket.csat_received";
                    readonly summary: "CSAT was received for a ticket.";
                }, {
                    readonly type: "zen:event-type:ticket.next_sla_breach_changed";
                    readonly summary: "Next SLA breach was changed on a ticket.";
                }, {
                    readonly type: "zen:event-type:user.alias_changed";
                    readonly summary: "A user's alias changed.";
                }, {
                    readonly type: "zen:event-type:user.created";
                    readonly summary: "A user was created.";
                }, {
                    readonly type: "zen:event-type:user.custom_field_changed";
                    readonly summary: "A user-created custom field was changed by an agent.";
                }, {
                    readonly type: "zen:event-type:user.custom_role_changed";
                    readonly summary: "A user's custom role changed.";
                }, {
                    readonly type: "zen:event-type:user.default_group_changed";
                    readonly summary: "A user's default group changed.";
                }, {
                    readonly type: "zen:event-type:user.details_changed";
                    readonly summary: "A user's details changed.";
                }, {
                    readonly type: "zen:event-type:user.external_id_changed";
                    readonly summary: "A user's external id changed.";
                }, {
                    readonly type: "zen:event-type:user.group_membership_created";
                    readonly summary: "A user was added to a group.";
                }, {
                    readonly type: "zen:event-type:user.group_membership_deleted";
                    readonly summary: "A user was removed from a group.";
                }, {
                    readonly type: "zen:event-type:user.identity_changed";
                    readonly summary: "A user's identity changed.";
                }, {
                    readonly type: "zen:event-type:user.identity_created";
                    readonly summary: "A user's identity was created.";
                }, {
                    readonly type: "zen:event-type:user.identity_deleted";
                    readonly summary: "A user's identity was deleted.";
                }, {
                    readonly type: "zen:event-type:user.active_changed";
                    readonly summary: "A user's active status changed.";
                }, {
                    readonly type: "zen:event-type:user.last_login_changed";
                    readonly summary: "A user's last login time changed. The last login date is updated only if the previous login occurred more than 20 minutes ago.";
                }, {
                    readonly type: "zen:event-type:user.merged";
                    readonly summary: "A user was merged with another user.";
                }, {
                    readonly type: "zen:event-type:user.name_changed";
                    readonly summary: "A user's name changed.";
                }, {
                    readonly type: "zen:event-type:user.notes_changed";
                    readonly summary: "A user's notes changed.";
                }, {
                    readonly type: "zen:event-type:user.only_private_comments_changed";
                    readonly summary: "A user's ability to create public comments changed. This ability is controlled by the only_private_comments property in the user resource.";
                }, {
                    readonly type: "zen:event-type:user.organization_membership_created";
                    readonly summary: "A user was added to an organization.";
                }, {
                    readonly type: "zen:event-type:user.organization_membership_deleted";
                    readonly summary: "A user was removed from an organization.";
                }, {
                    readonly type: "zen:event-type:user.password_changed";
                    readonly summary: "A user's password changed.";
                }, {
                    readonly type: "zen:event-type:user.photo_changed";
                    readonly summary: "A user's photo changed.";
                }, {
                    readonly type: "zen:event-type:user.role_changed";
                    readonly summary: "A user's role changed.";
                }, {
                    readonly type: "zen:event-type:user.separation_cloned";
                    readonly summary: "A support user separation record was created. The user was copied into another separation: the original user stays in the source separation, and a new user record is created in the destination separation.";
                }, {
                    readonly type: "zen:event-type:user.separation_references_moved";
                    readonly summary: "The references to a user, such as tickets and comments, were moved to another user in a different separation.";
                }, {
                    readonly type: "zen:event-type:user.separation_updated";
                    readonly summary: "A user was moved to a different separation, such as from the account to a brand. The user keeps the same id.";
                }, {
                    readonly type: "zen:event-type:user.deleted";
                    readonly summary: "A user was deleted.";
                }, {
                    readonly type: "zen:event-type:user.suspended_changed";
                    readonly summary: "A user's suspended status change.";
                }, {
                    readonly type: "zen:event-type:user.tags_changed";
                    readonly summary: "A user's tags changed.";
                }, {
                    readonly type: "zen:event-type:user.time_zone_changed";
                    readonly summary: "A user's time zone changed.";
                }];
                readonly subscribe: {
                    readonly credential: "api_token";
                    readonly account_input: "account_id";
                    readonly account_via_signing_key: true;
                    readonly request: "POST /api/v2/webhooks";
                    readonly event_types: readonly ["zen:event-type:ticket.created", "zen:event-type:ticket.agent_assignment_changed"];
                    readonly require_events: true;
                    readonly inputs: readonly [{
                        readonly id: "name";
                        readonly label: "Webhook name";
                    }, {
                        readonly id: "account_id";
                        readonly label: "Zendesk account ID";
                        readonly pattern: "^[1-9][0-9]*$";
                    }];
                    readonly body: {
                        readonly webhook: {
                            readonly name: "{name}";
                            readonly endpoint: "{events_url}";
                            readonly http_method: "POST";
                            readonly request_format: "json";
                            readonly status: "inactive";
                            readonly subscriptions: "{types}";
                        };
                    };
                    readonly id: "{webhook.id}";
                    readonly response_callback_url: "webhook.endpoint";
                    readonly response_events: "webhook.subscriptions";
                    readonly secret: {
                        readonly retrieve: {
                            readonly request: "GET /api/v2/webhooks/{subscription_id}/signing_secret";
                            readonly field: "signing_secret.secret";
                            readonly expect: {
                                readonly "signing_secret.algorithm": "SHA256";
                            };
                        };
                    };
                    readonly activate: {
                        readonly request: "PATCH /api/v2/webhooks/{subscription_id}";
                        readonly request_media_type: "application/merge-patch+json";
                        readonly body: {
                            readonly webhook: {
                                readonly status: "active";
                            };
                        };
                        readonly create_expect: {
                            readonly "webhook.status": "inactive";
                        };
                        readonly response_id: "webhook.id";
                        readonly response_callback_url: "webhook.endpoint";
                        readonly expect: {
                            readonly "webhook.status": "active";
                        };
                        readonly confirm: {
                            readonly request: "GET /api/v2/webhooks/{subscription_id}";
                            readonly acknowledgement_status: 204;
                        };
                    };
                    readonly unsubscribe: "DELETE /api/v2/webhooks/{subscription_id}";
                    readonly response_example: {
                        readonly source: "https://developer.zendesk.com/api-reference/webhooks/webhooks-api/webhooks/#create-webhook";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["zen:event-type:ticket.created"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://fixture-tenant.zendesk.com/api/v2/webhooks";
                            readonly settings: {
                                readonly subdomain: "fixture-tenant";
                            };
                            readonly inputs: {
                                readonly name: "New tickets";
                                readonly account_id: "18763612";
                            };
                            readonly body: {
                                readonly webhook: {
                                    readonly name: "New tickets";
                                    readonly endpoint: "https://example.com/webhooks";
                                    readonly http_method: "POST";
                                    readonly request_format: "json";
                                    readonly status: "inactive";
                                    readonly subscriptions: readonly ["zen:event-type:ticket.created"];
                                };
                            };
                        };
                        readonly body: {
                            readonly webhook: {
                                readonly id: "01EJFTSCC78X5V07NPY2MHR00M";
                                readonly endpoint: "https://example.com/webhooks";
                                readonly status: "inactive";
                                readonly subscriptions: readonly ["zen:event-type:ticket.created"];
                            };
                        };
                        readonly secret_retrieval: {
                            readonly source: "https://developer.zendesk.com/api-reference/webhooks/webhooks-api/webhooks/#show-webhook-signing-secret";
                            readonly request: {
                                readonly method: "GET";
                                readonly url: "https://fixture-tenant.zendesk.com/api/v2/webhooks/01EJFTSCC78X5V07NPY2MHR00M/signing_secret";
                            };
                            readonly body: {
                                readonly signing_secret: {
                                    readonly algorithm: "SHA256";
                                    readonly secret: "fixture-zendesk-signing-key";
                                };
                            };
                            readonly secret: "fixture-zendesk-signing-key";
                        };
                        readonly activation: {
                            readonly source: "https://developer.zendesk.com/api-reference/webhooks/webhooks-api/webhooks/#patch-webhook";
                            readonly request: {
                                readonly method: "PATCH";
                                readonly url: "https://fixture-tenant.zendesk.com/api/v2/webhooks/01EJFTSCC78X5V07NPY2MHR00M";
                                readonly headers: {
                                    readonly "Content-Type": "application/merge-patch+json";
                                };
                                readonly body: {
                                    readonly webhook: {
                                        readonly status: "active";
                                    };
                                };
                            };
                            readonly confirmation: {
                                readonly source: "https://developer.zendesk.com/api-reference/webhooks/webhooks-api/webhooks/#show-webhook";
                                readonly request: {
                                    readonly method: "GET";
                                    readonly url: "https://fixture-tenant.zendesk.com/api/v2/webhooks/01EJFTSCC78X5V07NPY2MHR00M";
                                };
                                readonly acknowledgement_status: 204;
                            };
                            readonly body: {
                                readonly webhook: {
                                    readonly id: "01EJFTSCC78X5V07NPY2MHR00M";
                                    readonly endpoint: "https://example.com/webhooks";
                                    readonly status: "active";
                                    readonly subscriptions: readonly ["zen:event-type:ticket.created"];
                                };
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://fixture-tenant.zendesk.com/api/v2/webhooks/01EJFTSCC78X5V07NPY2MHR00M";
                        };
                        readonly cleanup_response: {
                            readonly source: "https://developer.zendesk.com/api-reference/webhooks/webhooks-api/webhooks/#delete-webhook";
                            readonly status: 204;
                        };
                    };
                };
            };
        };
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "Zendesk subdomain";
            readonly placeholder: "mondocam";
            readonly help: "The first part of your Zendesk address. If the address is https://mondocam.zendesk.com, enter mondocam. Use your Zendesk core subdomain, not a host-mapped one.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
        readonly credentials: {
            readonly app: {
                readonly type: "oauth";
                readonly label: "Sign in to the Zendesk Support API with OAuth";
                readonly permissions: "This profile requests the broad read and write scopes as the signed-in Zendesk user in one account. Newer clients use a 30-minute access token and a 30-day refresh token by default. A customer-owned local OAuth client is for that customer's internal integrations. A third-party provider serving Zendesk customers uses its own Zendesk-approved global OAuth client.";
                readonly authorization_url: "https://{subdomain}.zendesk.com/oauth/authorizations/new";
                readonly token_url: "https://{subdomain}.zendesk.com/oauth/tokens";
                readonly scopes: readonly ["read", "write"];
                readonly client: {
                    readonly setup: readonly ["For an internal integration, have your organization's Zendesk admin add a Confidential OAuth client in Admin Center under Apps and integrations, APIs, OAuth clients.", "For a third-party integration, use the provider's approved global OAuth client. The provider develops the client in its Zendesk-sponsored developer account and requests global approval from Zendesk through the Marketplace portal. The developer policy applies whether or not the integration is listed on the Marketplace.", "Register {redirect_url} under Redirect URLs. Configure the production callback before submitting a client for global approval.", "Ensure the client allows the read and write scopes this profile requests. Zendesk may restrict the scopes on a global client and returns invalid_scope for a request outside the allowed set.", "Use the client's Identifier and Secret. When saving a new local client, copy the Secret when Zendesk first displays it. That is the only time it is shown in full.", "Clients created on or after April 30, 2026 use expiring access tokens by default. For an older client, the initial authorization request must include expires_in to receive a refresh token."];
                };
                readonly refresh: {
                    readonly rotates: true;
                };
            };
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Existing Support API token for internal use";
                readonly permissions: "Zendesk permits this credential only for an organization's own internal integration during the Support API token phaseout. An API token has no scopes and can be paired with the email address of anyone in the account, including admins. Zendesk deactivates tokens unused for 30 days and will permanently deactivate all remaining tokens on April 30, 2027.";
                readonly fields: readonly [{
                    readonly id: "email";
                    readonly label: "Email address";
                    readonly placeholder: "jdoe@example.com";
                    readonly help: "The email address of the Zendesk user the agent acts as. What that user may do is what the agent may do.";
                }, {
                    readonly id: "api_token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "Use an existing active token from your organization's own Admin Center under Apps and integrations, APIs, API tokens. Zendesk blocked new token creation on October 27, 2026. Accounts created on or after July 28, 2026 cannot use API tokens.";
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to the Zendesk MCP server (early access)";
                readonly permissions: "The tools an admin assigned to this connection under External AI in Admin Center, used as the Zendesk user who signs in, and only if that user is among the people the admin gave access to the connection. Zendesk says the tools can search, read and analyze Zendesk data and can create or update objects such as tickets and triggers. The sign-in asks for the read and write scopes the server names. This sign-in is used on the MCP server only.";
                readonly discover: "https://{subdomain}.zendesk.com/mcp";
                readonly client: {
                    readonly setup: readonly ["The Zendesk MCP server is reached through Zendesk Bridge, which is in an early access program. Join the External AI EAP first.", "In Zendesk Admin Center, click Apps and integrations in the sidebar, then select APIs > OAuth clients, and click Add OAuth client. Enter a Name and leave Scopes empty. Zendesk's article names no Client kind; it has a custom agent use the client's secret, which a Confidential client has.", "Under Redirect URLs enter: {redirect_url}", "Click Save. A Secret field appears; copy its value now, because Zendesk shows it in full only once. Then click Save again.", "In Admin Center, click AI in the sidebar, then select External AI, and click Add connection. Choose Bring your own provider and click Next.", "On the Connection details page, select the OAuth client you created under Authentication, enter a Provider, a Connection name and a Description, and choose who has access. Click Next.", "On the Tools and Zendesk AI agents page, click Add tools and select the tools the agent may use. Click Next, review, and click Save.", "Open the connection's Setup tab and check that the MCP server URL under Tools is https://(your subdomain).zendesk.com/mcp, the address this connection uses.", "Copy the OAuth client's Identifier (the client ID) and Secret into the boxes below."];
                };
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Webhook signing secret";
                readonly permissions: "Used only to check that an incoming request came from your Zendesk webhook. It gives no access to Zendesk data. Each webhook has its own secret, and Zendesk says to treat it like any other credential.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly help: "Shown on the webhook's details page in Admin Center after you click Reveal secret.";
                }];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.zendesk_live_signed_delivery";
            readonly detail: "Verify live Zendesk event subscriptions with the webhook's own signing secret and check whether Zendesk regenerates the signature timestamp on retry. Trigger-defined arbitrary request bodies are a separate setup.";
        }, {
            readonly surface: "poll";
            readonly needs: "poll.approved_ticket_change_source";
            readonly detail: "Zendesk is ending incremental ticket-export access for third-party integrations. Direct customers retain access for internal integrations. Zendesk lists the Tickets API as a migration option, and a replacement with equivalent change tracking remains unverified.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.zendesk_global_client_round_trip";
            readonly detail: "The SDK supports the documented Support API requests and credential formats for eligible integrations. An externally hosted third-party integration needs its own Zendesk-approved global OAuth client with the production callback and allowed scopes before launch. The production OAuth round trip with an approved client remains unverified.";
        }];
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.zendesk.com/company/brand-guidelines/", "https://www.zendesk.com/", "https://developer.zendesk.com/documentation/", "https://www.zendesk.com/company/agreements-and-terms/terms-of-use/"];
            };
            readonly settings: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://developer.zendesk.com/documentation/authentication/using-oauth-to-authenticate-zendesk-api-requests-in-a-web-app/", "https://support.zendesk.com/hc/en-us/articles/4408845965210-Using-OAuth-authentication-with-your-application"];
            };
            readonly api: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://developer.zendesk.com/zendesk/oas.yaml", "https://developer.zendesk.com/api-reference/introduction/security-and-auth/", "https://developer.zendesk.com/documentation/authentication/using-oauth-to-authenticate-zendesk-api-requests-in-a-web-app/"];
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.zendesk.com/api-reference/introduction/security-and-auth/", "https://developer.zendesk.com/documentation/authentication/oauth-vs-api-tokens/", "https://developer.zendesk.com/documentation/authentication/oauth-migration/"];
                readonly quote: "must not use a customer's API credentials, including API tokens or the customer's own OAuth client, to authenticate API calls.";
            };
            readonly app: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.zendesk.com/hc/en-us/articles/4408845965210-Using-OAuth-authentication-with-your-application", "https://developer.zendesk.com/api-reference/ticketing/oauth/grant_type_tokens/", "https://developer.zendesk.com/documentation/authentication/oauth-migration/", "https://developer.zendesk.com/documentation/marketplace/building-a-marketplace-app/set-up-a-global-oauth-client/"];
                readonly quote: "You must request a global OAuth client from Zendesk to create global OAuth tokens.";
            };
            readonly poll: {
                readonly read: "2026-12-07";
                readonly quote: "The time must be more than one minute in the past to avoid missing data.";
                readonly from: readonly ["https://developer.zendesk.com/api-reference/ticketing/ticket-management/incremental_exports/#incremental-ticket-export-cursor-based", "https://developer.zendesk.com/documentation/api-basics/working-with-data/using-the-incremental-export-api/#excluding-system-updated-tickets-time-based-exports", "https://support.zendesk.com/hc/en-us/articles/4408845965210-Using-OAuth-authentication-with-your-application", "https://developer.zendesk.com/api-reference/ticketing/oauth/grant_type_tokens/", "https://support.zendesk.com/hc/en-us/articles/11249701485338-Announcing-end-of-availability-of-Incremental-APIs-for-third-party-developers", "https://developer.zendesk.com/documentation/marketplace/building-a-marketplace-app/incremental-third-party/"];
            };
            readonly mcp: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://support.zendesk.com/hc/en-us/articles/11400026079130-Connecting-external-AI-agents-to-the-Zendesk-MCP-server-or-Zendesk-AI-agents-EAP"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly quote: "base64(HMACSHA256(TIMESTAMP + BODY))";
                readonly from: readonly ["https://developer.zendesk.com/api-reference/webhooks/event-types/ticket-events/", "https://developer.zendesk.com/documentation/webhooks/verifying/", "https://developer.zendesk.com/documentation/webhooks/anatomy-of-a-webhook-request.md", "https://developer.zendesk.com/api-reference/webhooks/event-types/webhook-event-types/", "https://developer.zendesk.com/documentation/webhooks/creating-and-monitoring-webhooks.md", "https://support.zendesk.com/hc/en-us/articles/4408839108378-Creating-webhooks-to-interact-with-third-party-systems", "https://developer.zendesk.com/api-reference/webhooks/webhooks-api/webhooks.md", "https://developer.zendesk.com/api-reference/webhooks/event-types/access-log-events.md", "https://developer.zendesk.com/api-reference/webhooks/event-types/agent-availability-events.md", "https://developer.zendesk.com/api-reference/webhooks/event-types/article-events.md", "https://developer.zendesk.com/api-reference/webhooks/event-types/community-events.md", "https://developer.zendesk.com/api-reference/webhooks/event-types/live-messaging-metrics-events.md", "https://developer.zendesk.com/api-reference/webhooks/event-types/messaging-events.md", "https://developer.zendesk.com/api-reference/webhooks/event-types/omnichannel-routing-configuration-events.md", "https://developer.zendesk.com/api-reference/webhooks/event-types/organization-events.md", "https://developer.zendesk.com/api-reference/webhooks/event-types/ticket-events.md", "https://developer.zendesk.com/api-reference/webhooks/event-types/user-events.md"];
            };
            readonly cli: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.zendesk.com/documentation/apps/getting-started/using-zcli/"];
            };
        };
    };
};
export default _default;
