export default {
    "format": 1,
    "id": "zendesk",
    "name": "Zendesk",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "zendesk.com",
        "categories": [
            "customer-support"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://{subdomain}.zendesk.com/mcp",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://developer.zendesk.com/zendesk/oas.yaml",
                "document_operations": [
                    "ShowCurrentUser"
                ],
                "base_url": "https://{subdomain}.zendesk.com",
                "reads": [
                    "ValidateTrigger"
                ],
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "basic": {
                                "username": "{email}/token",
                                "password": "{api_token}"
                            }
                        }
                    },
                    {
                        "credential": "app"
                    }
                ],
                "check": {
                    "request": "GET /api/v2/users/me",
                    "account": "{user.name}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "requires": "You must be an admin, or an agent in a custom role with permission to create webhooks. Trial accounts are limited to 10 webhooks and 60 invocations per minute. Use the Zendesk account ID included in signed events for account matching.",
                "setup": [
                    "In Zendesk Admin Center, click Apps and integrations in the sidebar, then select Webhooks > Webhooks, and click Create webhook.",
                    "Select Zendesk events, select every event type you want from the dropdown, and click Next. Each webhook has its own signing secret and this connection holds one, so put all the event types on this one webhook.",
                    "Enter a Name, and as the Endpoint URL enter: {events_url}",
                    "Under Authentication, None required is enough. This connection does not look at an API key, basic or bearer credential; it checks each request's signature.",
                    "Click Create webhook. A test sent with Test webhook before this point is signed with Zendesk's static test secret, not the webhook's own, and is refused here.",
                    "Open the new webhook from the Webhooks page. On its details page click Reveal secret and copy the secret into the box below.",
                    "Enter the decimal account ID from an invocation for this Zendesk instance. The captured request in the webhook's invocation attempts includes the account ID. Incoming deliveries are matched using the signed event payload."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "X-Zendesk-Webhook-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{timestamp}{body}",
                    "timestamp": {
                        "value": "{header.X-Zendesk-Webhook-Signature-Timestamp}",
                        "unit": "iso",
                        "tolerance_seconds": "host"
                    }
                },
                "event_type": "{body.type}",
                "event_id": "{body.id}",
                "event_account": "{body.account_id}",
                "field_formats": {
                    "account": "positive_int64_or_string"
                },
                "examples": [
                    {
                        "name": "Ticket assignment signed with the published Node verifier",
                        "source": "https://developer.zendesk.com/documentation/webhooks/verifying/",
                        "at": "2025-01-14T20:28:45Z",
                        "secret": "fixture-zendesk-webhook-secret",
                        "headers": {
                            "X-Zendesk-Webhook-Signature-Timestamp": "2025-01-14T20:28:45Z",
                            "X-Zendesk-Webhook-Signature": "NGC0NRJ/kAY2+xJ3o3rVwUMjO3h+xe0YYIxPXI9ASDQ="
                        },
                        "body": "{\"account_id\":18763612,\"detail\":{\"id\":\"14038\",\"status\":\"OPEN\"},\"event\":{\"current\":\"1263082229389\",\"previous\":null},\"id\":\"fixture-zendesk-event\",\"subject\":\"zen:ticket:14038\",\"time\":\"2025-01-14T20:28:44.096553460Z\",\"type\":\"zen:event-type:ticket.agent_assignment_changed\",\"zendesk_event_version\":\"2022-11-06\"}",
                        "expected": {
                            "proof": "signature",
                            "event": "zen:event-type:ticket.agent_assignment_changed",
                            "id": "fixture-zendesk-event",
                            "account": "18763612"
                        }
                    },
                    {
                        "name": "Messaging metrics event with a quoted Zendesk account ID",
                        "source": "https://developer.zendesk.com/api-reference/webhooks/event-types/live-messaging-metrics-events/",
                        "at": "2025-01-14T20:28:45Z",
                        "secret": "fixture-zendesk-webhook-secret",
                        "headers": {
                            "X-Zendesk-Webhook-Signature-Timestamp": "2025-01-14T20:28:45Z",
                            "X-Zendesk-Webhook-Signature": "IF0Ys2Knz9t/Dr1Gd6Bwd2/kFkdB/MetbuNMxavnAco="
                        },
                        "body": "{\"account_id\":\"2\",\"detail\":{\"account_id\":\"2\",\"metric\":\"active_in_queue\"},\"event\":{\"value\":\"1\"},\"id\":\"fixture-zendesk-metrics-event\",\"subject\":\"zen:messaging_live_metrics:active_in_queue:2:all\",\"time\":\"2025-01-14T20:28:44.096Z\",\"type\":\"zen:event-type:messaging_live_metrics.active_in_queue_all\",\"zendesk_event_version\":\"2022-12-06\"}",
                        "expected": {
                            "proof": "signature",
                            "event": "zen:event-type:messaging_live_metrics.active_in_queue_all",
                            "id": "fixture-zendesk-metrics-event",
                            "account": "2"
                        }
                    }
                ],
                "types": [
                    {
                        "type": "zen:event-type:access_log.created",
                        "summary": "An access log was created."
                    },
                    {
                        "type": "zen:event-type:agent.state_changed",
                        "summary": "An agent's status for a specific channel changed. new_state indicates whether the agent's status is online, offline, or away on a particular channel."
                    },
                    {
                        "type": "zen:event-type:agent.work_item_added",
                        "summary": "A ticket, messaging conversation, or incoming call was assigned to an agent."
                    },
                    {
                        "type": "zen:event-type:agent.work_item_updated",
                        "summary": "A ticket, messaging conversation, or incoming call previously assigned to an agent was updated."
                    },
                    {
                        "type": "zen:event-type:agent.work_item_removed",
                        "summary": "A ticket, messaging conversation, or incoming call previously assigned to an agent was removed."
                    },
                    {
                        "type": "zen:event-type:agent.max_capacity_changed",
                        "summary": "The maximum number of work items per channel that can be assigned to an agent changed."
                    },
                    {
                        "type": "zen:event-type:agent.unified_state_changed",
                        "summary": "An agent's unified or custom status changed."
                    },
                    {
                        "type": "zen:event-type:agent.channel_created",
                        "summary": "An agent gained access to a specific channel."
                    },
                    {
                        "type": "zen:event-type:agent.channel_deleted",
                        "summary": "An agent lost access to a specific channel. This could be the result of role, permission, or account changes."
                    },
                    {
                        "type": "zen:event-type:agent.groups_updated",
                        "summary": "An agent’s group memberships were updated."
                    },
                    {
                        "type": "zen:event-type:article.author_changed",
                        "summary": "A help center article's author was changed."
                    },
                    {
                        "type": "zen:event-type:article.published",
                        "summary": "A help center article was published."
                    },
                    {
                        "type": "zen:event-type:article.subscription_created",
                        "summary": "A help center article subscription was created."
                    },
                    {
                        "type": "zen:event-type:article.unpublished",
                        "summary": "A help center article was unpublished."
                    },
                    {
                        "type": "zen:event-type:article.vote_created",
                        "summary": "A vote was added to a help center article."
                    },
                    {
                        "type": "zen:event-type:article.vote_changed",
                        "summary": "A vote was changed on a help center article."
                    },
                    {
                        "type": "zen:event-type:article.vote_removed",
                        "summary": "A vote was removed from a help center article."
                    },
                    {
                        "type": "zen:event-type:article.comment_created",
                        "summary": "A help center article comment was created."
                    },
                    {
                        "type": "zen:event-type:article.comment_changed",
                        "summary": "A help center article comment was edited."
                    },
                    {
                        "type": "zen:event-type:article.comment_published",
                        "summary": "A help center article comment was published."
                    },
                    {
                        "type": "zen:event-type:article.comment_unpublished",
                        "summary": "A help center article comment was marked as spam, hidden for moderation, or deleted."
                    },
                    {
                        "type": "zen:event-type:community_post.created",
                        "summary": "A community post was created."
                    },
                    {
                        "type": "zen:event-type:community_post.changed",
                        "summary": "A community post was changed."
                    },
                    {
                        "type": "zen:event-type:community_post.published",
                        "summary": "A community post was published."
                    },
                    {
                        "type": "zen:event-type:community_post.unpublished",
                        "summary": "A community post was unpublished."
                    },
                    {
                        "type": "zen:event-type:community_post.subscription_created",
                        "summary": "A user subscribed to a community post."
                    },
                    {
                        "type": "zen:event-type:community_post.vote_created",
                        "summary": "A vote was added to a community post."
                    },
                    {
                        "type": "zen:event-type:community_post.vote_changed",
                        "summary": "A vote was changed on a community post."
                    },
                    {
                        "type": "zen:event-type:community_post.vote_removed",
                        "summary": "A vote was removed from a community post."
                    },
                    {
                        "type": "zen:event-type:community_post.comment_created",
                        "summary": "A community post comment was created."
                    },
                    {
                        "type": "zen:event-type:community_post.comment_changed",
                        "summary": "A community post comment was changed."
                    },
                    {
                        "type": "zen:event-type:community_post.comment_published",
                        "summary": "A community post comment was published."
                    },
                    {
                        "type": "zen:event-type:community_post.comment_unpublished",
                        "summary": "A community post comment was marked as spam, hidden for moderation, or deleted."
                    },
                    {
                        "type": "zen:event-type:community_post.comment_vote_created",
                        "summary": "A vote was added to a community post comment."
                    },
                    {
                        "type": "zen:event-type:community_post.comment_vote_changed",
                        "summary": "A vote was changed on a community post comment."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.active_assigned_all",
                        "summary": "Number of active assigned conversations in total across all groups and via types."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.active_assigned_group",
                        "summary": "Number of active assigned conversations aggregated by group."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.active_assigned_via_type",
                        "summary": "Number of active assigned conversations aggregated by via type."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.active_in_queue_all",
                        "summary": "Number of active in queue conversations in total across all groups and via types."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.active_in_queue_group",
                        "summary": "Number of active in queue conversations aggregated by group."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.active_in_queue_via_type",
                        "summary": "Number of active in queue conversations aggregated by via type."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.inactive_assigned_all",
                        "summary": "Number of inactive assigned conversations in total across all groups and via types."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.inactive_assigned_group",
                        "summary": "Number of inactive assigned conversations aggregated by group."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.inactive_assigned_via_type",
                        "summary": "Number of inactive assigned conversations aggregated by via type."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.inactive_in_queue_all",
                        "summary": "Number of inactive in queue conversations in total across all groups and via types."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.inactive_in_queue_group",
                        "summary": "Number of inactive in queue conversations aggregated by group."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.inactive_in_queue_via_type",
                        "summary": "Number of inactive in queue conversations aggregated by via type."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.average_time_in_queue_all",
                        "summary": "Average time in queue (in seconds) of conversations in across all groups and via types."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.average_time_in_queue_group",
                        "summary": "Average time in queue (in seconds) of conversations aggregated by group."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.average_time_in_queue_via_type",
                        "summary": "Average time in queue (in seconds) of conversations aggregated by via type."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.longest_time_in_queue_all",
                        "summary": "Longest time in queue (in seconds) of conversations across all groups and via types."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.longest_time_in_queue_group",
                        "summary": "Longest time in queue (in seconds) of conversations aggregated by group."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.longest_time_in_queue_via_type",
                        "summary": "Longest time in queue (in seconds) of conversations aggregated by via type."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.average_requester_wait_time_all",
                        "summary": "Average requester wait time (in seconds) of conversations across all groups and via types."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.average_requester_wait_time_group",
                        "summary": "Average requester wait time (in seconds) of conversations aggregated by group."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.average_requester_wait_time_via_type",
                        "summary": "Average requester wait time (in seconds) of conversations aggregated by via type."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.longest_requester_wait_time_all",
                        "summary": "Longest requester wait time (in seconds) of conversations across all groups and via types."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.longest_requester_wait_time_group",
                        "summary": "Longest requester wait time (in seconds) of conversations aggregated by group."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.longest_requester_wait_time_via_type",
                        "summary": "Longest requester wait time (in seconds) of conversations aggregated by via type."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.average_handle_time_all",
                        "summary": "Average handle time (in seconds) of conversations aggregated across all groups and via types."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.average_handle_time_group",
                        "summary": "Average handle time (in seconds) of conversations aggregated by group."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.average_handle_time_via_type",
                        "summary": "Average handle time (in seconds) of conversations aggregated by via type."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.longest_handle_time_all",
                        "summary": "Longest handle time (in seconds) of all conversations aggregated across all groups and via types."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.longest_handle_time_group",
                        "summary": "Longest handle time (in seconds) of conversations aggregated by group."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.longest_handle_time_via_type",
                        "summary": "Longest handle time (in seconds) of conversations aggregated by via type."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.average_concurrency_all",
                        "summary": "Average number of tickets assigned to online agents across all groups and via type."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.average_concurrency_group",
                        "summary": "Average number of tickets assigned to online agents aggregated by group."
                    },
                    {
                        "type": "zen:event-type:messaging_live_metrics.average_concurrency_via_type",
                        "summary": "Average number of tickets assigned to online agents aggregated by via type."
                    },
                    {
                        "type": "zen:event-type:messaging_ticket.message_added",
                        "summary": "A chat message was added by an end user, agent, or trigger."
                    },
                    {
                        "type": "zen:event-type:chat_ticket.member_joined",
                        "summary": "A member joined a chat conversation."
                    },
                    {
                        "type": "zen:event-type:chat_ticket.listening_agents_changed",
                        "summary": "The agents listening to a chat conversation changed."
                    },
                    {
                        "type": "zen:event-type:omnichannel_config.omnichannel_routing_feature_changed",
                        "summary": "Omnichannel routing was turned on or off."
                    },
                    {
                        "type": "zen:event-type:organization.created",
                        "summary": "An organization was created."
                    },
                    {
                        "type": "zen:event-type:organization.custom_field_changed",
                        "summary": "A custom organization field was changed."
                    },
                    {
                        "type": "zen:event-type:organization.deleted",
                        "summary": "An organization was deleted."
                    },
                    {
                        "type": "zen:event-type:organization.external_id_changed",
                        "summary": "An organization's external id changed."
                    },
                    {
                        "type": "zen:event-type:organization.name_changed",
                        "summary": "An organization's name changed."
                    },
                    {
                        "type": "zen:event-type:organization.tags_changed",
                        "summary": "An organization's tags changed."
                    },
                    {
                        "type": "zen:event-type:ticket.agent_assignment_changed",
                        "summary": "A ticket was reassigned to another agent in Zendesk."
                    },
                    {
                        "type": "zen:event-type:ticket.attachment_linked_to_comment",
                        "summary": "An attachment was linked to a ticket comment in Zendesk."
                    },
                    {
                        "type": "zen:event-type:ticket.attachment_redacted_from_comment",
                        "summary": "An attachment was permanently redacted from an existing comment on a ticket."
                    },
                    {
                        "type": "zen:event-type:ticket.brand_changed",
                        "summary": "The brand associated with the ticket changed."
                    },
                    {
                        "type": "zen:event-type:ticket.comment_added",
                        "summary": "A comment was added when creating or updating a ticket."
                    },
                    {
                        "type": "zen:event-type:ticket.comment_made_private",
                        "summary": "A public comment was made private after being converted to an internal note."
                    },
                    {
                        "type": "zen:event-type:ticket.comment_redacted",
                        "summary": "Words or strings were permanently redacted from a ticket comment."
                    },
                    {
                        "type": "zen:event-type:ticket.custom_field_changed",
                        "summary": "The value of a custom ticket field changed."
                    },
                    {
                        "type": "zen:event-type:ticket.custom_status_changed",
                        "summary": "The ticket's custom status changed."
                    },
                    {
                        "type": "zen:event-type:ticket.description_changed",
                        "summary": "The ticket's description changed."
                    },
                    {
                        "type": "zen:event-type:ticket.external_id_changed",
                        "summary": "The external ticket id changed."
                    },
                    {
                        "type": "zen:event-type:ticket.email_ccs_changed",
                        "summary": "Users were added or removed from a ticket."
                    },
                    {
                        "type": "zen:event-type:ticket.followers_changed",
                        "summary": "Followers on a ticket changed."
                    },
                    {
                        "type": "zen:event-type:ticket.form_changed",
                        "summary": "The ticket's form changed."
                    },
                    {
                        "type": "zen:event-type:ticket.group_assignment_changed",
                        "summary": "A ticket was reassigned to another group of agents."
                    },
                    {
                        "type": "zen:event-type:ticket.organization_changed",
                        "summary": "The ticket's organization changed."
                    },
                    {
                        "type": "zen:event-type:ticket.priority_changed",
                        "summary": "A ticket's priority changed."
                    },
                    {
                        "type": "zen:event-type:ticket.problem_link_changed",
                        "summary": "The problem id associated with an incident type ticket changed."
                    },
                    {
                        "type": "zen:event-type:ticket.requester_changed",
                        "summary": "The ticket requester changed."
                    },
                    {
                        "type": "zen:event-type:ticket.status_changed",
                        "summary": "A ticket's status changed."
                    },
                    {
                        "type": "zen:event-type:ticket.subject_changed",
                        "summary": "A ticket's subject changed."
                    },
                    {
                        "type": "zen:event-type:ticket.submitter_changed",
                        "summary": "The submitter of a ticket changed."
                    },
                    {
                        "type": "zen:event-type:ticket.tags_changed",
                        "summary": "A ticket's tags changed."
                    },
                    {
                        "type": "zen:event-type:ticket.task_due_at_changed",
                        "summary": "The due date and time for a task on a ticket changed."
                    },
                    {
                        "type": "zen:event-type:ticket.created",
                        "summary": "A ticket was created."
                    },
                    {
                        "type": "zen:event-type:ticket.marked_as_spam",
                        "summary": "A ticket was marked as spam."
                    },
                    {
                        "type": "zen:event-type:ticket.merged",
                        "summary": "A ticket was merged."
                    },
                    {
                        "type": "zen:event-type:ticket.permanently_deleted",
                        "summary": "A ticket was permanently deleted."
                    },
                    {
                        "type": "zen:event-type:ticket.soft_deleted",
                        "summary": "A ticket was soft deleted."
                    },
                    {
                        "type": "zen:event-type:ticket.type_changed",
                        "summary": "The ticket type changed."
                    },
                    {
                        "type": "zen:event-type:ticket.sla_policy_changed",
                        "summary": "A ticket's SLA policy changed."
                    },
                    {
                        "type": "zen:event-type:ticket.schedule_changed",
                        "summary": "A ticket's schedule changed."
                    },
                    {
                        "type": "zen:event-type:ticket.ola_policy_changed",
                        "summary": "A ticket's operational-level agreements (OLA) policy changed."
                    },
                    {
                        "type": "zen:event-type:ticket.undeleted",
                        "summary": "A previously deleted ticket is restored to its active state."
                    },
                    {
                        "type": "zen:event-type:ticket.csat_requested",
                        "summary": "CSAT was requested for a ticket."
                    },
                    {
                        "type": "zen:event-type:ticket.csat_received",
                        "summary": "CSAT was received for a ticket."
                    },
                    {
                        "type": "zen:event-type:ticket.next_sla_breach_changed",
                        "summary": "Next SLA breach was changed on a ticket."
                    },
                    {
                        "type": "zen:event-type:user.alias_changed",
                        "summary": "A user's alias changed."
                    },
                    {
                        "type": "zen:event-type:user.created",
                        "summary": "A user was created."
                    },
                    {
                        "type": "zen:event-type:user.custom_field_changed",
                        "summary": "A user-created custom field was changed by an agent."
                    },
                    {
                        "type": "zen:event-type:user.custom_role_changed",
                        "summary": "A user's custom role changed."
                    },
                    {
                        "type": "zen:event-type:user.default_group_changed",
                        "summary": "A user's default group changed."
                    },
                    {
                        "type": "zen:event-type:user.details_changed",
                        "summary": "A user's details changed."
                    },
                    {
                        "type": "zen:event-type:user.external_id_changed",
                        "summary": "A user's external id changed."
                    },
                    {
                        "type": "zen:event-type:user.group_membership_created",
                        "summary": "A user was added to a group."
                    },
                    {
                        "type": "zen:event-type:user.group_membership_deleted",
                        "summary": "A user was removed from a group."
                    },
                    {
                        "type": "zen:event-type:user.identity_changed",
                        "summary": "A user's identity changed."
                    },
                    {
                        "type": "zen:event-type:user.identity_created",
                        "summary": "A user's identity was created."
                    },
                    {
                        "type": "zen:event-type:user.identity_deleted",
                        "summary": "A user's identity was deleted."
                    },
                    {
                        "type": "zen:event-type:user.active_changed",
                        "summary": "A user's active status changed."
                    },
                    {
                        "type": "zen:event-type:user.last_login_changed",
                        "summary": "A user's last login time changed. The last login date is updated only if the previous login occurred more than 20 minutes ago."
                    },
                    {
                        "type": "zen:event-type:user.merged",
                        "summary": "A user was merged with another user."
                    },
                    {
                        "type": "zen:event-type:user.name_changed",
                        "summary": "A user's name changed."
                    },
                    {
                        "type": "zen:event-type:user.notes_changed",
                        "summary": "A user's notes changed."
                    },
                    {
                        "type": "zen:event-type:user.only_private_comments_changed",
                        "summary": "A user's ability to create public comments changed. This ability is controlled by the only_private_comments property in the user resource."
                    },
                    {
                        "type": "zen:event-type:user.organization_membership_created",
                        "summary": "A user was added to an organization."
                    },
                    {
                        "type": "zen:event-type:user.organization_membership_deleted",
                        "summary": "A user was removed from an organization."
                    },
                    {
                        "type": "zen:event-type:user.password_changed",
                        "summary": "A user's password changed."
                    },
                    {
                        "type": "zen:event-type:user.photo_changed",
                        "summary": "A user's photo changed."
                    },
                    {
                        "type": "zen:event-type:user.role_changed",
                        "summary": "A user's role changed."
                    },
                    {
                        "type": "zen:event-type:user.separation_cloned",
                        "summary": "A support user separation record was created. The user was copied into another separation: the original user stays in the source separation, and a new user record is created in the destination separation."
                    },
                    {
                        "type": "zen:event-type:user.separation_references_moved",
                        "summary": "The references to a user, such as tickets and comments, were moved to another user in a different separation."
                    },
                    {
                        "type": "zen:event-type:user.separation_updated",
                        "summary": "A user was moved to a different separation, such as from the account to a brand. The user keeps the same id."
                    },
                    {
                        "type": "zen:event-type:user.deleted",
                        "summary": "A user was deleted."
                    },
                    {
                        "type": "zen:event-type:user.suspended_changed",
                        "summary": "A user's suspended status change."
                    },
                    {
                        "type": "zen:event-type:user.tags_changed",
                        "summary": "A user's tags changed."
                    },
                    {
                        "type": "zen:event-type:user.time_zone_changed",
                        "summary": "A user's time zone changed."
                    }
                ],
                "subscribe": {
                    "credential": "api_token",
                    "account_input": "account_id",
                    "account_via_signing_key": true,
                    "request": "POST /api/v2/webhooks",
                    "event_types": [
                        "zen:event-type:ticket.created",
                        "zen:event-type:ticket.agent_assignment_changed"
                    ],
                    "require_events": true,
                    "inputs": [
                        {
                            "id": "name",
                            "label": "Webhook name"
                        },
                        {
                            "id": "account_id",
                            "label": "Zendesk account ID",
                            "pattern": "^[1-9][0-9]*$"
                        }
                    ],
                    "body": {
                        "webhook": {
                            "name": "{name}",
                            "endpoint": "{events_url}",
                            "http_method": "POST",
                            "request_format": "json",
                            "status": "inactive",
                            "subscriptions": "{types}"
                        }
                    },
                    "id": "{webhook.id}",
                    "response_callback_url": "webhook.endpoint",
                    "response_events": "webhook.subscriptions",
                    "secret": {
                        "retrieve": {
                            "request": "GET /api/v2/webhooks/{subscription_id}/signing_secret",
                            "field": "signing_secret.secret",
                            "expect": {
                                "signing_secret.algorithm": "SHA256"
                            }
                        }
                    },
                    "activate": {
                        "request": "PATCH /api/v2/webhooks/{subscription_id}",
                        "request_media_type": "application/merge-patch+json",
                        "body": {
                            "webhook": {
                                "status": "active"
                            }
                        },
                        "create_expect": {
                            "webhook.status": "inactive"
                        },
                        "response_id": "webhook.id",
                        "response_callback_url": "webhook.endpoint",
                        "expect": {
                            "webhook.status": "active"
                        },
                        "confirm": {
                            "request": "GET /api/v2/webhooks/{subscription_id}",
                            "acknowledgement_status": 204
                        }
                    },
                    "unsubscribe": "DELETE /api/v2/webhooks/{subscription_id}",
                    "response_example": {
                        "source": "https://developer.zendesk.com/api-reference/webhooks/webhooks-api/webhooks/#create-webhook",
                        "request_url": "https://example.com/webhooks",
                        "request_events": [
                            "zen:event-type:ticket.created"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://fixture-tenant.zendesk.com/api/v2/webhooks",
                            "settings": {
                                "subdomain": "fixture-tenant"
                            },
                            "inputs": {
                                "name": "New tickets",
                                "account_id": "18763612"
                            },
                            "body": {
                                "webhook": {
                                    "name": "New tickets",
                                    "endpoint": "https://example.com/webhooks",
                                    "http_method": "POST",
                                    "request_format": "json",
                                    "status": "inactive",
                                    "subscriptions": [
                                        "zen:event-type:ticket.created"
                                    ]
                                }
                            }
                        },
                        "body": {
                            "webhook": {
                                "id": "01EJFTSCC78X5V07NPY2MHR00M",
                                "endpoint": "https://example.com/webhooks",
                                "status": "inactive",
                                "subscriptions": [
                                    "zen:event-type:ticket.created"
                                ]
                            }
                        },
                        "secret_retrieval": {
                            "source": "https://developer.zendesk.com/api-reference/webhooks/webhooks-api/webhooks/#show-webhook-signing-secret",
                            "request": {
                                "method": "GET",
                                "url": "https://fixture-tenant.zendesk.com/api/v2/webhooks/01EJFTSCC78X5V07NPY2MHR00M/signing_secret"
                            },
                            "body": {
                                "signing_secret": {
                                    "algorithm": "SHA256",
                                    "secret": "fixture-zendesk-signing-key"
                                }
                            },
                            "secret": "fixture-zendesk-signing-key"
                        },
                        "activation": {
                            "source": "https://developer.zendesk.com/api-reference/webhooks/webhooks-api/webhooks/#patch-webhook",
                            "request": {
                                "method": "PATCH",
                                "url": "https://fixture-tenant.zendesk.com/api/v2/webhooks/01EJFTSCC78X5V07NPY2MHR00M",
                                "headers": {
                                    "Content-Type": "application/merge-patch+json"
                                },
                                "body": {
                                    "webhook": {
                                        "status": "active"
                                    }
                                }
                            },
                            "confirmation": {
                                "source": "https://developer.zendesk.com/api-reference/webhooks/webhooks-api/webhooks/#show-webhook",
                                "request": {
                                    "method": "GET",
                                    "url": "https://fixture-tenant.zendesk.com/api/v2/webhooks/01EJFTSCC78X5V07NPY2MHR00M"
                                },
                                "acknowledgement_status": 204
                            },
                            "body": {
                                "webhook": {
                                    "id": "01EJFTSCC78X5V07NPY2MHR00M",
                                    "endpoint": "https://example.com/webhooks",
                                    "status": "active",
                                    "subscriptions": [
                                        "zen:event-type:ticket.created"
                                    ]
                                }
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://fixture-tenant.zendesk.com/api/v2/webhooks/01EJFTSCC78X5V07NPY2MHR00M"
                        },
                        "cleanup_response": {
                            "source": "https://developer.zendesk.com/api-reference/webhooks/webhooks-api/webhooks/#delete-webhook",
                            "status": 204
                        }
                    }
                }
            }
        },
        "settings": [
            {
                "id": "subdomain",
                "label": "Zendesk subdomain",
                "placeholder": "mondocam",
                "help": "The first part of your Zendesk address. If the address is https://mondocam.zendesk.com, enter mondocam. Use your Zendesk core subdomain, not a host-mapped one.",
                "pattern": "^[A-Za-z0-9-]+$"
            }
        ],
        "credentials": {
            "app": {
                "type": "oauth",
                "label": "Sign in to the Zendesk Support API with OAuth",
                "permissions": "This profile requests the broad read and write scopes as the signed-in Zendesk user in one account. Newer clients use a 30-minute access token and a 30-day refresh token by default. A customer-owned local OAuth client is for that customer's internal integrations. A third-party provider serving Zendesk customers uses its own Zendesk-approved global OAuth client.",
                "authorization_url": "https://{subdomain}.zendesk.com/oauth/authorizations/new",
                "token_url": "https://{subdomain}.zendesk.com/oauth/tokens",
                "scopes": [
                    "read",
                    "write"
                ],
                "client": {
                    "setup": [
                        "For an internal integration, have your organization's Zendesk admin add a Confidential OAuth client in Admin Center under Apps and integrations, APIs, OAuth clients.",
                        "For a third-party integration, use the provider's approved global OAuth client. The provider develops the client in its Zendesk-sponsored developer account and requests global approval from Zendesk through the Marketplace portal. The developer policy applies whether or not the integration is listed on the Marketplace.",
                        "Register {redirect_url} under Redirect URLs. Configure the production callback before submitting a client for global approval.",
                        "Ensure the client allows the read and write scopes this profile requests. Zendesk may restrict the scopes on a global client and returns invalid_scope for a request outside the allowed set.",
                        "Use the client's Identifier and Secret. When saving a new local client, copy the Secret when Zendesk first displays it. That is the only time it is shown in full.",
                        "Clients created on or after April 30, 2026 use expiring access tokens by default. For an older client, the initial authorization request must include expires_in to receive a refresh token."
                    ]
                },
                "refresh": {
                    "rotates": true
                }
            },
            "api_token": {
                "type": "secret",
                "label": "Existing Support API token for internal use",
                "permissions": "Zendesk permits this credential only for an organization's own internal integration during the Support API token phaseout. An API token has no scopes and can be paired with the email address of anyone in the account, including admins. Zendesk deactivates tokens unused for 30 days and will permanently deactivate all remaining tokens on April 30, 2027.",
                "fields": [
                    {
                        "id": "email",
                        "label": "Email address",
                        "placeholder": "jdoe@example.com",
                        "help": "The email address of the Zendesk user the agent acts as. What that user may do is what the agent may do."
                    },
                    {
                        "id": "api_token",
                        "label": "API token",
                        "secret": true,
                        "help": "Use an existing active token from your organization's own Admin Center under Apps and integrations, APIs, API tokens. Zendesk blocked new token creation on October 27, 2026. Accounts created on or after July 28, 2026 cannot use API tokens."
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to the Zendesk MCP server (early access)",
                "permissions": "The tools an admin assigned to this connection under External AI in Admin Center, used as the Zendesk user who signs in, and only if that user is among the people the admin gave access to the connection. Zendesk says the tools can search, read and analyze Zendesk data and can create or update objects such as tickets and triggers. The sign-in asks for the read and write scopes the server names. This sign-in is used on the MCP server only.",
                "discover": "https://{subdomain}.zendesk.com/mcp",
                "client": {
                    "setup": [
                        "The Zendesk MCP server is reached through Zendesk Bridge, which is in an early access program. Join the External AI EAP first.",
                        "In Zendesk Admin Center, click Apps and integrations in the sidebar, then select APIs > OAuth clients, and click Add OAuth client. Enter a Name and leave Scopes empty. Zendesk's article names no Client kind; it has a custom agent use the client's secret, which a Confidential client has.",
                        "Under Redirect URLs enter: {redirect_url}",
                        "Click Save. A Secret field appears; copy its value now, because Zendesk shows it in full only once. Then click Save again.",
                        "In Admin Center, click AI in the sidebar, then select External AI, and click Add connection. Choose Bring your own provider and click Next.",
                        "On the Connection details page, select the OAuth client you created under Authentication, enter a Provider, a Connection name and a Description, and choose who has access. Click Next.",
                        "On the Tools and Zendesk AI agents page, click Add tools and select the tools the agent may use. Click Next, review, and click Save.",
                        "Open the connection's Setup tab and check that the MCP server URL under Tools is https://(your subdomain).zendesk.com/mcp, the address this connection uses.",
                        "Copy the OAuth client's Identifier (the client ID) and Secret into the boxes below."
                    ]
                }
            },
            "signing_secret": {
                "type": "secret",
                "label": "Webhook signing secret",
                "permissions": "Used only to check that an incoming request came from your Zendesk webhook. It gives no access to Zendesk data. Each webhook has its own secret, and Zendesk says to treat it like any other credential.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "help": "Shown on the webhook's details page in Admin Center after you click Reveal secret."
                    }
                ]
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.zendesk_live_signed_delivery",
                "detail": "Verify live Zendesk event subscriptions with the webhook's own signing secret and check whether Zendesk regenerates the signature timestamp on retry. Trigger-defined arbitrary request bodies are a separate setup."
            },
            {
                "surface": "poll",
                "needs": "poll.approved_ticket_change_source",
                "detail": "Zendesk is ending incremental ticket-export access for third-party integrations. Direct customers retain access for internal integrations. Zendesk lists the Tickets API as a migration option, and a replacement with equivalent change tracking remains unverified."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.zendesk_global_client_round_trip",
                "detail": "The SDK supports the documented Support API requests and credential formats for eligible integrations. An externally hosted third-party integration needs its own Zendesk-approved global OAuth client with the production callback and allowed scopes before launch. The production OAuth round trip with an approved client remains unverified."
            }
        ],
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.zendesk.com/company/brand-guidelines/",
                    "https://www.zendesk.com/",
                    "https://developer.zendesk.com/documentation/",
                    "https://www.zendesk.com/company/agreements-and-terms/terms-of-use/"
                ]
            },
            "settings": {
                "read": "2026-11-28",
                "from": [
                    "https://developer.zendesk.com/documentation/authentication/using-oauth-to-authenticate-zendesk-api-requests-in-a-web-app/",
                    "https://support.zendesk.com/hc/en-us/articles/4408845965210-Using-OAuth-authentication-with-your-application"
                ]
            },
            "api": {
                "read": "2026-11-28",
                "from": [
                    "https://developer.zendesk.com/zendesk/oas.yaml",
                    "https://developer.zendesk.com/api-reference/introduction/security-and-auth/",
                    "https://developer.zendesk.com/documentation/authentication/using-oauth-to-authenticate-zendesk-api-requests-in-a-web-app/"
                ]
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.zendesk.com/api-reference/introduction/security-and-auth/",
                    "https://developer.zendesk.com/documentation/authentication/oauth-vs-api-tokens/",
                    "https://developer.zendesk.com/documentation/authentication/oauth-migration/"
                ],
                "quote": "must not use a customer's API credentials, including API tokens or the customer's own OAuth client, to authenticate API calls."
            },
            "app": {
                "read": "2026-12-07",
                "from": [
                    "https://support.zendesk.com/hc/en-us/articles/4408845965210-Using-OAuth-authentication-with-your-application",
                    "https://developer.zendesk.com/api-reference/ticketing/oauth/grant_type_tokens/",
                    "https://developer.zendesk.com/documentation/authentication/oauth-migration/",
                    "https://developer.zendesk.com/documentation/marketplace/building-a-marketplace-app/set-up-a-global-oauth-client/"
                ],
                "quote": "You must request a global OAuth client from Zendesk to create global OAuth tokens."
            },
            "poll": {
                "read": "2026-12-07",
                "quote": "The time must be more than one minute in the past to avoid missing data.",
                "from": [
                    "https://developer.zendesk.com/api-reference/ticketing/ticket-management/incremental_exports/#incremental-ticket-export-cursor-based",
                    "https://developer.zendesk.com/documentation/api-basics/working-with-data/using-the-incremental-export-api/#excluding-system-updated-tickets-time-based-exports",
                    "https://support.zendesk.com/hc/en-us/articles/4408845965210-Using-OAuth-authentication-with-your-application",
                    "https://developer.zendesk.com/api-reference/ticketing/oauth/grant_type_tokens/",
                    "https://support.zendesk.com/hc/en-us/articles/11249701485338-Announcing-end-of-availability-of-Incremental-APIs-for-third-party-developers",
                    "https://developer.zendesk.com/documentation/marketplace/building-a-marketplace-app/incremental-third-party/"
                ]
            },
            "mcp": {
                "read": "2026-11-28",
                "from": [
                    "https://support.zendesk.com/hc/en-us/articles/11400026079130-Connecting-external-AI-agents-to-the-Zendesk-MCP-server-or-Zendesk-AI-agents-EAP"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "quote": "base64(HMACSHA256(TIMESTAMP + BODY))",
                "from": [
                    "https://developer.zendesk.com/api-reference/webhooks/event-types/ticket-events/",
                    "https://developer.zendesk.com/documentation/webhooks/verifying/",
                    "https://developer.zendesk.com/documentation/webhooks/anatomy-of-a-webhook-request.md",
                    "https://developer.zendesk.com/api-reference/webhooks/event-types/webhook-event-types/",
                    "https://developer.zendesk.com/documentation/webhooks/creating-and-monitoring-webhooks.md",
                    "https://support.zendesk.com/hc/en-us/articles/4408839108378-Creating-webhooks-to-interact-with-third-party-systems",
                    "https://developer.zendesk.com/api-reference/webhooks/webhooks-api/webhooks.md",
                    "https://developer.zendesk.com/api-reference/webhooks/event-types/access-log-events.md",
                    "https://developer.zendesk.com/api-reference/webhooks/event-types/agent-availability-events.md",
                    "https://developer.zendesk.com/api-reference/webhooks/event-types/article-events.md",
                    "https://developer.zendesk.com/api-reference/webhooks/event-types/community-events.md",
                    "https://developer.zendesk.com/api-reference/webhooks/event-types/live-messaging-metrics-events.md",
                    "https://developer.zendesk.com/api-reference/webhooks/event-types/messaging-events.md",
                    "https://developer.zendesk.com/api-reference/webhooks/event-types/omnichannel-routing-configuration-events.md",
                    "https://developer.zendesk.com/api-reference/webhooks/event-types/organization-events.md",
                    "https://developer.zendesk.com/api-reference/webhooks/event-types/ticket-events.md",
                    "https://developer.zendesk.com/api-reference/webhooks/event-types/user-events.md"
                ]
            },
            "cli": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.zendesk.com/documentation/apps/getting-started/using-zcli/"
                ]
            }
        }
    }
};
