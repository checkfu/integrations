export default {
    "format": 1,
    "id": "slack",
    "name": "Slack",
    "surfaces": {
        "webhook": {
            "setup": "import"
        },
        "channel": {
            "protocol": "catalog",
            "maxReplyCharacters": 4000
        }
    },
    "reference": {
        "domain": "slack.com",
        "categories": [
            "messaging"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.slack.com/mcp",
                "registration": "preregistered",
                "accepts": [
                    {
                        "credential": "app"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/slackapi/slack-api-specs/master/web-api/slack_web_openapi_v2.json",
                "document_base_url": "https://slack.com/api",
                "document_operations": [
                    "conversations_list"
                ],
                "document_omit_query_parameters": [
                    "token"
                ],
                "base_url": "https://slack.com",
                "body": "form",
                "writes": [
                    "apps_permissions_request",
                    "apps_permissions_users_request",
                    "apps_uninstall",
                    "auth_revoke",
                    "dialog_open",
                    "files_remote_share",
                    "oauth_access",
                    "oauth_token",
                    "oauth_v2_access",
                    "rtm_connect",
                    "views_open",
                    "views_publish",
                    "views_push",
                    "views_update",
                    "workflows_stepCompleted",
                    "workflows_stepFailed",
                    "workflows_updateStep"
                ],
                "accepts": [
                    {
                        "credential": "token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    },
                    {
                        "credential": "bot_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    },
                    {
                        "credential": "app"
                    }
                ],
                "refused": [
                    {
                        "status": 200,
                        "where": {
                            "ok": false,
                            "error": [
                                "invalid_auth",
                                "token_expired",
                                "token_revoked",
                                "account_inactive",
                                "not_authed"
                            ]
                        }
                    }
                ],
                "check": {
                    "request": "POST /api/auth.test",
                    "expect": {
                        "ok": true
                    },
                    "account": "{user} in {team}"
                },
                "actions": [
                    {
                        "name": "send_message",
                        "request": "POST /api/chat.postMessage",
                        "summary": "Send a text message to a conversation.",
                        "request_media_type": "application/json",
                        "response_media_type": "application/json",
                        "input": {
                            "channel": {
                                "type": "string",
                                "description": "Conversation ID.",
                                "required": true
                            },
                            "text": {
                                "type": "string",
                                "description": "Message text.",
                                "required": true
                            }
                        }
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "requires": "A Slack app that receives events at an HTTP Request URL, not through Socket Mode, and that is installed with the scope each subscribed event type needs. Slack sends only the events that the people who authorized the app, or its bot user, can see.",
                "setup": [
                    "Open your Slack app's settings at api.slack.com/apps. On Basic Information, copy the Signing Secret into the box below and connect.",
                    "Open Event Subscriptions and switch Enable Events on.",
                    "Enter this address as the Request URL: {events_url}",
                    "Slack posts a challenge to that address straight away and it is answered for you. Wait for the green check mark; if the first attempt timed out, choose Retry.",
                    "Under Subscribe to bot events, or under the workspace events section for events seen by the people who authorized the app, add the event types to receive, and save.",
                    "If an event type needs a scope the app does not have yet, add the scope under OAuth & Permissions and reinstall the app to the workspace."
                ],
                "handshake": {
                    "when": {
                        "method": "POST",
                        "body_field": "challenge",
                        "values": {
                            "{body.type}": "url_verification"
                        }
                    },
                    "verify": true,
                    "respond": {
                        "status": 200,
                        "headers": {
                            "Content-Type": "text/plain"
                        },
                        "body": "{body.challenge}"
                    }
                },
                "by_hand": true,
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-Slack-Signature",
                    "header_format": "v0={signature}",
                    "signed_content": "v0:{timestamp}:{body}",
                    "timestamp": {
                        "value": "{header.X-Slack-Request-Timestamp}",
                        "unit": "s",
                        "tolerance_seconds": 300
                    }
                },
                "body_formats": [
                    "json",
                    "form"
                ],
                "examples": [
                    {
                        "name": "Slack developer guide slash command",
                        "source": "https://docs.slack.dev/authentication/verifying-requests-from-slack/",
                        "at": "2018-07-12T18:36:58Z",
                        "secret": "8f742231b10e8888abcd99yyyzzz85a5",
                        "headers": {
                            "Content-Type": "application/x-www-form-urlencoded",
                            "X-Slack-Request-Timestamp": "1531420618",
                            "X-Slack-Signature": "v0=a2114d57b48eac39b9ad189dd8316235a7b4a8d21a10bd27519666489c69b503"
                        },
                        "body": "token=xyzz0WbapA4vBCDEFasx0q6G&team_id=T1DC2JH3J&team_domain=testteamnow&channel_id=G8PSS9T3V&channel_name=foobar&user_id=U2CERLKJA&user_name=roadrunner&command=%2Fwebhook-collect&text=&response_url=https%3A%2F%2Fhooks.slack.com%2Fcommands%2FT1DC2JH3J%2F397700885554%2F96rGlfmibIGlgcZRskXaIFfN&trigger_id=398738663015.47445629121.803a0bc887a14d10d2c447fce8b6703c",
                        "expected": {
                            "proof": "signature",
                            "event": null,
                            "id": null,
                            "account": null
                        }
                    }
                ],
                "event_type": "{body.event.type}",
                "event_id": "{body.event_id}",
                "types": [
                    {
                        "type": "agent_session_stopped",
                        "summary": "A user clicked the stop button on an agent session."
                    },
                    {
                        "type": "agent_session_title_changed",
                        "summary": "A user changed the title of an agent session."
                    },
                    {
                        "type": "app_context_changed",
                        "summary": "The context changed while an app was visible."
                    },
                    {
                        "type": "app_deleted",
                        "summary": "User has deleted an app."
                    },
                    {
                        "type": "app_home_opened",
                        "summary": "User clicked into your App Home."
                    },
                    {
                        "type": "app_installed",
                        "summary": "User has installed an app."
                    },
                    {
                        "type": "app_mention",
                        "summary": "Subscribe to only the message events that mention your app or bot."
                    },
                    {
                        "type": "app_requested",
                        "summary": "User requested an app."
                    },
                    {
                        "type": "app_uninstalled",
                        "summary": "Your Slack app was uninstalled."
                    },
                    {
                        "type": "app_uninstalled_team",
                        "summary": "User has uninstalled an app."
                    },
                    {
                        "type": "assistant_thread_context_changed",
                        "summary": "The context changed while an AI assistant thread was visible."
                    },
                    {
                        "type": "assistant_thread_started",
                        "summary": "An AI assistant thread was started."
                    },
                    {
                        "type": "call_rejected",
                        "summary": "A call was rejected."
                    },
                    {
                        "type": "channel_created",
                        "summary": "A channel was created."
                    },
                    {
                        "type": "channel_deleted",
                        "summary": "A channel was deleted."
                    },
                    {
                        "type": "channel_history_changed",
                        "summary": "Bulk updates were made to a channel's history."
                    },
                    {
                        "type": "channel_id_changed",
                        "summary": "A channel ID changed."
                    },
                    {
                        "type": "channel_left",
                        "summary": "You left a channel."
                    },
                    {
                        "type": "channel_rename",
                        "summary": "A channel was renamed."
                    },
                    {
                        "type": "channel_shared",
                        "summary": "A channel has been shared with an external workspace."
                    },
                    {
                        "type": "channel_unshared",
                        "summary": "A channel has been unshared with an external workspace."
                    },
                    {
                        "type": "dnd_updated",
                        "summary": "Do not Disturb settings changed for the current user."
                    },
                    {
                        "type": "dnd_updated_user",
                        "summary": "Do not Disturb settings changed for a member."
                    },
                    {
                        "type": "email_domain_changed",
                        "summary": "The workspace email domain has changed."
                    },
                    {
                        "type": "emoji_changed",
                        "summary": "A custom emoji has been added or changed."
                    },
                    {
                        "type": "entity_comments_requested",
                        "summary": "This event is sent to your app when a user opens the comments tab of a Work Object flexpane, refreshes the comments, or requests the next page of comments."
                    },
                    {
                        "type": "entity_details_requested",
                        "summary": "This event is sent to your app when a user clicks on a Work Object unfurl or refreshes the flexpane."
                    },
                    {
                        "type": "file_change",
                        "summary": "A file was changed."
                    },
                    {
                        "type": "file_comment_deleted",
                        "summary": "A file comment was deleted."
                    },
                    {
                        "type": "file_created",
                        "summary": "A file was created."
                    },
                    {
                        "type": "file_deleted",
                        "summary": "A file was deleted."
                    },
                    {
                        "type": "file_public",
                        "summary": "A file was made public."
                    },
                    {
                        "type": "file_shared",
                        "summary": "A file was shared."
                    },
                    {
                        "type": "file_unshared",
                        "summary": "A file was unshared."
                    },
                    {
                        "type": "function_executed",
                        "summary": "Your app function is executed as a step in a workflow."
                    },
                    {
                        "type": "grid_migration_finished",
                        "summary": "An enterprise org migration has finished on this workspace."
                    },
                    {
                        "type": "grid_migration_started",
                        "summary": "An enterprise org migration has started on this workspace."
                    },
                    {
                        "type": "group_close",
                        "summary": "You closed a private channel."
                    },
                    {
                        "type": "group_deleted",
                        "summary": "A private channel was deleted."
                    },
                    {
                        "type": "group_history_changed",
                        "summary": "Bulk updates were made to a private channel's history."
                    },
                    {
                        "type": "group_left",
                        "summary": "You left a private channel."
                    },
                    {
                        "type": "group_open",
                        "summary": "You created a group DM."
                    },
                    {
                        "type": "group_rename",
                        "summary": "A private channel was renamed."
                    },
                    {
                        "type": "im_close",
                        "summary": "You closed a DM."
                    },
                    {
                        "type": "im_created",
                        "summary": "A DM was created."
                    },
                    {
                        "type": "im_history_changed",
                        "summary": "Bulk updates were made to a DM's history."
                    },
                    {
                        "type": "im_open",
                        "summary": "You opened a DM."
                    },
                    {
                        "type": "invite_requested",
                        "summary": "User requested an invite."
                    },
                    {
                        "type": "link_shared",
                        "summary": "A message was posted containing one or more links relevant to your application."
                    },
                    {
                        "type": "member_joined_channel",
                        "summary": "A user joined a public channel, private channel or MPDM."
                    },
                    {
                        "type": "member_left_channel",
                        "summary": "A user left a public or private channel."
                    },
                    {
                        "type": "message",
                        "summary": "A message was sent to a channel. It arrives with this type whichever of the subscriptions message.app_home, message.channels, message.groups, message.im, message.mpim, message.session brought it; channel_type says where it was posted."
                    },
                    {
                        "type": "message_metadata_deleted",
                        "summary": "Message metadata was deleted."
                    },
                    {
                        "type": "message_metadata_posted",
                        "summary": "Message metadata was posted."
                    },
                    {
                        "type": "message_metadata_updated",
                        "summary": "Message metadata was updated."
                    },
                    {
                        "type": "pin_added",
                        "summary": "A pin was added to a channel."
                    },
                    {
                        "type": "pin_removed",
                        "summary": "A pin was removed from a channel."
                    },
                    {
                        "type": "reaction_added",
                        "summary": "A member has added an emoji reaction to an item."
                    },
                    {
                        "type": "reaction_removed",
                        "summary": "A member removed an emoji reaction."
                    },
                    {
                        "type": "shared_channel_invite_accepted",
                        "summary": "A shared channel invited was accepted."
                    },
                    {
                        "type": "shared_channel_invite_approved",
                        "summary": "A shared channel invited was approved."
                    },
                    {
                        "type": "shared_channel_invite_declined",
                        "summary": "A shared channel invited was declined."
                    },
                    {
                        "type": "shared_channel_invite_received",
                        "summary": "A shared channel invited was sent to a Slack user."
                    },
                    {
                        "type": "shared_channel_invite_requested",
                        "summary": "A shared channel invited was requested."
                    },
                    {
                        "type": "star_added",
                        "summary": "A member has saved an item for later or starred an item."
                    },
                    {
                        "type": "star_removed",
                        "summary": "A member has removed an item saved for later or starred an item."
                    },
                    {
                        "type": "subteam_created",
                        "summary": "A User Group has been added to the workspace."
                    },
                    {
                        "type": "subteam_members_changed",
                        "summary": "The membership of an existing User Group has changed."
                    },
                    {
                        "type": "subteam_self_added",
                        "summary": "You have been added to a User Group."
                    },
                    {
                        "type": "subteam_self_removed",
                        "summary": "You have been removed from a User Group."
                    },
                    {
                        "type": "subteam_updated",
                        "summary": "An existing User Group has been updated or its members changed."
                    },
                    {
                        "type": "team_access_granted",
                        "summary": "Access to a set of teams was granted to your org app."
                    },
                    {
                        "type": "team_access_revoked",
                        "summary": "Access to a set of teams was revoked from your org app."
                    },
                    {
                        "type": "team_domain_change",
                        "summary": "The workspace domain has changed."
                    },
                    {
                        "type": "team_join",
                        "summary": "A new member has joined."
                    },
                    {
                        "type": "team_rename",
                        "summary": "The workspace name has changed."
                    },
                    {
                        "type": "tokens_revoked",
                        "summary": "API tokens for your app were revoked."
                    },
                    {
                        "type": "user_change",
                        "summary": "A member's data has changed."
                    },
                    {
                        "type": "user_connection",
                        "summary": "A member's user connection status change requested."
                    },
                    {
                        "type": "user_guest_status_changed",
                        "summary": "A user's guest status changed."
                    },
                    {
                        "type": "user_huddle_changed",
                        "summary": "A user's huddle status has changed."
                    },
                    {
                        "type": "user_profile_changed",
                        "summary": "A user's profile has changed."
                    },
                    {
                        "type": "user_status_changed",
                        "summary": "A user's status has changed."
                    }
                ]
            },
            "channel": {
                "route": "{body.team_id}",
                "credential_check": {
                    "team": "team_id",
                    "bot_user": "user_id",
                    "required": [
                        "bot_id"
                    ],
                    "when": {
                        "ok": true
                    },
                    "when_present": {
                        "enterprise_id": null
                    }
                },
                "messages": [
                    {
                        "event": "message",
                        "when": {
                            "{body.type}": "event_callback",
                            "{body.event.channel_type}": "im"
                        },
                        "kind": "direct",
                        "space": "{body.event.channel}",
                        "thread": [
                            "{body.event.thread_ts}"
                        ],
                        "id": "{body.event.channel}:{body.event.ts}",
                        "sender": "{body.event.user}",
                        "text": "{body.event.text}",
                        "admission": {
                            "application": "api_app_id",
                            "message": "event.ts",
                            "parent": "event.thread_ts",
                            "account_fields": [
                                "context_team_id"
                            ],
                            "when": {
                                "is_ext_shared_channel": false
                            },
                            "when_present": {
                                "context_enterprise_id": null,
                                "enterprise_id": null,
                                "event.bot_id": null,
                                "event.bot_profile": null,
                                "event.subtype": null
                            },
                            "installation": {
                                "items": "authorizations",
                                "team": "team_id",
                                "bot_user": "user_id",
                                "when": {
                                    "is_bot": true,
                                    "is_enterprise_install": false
                                },
                                "when_present": {
                                    "enterprise_id": null
                                }
                            }
                        },
                        "files": {
                            "items": "event.files",
                            "id": "id",
                            "name": "name",
                            "media_type": "mimetype",
                            "size": "size",
                            "url": [
                                "url_private_download",
                                "url_private"
                            ],
                            "base_url": "https://files.slack.com/files-pri/",
                            "credential": "bot_token",
                            "scopes": [
                                "files:read"
                            ],
                            "when": {
                                "mode": "hosted",
                                "is_external": false
                            },
                            "skip_when": {
                                "filetype": "remote",
                                "file_access": "check_file_info"
                            },
                            "skip_delivery_when": {
                                "is_ext_shared_channel": true
                            }
                        },
                        "skip_if": [
                            "{body.event.bot_id}",
                            "{body.event.subtype}"
                        ]
                    },
                    {
                        "event": "app_mention",
                        "when": {
                            "{body.type}": "event_callback"
                        },
                        "kind": "shared",
                        "space": "{body.event.channel}",
                        "thread": [
                            "{body.event.thread_ts}",
                            "{body.event.ts}"
                        ],
                        "id": "{body.event.channel}:{body.event.ts}",
                        "sender": "{body.event.user}",
                        "text": "{body.event.text}",
                        "skip_if": [
                            "{body.event.bot_id}"
                        ]
                    }
                ],
                "reply": {
                    "credential": "bot_token",
                    "request": "POST /api/chat.postMessage",
                    "body": {
                        "channel": "{address.space}",
                        "thread_ts": "{address.thread}",
                        "text": "{text}",
                        "mrkdwn": false,
                        "unfurl_links": false,
                        "unfurl_media": false
                    },
                    "expect": {
                        "ok": true
                    },
                    "id": "{body.ts}",
                    "error": "{body.error}"
                }
            }
        },
        "gaps": [
            {
                "surface": "settings",
                "needs": "settings.choices",
                "detail": "GovSlack runs on slack-gov.com and has no MCP server or Real-time Search API, which a choice of Slack or GovSlack could express. It is left out because Slack's GovSlack page gives only https://slack-gov.com/oauth/v2/authorize and says to call API endpoints on slack-gov.com, and does not say that the user-token authorization address (/oauth/v2_user/authorize) or its token method the entry uses is served there, so an option would rest on a host swap the pages do not state."
            }
        ],
        "credentials": {
            "app": {
                "type": "oauth",
                "label": "Sign in with your Slack app",
                "permissions": "Acts as the person who signs in: it sees the channels, conversations, users and files that person can see, and what it writes appears as written by them. It is limited to the scopes listed in the setup steps: searching messages, files, users and channels; reading channel, group and direct message history; sending messages; listing and creating conversations and listing their members; adding and reading reactions; reading and writing canvases and lists; reading and uploading files; reading user profiles and email addresses; listing custom emoji. The same pass works on the MCP server and on the Web API, where it can call only the methods those scopes cover. A workspace admin can approve and manage the app's use of MCP.",
                "authorization_url": "https://slack.com/oauth/v2_user/authorize",
                "token_url": "https://slack.com/api/oauth.v2.user.access",
                "scopes": [
                    "canvases:read",
                    "canvases:write",
                    "channels:history",
                    "channels:read",
                    "channels:write",
                    "chat:write",
                    "emoji:read",
                    "files:read",
                    "files:write",
                    "groups:history",
                    "groups:read",
                    "groups:write",
                    "im:history",
                    "im:read",
                    "im:write",
                    "lists:read",
                    "lists:write",
                    "mpim:history",
                    "mpim:read",
                    "mpim:write",
                    "reactions:read",
                    "reactions:write",
                    "search:read.files",
                    "search:read.im",
                    "search:read.mpim",
                    "search:read.private",
                    "search:read.public",
                    "search:read.users",
                    "users:read",
                    "users:read.email"
                ],
                "scope_separator": ",",
                "client": {
                    "setup": [
                        "Create a Slack app at api.slack.com/apps, or open one you already have. Slack lets only internal apps and apps published in the Slack Marketplace use its MCP server.",
                        "In the app's settings, open Agents in the sidebar and switch on Slack Model Context Protocol (MCP) Server.",
                        "Open OAuth & Permissions and, under Redirect URLs, add this address and save: {redirect_url}",
                        "On the same page, under Scopes, add these as user scopes: canvases:read, canvases:write, channels:history, channels:read, channels:write, chat:write, emoji:read, files:read, files:write, groups:history, groups:read, groups:write, im:history, im:read, im:write, lists:read, lists:write, mpim:history, mpim:read, mpim:write, reactions:read, reactions:write, search:read.files, search:read.im, search:read.mpim, search:read.private, search:read.public, search:read.users, users:read, users:read.email.",
                        "Open Basic Information and, under App Credentials, copy the Client ID and Client Secret into the boxes below."
                    ]
                },
                "refresh": {
                    "rotates": true
                }
            },
            "token": {
                "type": "secret",
                "label": "Bot or user token",
                "permissions": "Whatever scopes were added to the Slack app before it was installed, and nothing else. A bot token (it starts with xoxb-) acts as the app's bot, not as a person, and is not tied to the person who installed the app. A user token (it starts with xoxp-) acts as the person who installed the app: it sees the channels, conversations, users and reactions they can see, and what it writes appears as written by them. This token works on the Web API only.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Bot or user token",
                        "secret": true,
                        "placeholder": "xoxb-...",
                        "pattern": "^xox[bp]-.+",
                        "help": "In your Slack app's settings at api.slack.com/apps, open OAuth & Permissions, add the scopes the agent needs under Scopes (Bot Token Scopes for a bot token), choose Install to Workspace, then copy the access token shown under OAuth Tokens. Leave token rotation off: with it on, tokens expire every 12 hours, and it cannot be switched off again."
                    }
                ]
            },
            "bot_token": {
                "type": "secret",
                "label": "Slack bot token",
                "permissions": "Add the chat:write bot scope to reply and files:read only if receiving hosted files.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Bot token",
                        "secret": true,
                        "placeholder": "xoxb-...",
                        "pattern": "^xoxb-.+",
                        "help": "Use the Bot User OAuth Token from OAuth & Permissions for the same Slack app and workspace as the event binding."
                    }
                ]
            },
            "signing_secret": {
                "type": "secret",
                "label": "Signing secret",
                "permissions": "Proves a request came from Slack. Grants no access to Slack.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "help": "Shown on the Basic Information page of your Slack app's settings at api.slack.com/apps."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://slack.com/media-kit",
                    "https://slack.com",
                    "https://docs.slack.dev/index.md"
                ]
            },
            "mcp": {
                "read": "2026-11-28",
                "from": [
                    "https://docs.slack.dev/ai/slack-mcp-server",
                    "https://mcp.slack.com/.well-known/oauth-protected-resource",
                    "https://mcp.slack.com/.well-known/oauth-authorization-server",
                    "https://docs.slack.dev/ai/slack-mcp-server/developing"
                ]
            },
            "app": {
                "read": "2026-11-28",
                "from": [
                    "https://docs.slack.dev/authentication/installing-with-oauth",
                    "https://docs.slack.dev/reference/methods/oauth.v2.user.access",
                    "https://docs.slack.dev/authentication/tokens",
                    "https://docs.slack.dev/apis/web-api",
                    "https://docs.slack.dev/authentication/using-token-rotation",
                    "https://mcp.slack.com/.well-known/oauth-authorization-server",
                    "https://docs.slack.dev/authentication/using-pkce"
                ]
            },
            "token": {
                "read": "2026-11-28",
                "from": [
                    "https://docs.slack.dev/authentication/tokens",
                    "https://docs.slack.dev/authentication/using-token-rotation",
                    "https://docs.slack.dev/app-management/quickstart-app-settings"
                ]
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://raw.githubusercontent.com/slackapi/slack-api-specs/master/web-api/slack_web_openapi_v2.json",
                    "https://slack.com/api/METHOD",
                    "https://docs.slack.dev/apis/web-api",
                    "https://docs.slack.dev/reference/methods/auth.test",
                    "https://docs.slack.dev/reference/methods/chat.postMessage/",
                    "https://docs.slack.dev/apis/web-api/rate-limits",
                    "https://docs.slack.dev/app-management/quickstart-app-settings"
                ]
            },
            "channel": {
                "read": "2026-12-07",
                "from": [
                    "https://raw.githubusercontent.com/slackapi/slack-api-specs/master/web-api/slack_web_openapi_v2.json",
                    "https://raw.githubusercontent.com/slackapi/slack-api-specs/master/events-api/slack_events_api_async_v1.json",
                    "https://docs.slack.dev/reference/events/message.im",
                    "https://docs.slack.dev/reference/events/app_mention",
                    "https://docs.slack.dev/reference/events/message",
                    "https://docs.slack.dev/reference/events/message/message_replied",
                    "https://docs.slack.dev/reference/events/message/bot_message",
                    "https://docs.slack.dev/reference/methods/chat.postMessage/",
                    "https://docs.slack.dev/reference/events/message/file_share/",
                    "https://docs.slack.dev/messaging/working-with-files/#downloading-files",
                    "https://docs.slack.dev/reference/scopes/files.read/",
                    "https://docs.slack.dev/apis/events-api/#callback-field-overview",
                    "https://docs.slack.dev/reference/methods/auth.test/"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.slack.dev/authentication/verifying-requests-from-slack",
                    "https://docs.slack.dev/apis/events-api/using-http-request-urls",
                    "https://docs.slack.dev/reference/events/url_verification.md",
                    "https://docs.slack.dev/apis/events-api",
                    "https://docs.slack.dev/reference/events/app_rate_limited.md",
                    "https://docs.slack.dev/app-management/quickstart-app-settings",
                    "https://docs.slack.dev/reference/events/message.channels.md",
                    "https://docs.slack.dev/reference/events.md",
                    "https://docs.slack.dev/reference/app-manifest.md",
                    "https://docs.slack.dev/reference/methods/apps.manifest.update.md"
                ]
            },
            "cli": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.slack.dev/tools/slack-cli.md",
                    "https://docs.slack.dev/tools/slack-cli/guides/installing-the-slack-cli-for-mac-and-linux",
                    "https://docs.slack.dev/tools/slack-cli/guides/authorizing-the-slack-cli"
                ]
            }
        }
    }
};
