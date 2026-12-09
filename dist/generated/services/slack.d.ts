declare const _default: {
    readonly format: 1;
    readonly id: "slack";
    readonly name: "Slack";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
        readonly channel: {
            readonly protocol: "catalog";
            readonly maxReplyCharacters: 4000;
        };
    };
    readonly reference: {
        readonly domain: "slack.com";
        readonly categories: readonly ["messaging"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.slack.com/mcp";
                readonly registration: "preregistered";
                readonly accepts: readonly [{
                    readonly credential: "app";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/slackapi/slack-api-specs/master/web-api/slack_web_openapi_v2.json";
                readonly document_base_url: "https://slack.com/api";
                readonly document_operations: readonly ["conversations_list"];
                readonly document_omit_query_parameters: readonly ["token"];
                readonly base_url: "https://slack.com";
                readonly body: "form";
                readonly writes: readonly ["apps_permissions_request", "apps_permissions_users_request", "apps_uninstall", "auth_revoke", "dialog_open", "files_remote_share", "oauth_access", "oauth_token", "oauth_v2_access", "rtm_connect", "views_open", "views_publish", "views_push", "views_update", "workflows_stepCompleted", "workflows_stepFailed", "workflows_updateStep"];
                readonly accepts: readonly [{
                    readonly credential: "token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "bot_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "app";
                }];
                readonly refused: readonly [{
                    readonly status: 200;
                    readonly where: {
                        readonly ok: false;
                        readonly error: readonly ["invalid_auth", "token_expired", "token_revoked", "account_inactive", "not_authed"];
                    };
                }];
                readonly check: {
                    readonly request: "POST /api/auth.test";
                    readonly expect: {
                        readonly ok: true;
                    };
                    readonly account: "{user} in {team}";
                };
                readonly actions: readonly [{
                    readonly name: "send_message";
                    readonly request: "POST /api/chat.postMessage";
                    readonly summary: "Send a text message to a conversation.";
                    readonly request_media_type: "application/json";
                    readonly response_media_type: "application/json";
                    readonly input: {
                        readonly channel: {
                            readonly type: "string";
                            readonly description: "Conversation ID.";
                            readonly required: true;
                        };
                        readonly text: {
                            readonly type: "string";
                            readonly description: "Message text.";
                            readonly required: true;
                        };
                    };
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly requires: "A Slack app that receives events at an HTTP Request URL, not through Socket Mode, and that is installed with the scope each subscribed event type needs. Slack sends only the events that the people who authorized the app, or its bot user, can see.";
                readonly setup: readonly ["Open your Slack app's settings at api.slack.com/apps. On Basic Information, copy the Signing Secret into the box below and connect.", "Open Event Subscriptions and switch Enable Events on.", "Enter this address as the Request URL: {events_url}", "Slack posts a challenge to that address straight away and it is answered for you. Wait for the green check mark; if the first attempt timed out, choose Retry.", "Under Subscribe to bot events, or under the workspace events section for events seen by the people who authorized the app, add the event types to receive, and save.", "If an event type needs a scope the app does not have yet, add the scope under OAuth & Permissions and reinstall the app to the workspace."];
                readonly handshake: {
                    readonly when: {
                        readonly method: "POST";
                        readonly body_field: "challenge";
                        readonly values: {
                            readonly "{body.type}": "url_verification";
                        };
                    };
                    readonly verify: true;
                    readonly respond: {
                        readonly status: 200;
                        readonly headers: {
                            readonly "Content-Type": "text/plain";
                        };
                        readonly body: "{body.challenge}";
                    };
                };
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-Slack-Signature";
                    readonly header_format: "v0={signature}";
                    readonly signed_content: "v0:{timestamp}:{body}";
                    readonly timestamp: {
                        readonly value: "{header.X-Slack-Request-Timestamp}";
                        readonly unit: "s";
                        readonly tolerance_seconds: 300;
                    };
                };
                readonly body_formats: readonly ["json", "form"];
                readonly examples: readonly [{
                    readonly name: "Slack developer guide slash command";
                    readonly source: "https://docs.slack.dev/authentication/verifying-requests-from-slack/";
                    readonly at: "2018-07-12T18:36:58Z";
                    readonly secret: "8f742231b10e8888abcd99yyyzzz85a5";
                    readonly headers: {
                        readonly "Content-Type": "application/x-www-form-urlencoded";
                        readonly "X-Slack-Request-Timestamp": "1531420618";
                        readonly "X-Slack-Signature": "v0=a2114d57b48eac39b9ad189dd8316235a7b4a8d21a10bd27519666489c69b503";
                    };
                    readonly body: "token=xyzz0WbapA4vBCDEFasx0q6G&team_id=T1DC2JH3J&team_domain=testteamnow&channel_id=G8PSS9T3V&channel_name=foobar&user_id=U2CERLKJA&user_name=roadrunner&command=%2Fwebhook-collect&text=&response_url=https%3A%2F%2Fhooks.slack.com%2Fcommands%2FT1DC2JH3J%2F397700885554%2F96rGlfmibIGlgcZRskXaIFfN&trigger_id=398738663015.47445629121.803a0bc887a14d10d2c447fce8b6703c";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: null;
                        readonly id: null;
                        readonly account: null;
                    };
                }];
                readonly event_type: "{body.event.type}";
                readonly event_id: "{body.event_id}";
                readonly types: readonly [{
                    readonly type: "agent_session_stopped";
                    readonly summary: "A user clicked the stop button on an agent session.";
                }, {
                    readonly type: "agent_session_title_changed";
                    readonly summary: "A user changed the title of an agent session.";
                }, {
                    readonly type: "app_context_changed";
                    readonly summary: "The context changed while an app was visible.";
                }, {
                    readonly type: "app_deleted";
                    readonly summary: "User has deleted an app.";
                }, {
                    readonly type: "app_home_opened";
                    readonly summary: "User clicked into your App Home.";
                }, {
                    readonly type: "app_installed";
                    readonly summary: "User has installed an app.";
                }, {
                    readonly type: "app_mention";
                    readonly summary: "Subscribe to only the message events that mention your app or bot.";
                }, {
                    readonly type: "app_requested";
                    readonly summary: "User requested an app.";
                }, {
                    readonly type: "app_uninstalled";
                    readonly summary: "Your Slack app was uninstalled.";
                }, {
                    readonly type: "app_uninstalled_team";
                    readonly summary: "User has uninstalled an app.";
                }, {
                    readonly type: "assistant_thread_context_changed";
                    readonly summary: "The context changed while an AI assistant thread was visible.";
                }, {
                    readonly type: "assistant_thread_started";
                    readonly summary: "An AI assistant thread was started.";
                }, {
                    readonly type: "call_rejected";
                    readonly summary: "A call was rejected.";
                }, {
                    readonly type: "channel_created";
                    readonly summary: "A channel was created.";
                }, {
                    readonly type: "channel_deleted";
                    readonly summary: "A channel was deleted.";
                }, {
                    readonly type: "channel_history_changed";
                    readonly summary: "Bulk updates were made to a channel's history.";
                }, {
                    readonly type: "channel_id_changed";
                    readonly summary: "A channel ID changed.";
                }, {
                    readonly type: "channel_left";
                    readonly summary: "You left a channel.";
                }, {
                    readonly type: "channel_rename";
                    readonly summary: "A channel was renamed.";
                }, {
                    readonly type: "channel_shared";
                    readonly summary: "A channel has been shared with an external workspace.";
                }, {
                    readonly type: "channel_unshared";
                    readonly summary: "A channel has been unshared with an external workspace.";
                }, {
                    readonly type: "dnd_updated";
                    readonly summary: "Do not Disturb settings changed for the current user.";
                }, {
                    readonly type: "dnd_updated_user";
                    readonly summary: "Do not Disturb settings changed for a member.";
                }, {
                    readonly type: "email_domain_changed";
                    readonly summary: "The workspace email domain has changed.";
                }, {
                    readonly type: "emoji_changed";
                    readonly summary: "A custom emoji has been added or changed.";
                }, {
                    readonly type: "entity_comments_requested";
                    readonly summary: "This event is sent to your app when a user opens the comments tab of a Work Object flexpane, refreshes the comments, or requests the next page of comments.";
                }, {
                    readonly type: "entity_details_requested";
                    readonly summary: "This event is sent to your app when a user clicks on a Work Object unfurl or refreshes the flexpane.";
                }, {
                    readonly type: "file_change";
                    readonly summary: "A file was changed.";
                }, {
                    readonly type: "file_comment_deleted";
                    readonly summary: "A file comment was deleted.";
                }, {
                    readonly type: "file_created";
                    readonly summary: "A file was created.";
                }, {
                    readonly type: "file_deleted";
                    readonly summary: "A file was deleted.";
                }, {
                    readonly type: "file_public";
                    readonly summary: "A file was made public.";
                }, {
                    readonly type: "file_shared";
                    readonly summary: "A file was shared.";
                }, {
                    readonly type: "file_unshared";
                    readonly summary: "A file was unshared.";
                }, {
                    readonly type: "function_executed";
                    readonly summary: "Your app function is executed as a step in a workflow.";
                }, {
                    readonly type: "grid_migration_finished";
                    readonly summary: "An enterprise org migration has finished on this workspace.";
                }, {
                    readonly type: "grid_migration_started";
                    readonly summary: "An enterprise org migration has started on this workspace.";
                }, {
                    readonly type: "group_close";
                    readonly summary: "You closed a private channel.";
                }, {
                    readonly type: "group_deleted";
                    readonly summary: "A private channel was deleted.";
                }, {
                    readonly type: "group_history_changed";
                    readonly summary: "Bulk updates were made to a private channel's history.";
                }, {
                    readonly type: "group_left";
                    readonly summary: "You left a private channel.";
                }, {
                    readonly type: "group_open";
                    readonly summary: "You created a group DM.";
                }, {
                    readonly type: "group_rename";
                    readonly summary: "A private channel was renamed.";
                }, {
                    readonly type: "im_close";
                    readonly summary: "You closed a DM.";
                }, {
                    readonly type: "im_created";
                    readonly summary: "A DM was created.";
                }, {
                    readonly type: "im_history_changed";
                    readonly summary: "Bulk updates were made to a DM's history.";
                }, {
                    readonly type: "im_open";
                    readonly summary: "You opened a DM.";
                }, {
                    readonly type: "invite_requested";
                    readonly summary: "User requested an invite.";
                }, {
                    readonly type: "link_shared";
                    readonly summary: "A message was posted containing one or more links relevant to your application.";
                }, {
                    readonly type: "member_joined_channel";
                    readonly summary: "A user joined a public channel, private channel or MPDM.";
                }, {
                    readonly type: "member_left_channel";
                    readonly summary: "A user left a public or private channel.";
                }, {
                    readonly type: "message";
                    readonly summary: "A message was sent to a channel. It arrives with this type whichever of the subscriptions message.app_home, message.channels, message.groups, message.im, message.mpim, message.session brought it; channel_type says where it was posted.";
                }, {
                    readonly type: "message_metadata_deleted";
                    readonly summary: "Message metadata was deleted.";
                }, {
                    readonly type: "message_metadata_posted";
                    readonly summary: "Message metadata was posted.";
                }, {
                    readonly type: "message_metadata_updated";
                    readonly summary: "Message metadata was updated.";
                }, {
                    readonly type: "pin_added";
                    readonly summary: "A pin was added to a channel.";
                }, {
                    readonly type: "pin_removed";
                    readonly summary: "A pin was removed from a channel.";
                }, {
                    readonly type: "reaction_added";
                    readonly summary: "A member has added an emoji reaction to an item.";
                }, {
                    readonly type: "reaction_removed";
                    readonly summary: "A member removed an emoji reaction.";
                }, {
                    readonly type: "shared_channel_invite_accepted";
                    readonly summary: "A shared channel invited was accepted.";
                }, {
                    readonly type: "shared_channel_invite_approved";
                    readonly summary: "A shared channel invited was approved.";
                }, {
                    readonly type: "shared_channel_invite_declined";
                    readonly summary: "A shared channel invited was declined.";
                }, {
                    readonly type: "shared_channel_invite_received";
                    readonly summary: "A shared channel invited was sent to a Slack user.";
                }, {
                    readonly type: "shared_channel_invite_requested";
                    readonly summary: "A shared channel invited was requested.";
                }, {
                    readonly type: "star_added";
                    readonly summary: "A member has saved an item for later or starred an item.";
                }, {
                    readonly type: "star_removed";
                    readonly summary: "A member has removed an item saved for later or starred an item.";
                }, {
                    readonly type: "subteam_created";
                    readonly summary: "A User Group has been added to the workspace.";
                }, {
                    readonly type: "subteam_members_changed";
                    readonly summary: "The membership of an existing User Group has changed.";
                }, {
                    readonly type: "subteam_self_added";
                    readonly summary: "You have been added to a User Group.";
                }, {
                    readonly type: "subteam_self_removed";
                    readonly summary: "You have been removed from a User Group.";
                }, {
                    readonly type: "subteam_updated";
                    readonly summary: "An existing User Group has been updated or its members changed.";
                }, {
                    readonly type: "team_access_granted";
                    readonly summary: "Access to a set of teams was granted to your org app.";
                }, {
                    readonly type: "team_access_revoked";
                    readonly summary: "Access to a set of teams was revoked from your org app.";
                }, {
                    readonly type: "team_domain_change";
                    readonly summary: "The workspace domain has changed.";
                }, {
                    readonly type: "team_join";
                    readonly summary: "A new member has joined.";
                }, {
                    readonly type: "team_rename";
                    readonly summary: "The workspace name has changed.";
                }, {
                    readonly type: "tokens_revoked";
                    readonly summary: "API tokens for your app were revoked.";
                }, {
                    readonly type: "user_change";
                    readonly summary: "A member's data has changed.";
                }, {
                    readonly type: "user_connection";
                    readonly summary: "A member's user connection status change requested.";
                }, {
                    readonly type: "user_guest_status_changed";
                    readonly summary: "A user's guest status changed.";
                }, {
                    readonly type: "user_huddle_changed";
                    readonly summary: "A user's huddle status has changed.";
                }, {
                    readonly type: "user_profile_changed";
                    readonly summary: "A user's profile has changed.";
                }, {
                    readonly type: "user_status_changed";
                    readonly summary: "A user's status has changed.";
                }];
            };
            readonly channel: {
                readonly route: "{body.team_id}";
                readonly credential_check: {
                    readonly team: "team_id";
                    readonly bot_user: "user_id";
                    readonly required: readonly ["bot_id"];
                    readonly when: {
                        readonly ok: true;
                    };
                    readonly when_present: {
                        readonly enterprise_id: null;
                    };
                };
                readonly messages: readonly [{
                    readonly event: "message";
                    readonly when: {
                        readonly "{body.type}": "event_callback";
                        readonly "{body.event.channel_type}": "im";
                    };
                    readonly kind: "direct";
                    readonly space: "{body.event.channel}";
                    readonly thread: readonly ["{body.event.thread_ts}"];
                    readonly id: "{body.event.channel}:{body.event.ts}";
                    readonly sender: "{body.event.user}";
                    readonly text: "{body.event.text}";
                    readonly admission: {
                        readonly application: "api_app_id";
                        readonly message: "event.ts";
                        readonly parent: "event.thread_ts";
                        readonly account_fields: readonly ["context_team_id"];
                        readonly when: {
                            readonly is_ext_shared_channel: false;
                        };
                        readonly when_present: {
                            readonly context_enterprise_id: null;
                            readonly enterprise_id: null;
                            readonly "event.bot_id": null;
                            readonly "event.bot_profile": null;
                            readonly "event.subtype": null;
                        };
                        readonly installation: {
                            readonly items: "authorizations";
                            readonly team: "team_id";
                            readonly bot_user: "user_id";
                            readonly when: {
                                readonly is_bot: true;
                                readonly is_enterprise_install: false;
                            };
                            readonly when_present: {
                                readonly enterprise_id: null;
                            };
                        };
                    };
                    readonly files: {
                        readonly items: "event.files";
                        readonly id: "id";
                        readonly name: "name";
                        readonly media_type: "mimetype";
                        readonly size: "size";
                        readonly url: readonly ["url_private_download", "url_private"];
                        readonly base_url: "https://files.slack.com/files-pri/";
                        readonly credential: "bot_token";
                        readonly scopes: readonly ["files:read"];
                        readonly when: {
                            readonly mode: "hosted";
                            readonly is_external: false;
                        };
                        readonly skip_when: {
                            readonly filetype: "remote";
                            readonly file_access: "check_file_info";
                        };
                        readonly skip_delivery_when: {
                            readonly is_ext_shared_channel: true;
                        };
                    };
                    readonly skip_if: readonly ["{body.event.bot_id}", "{body.event.subtype}"];
                }, {
                    readonly event: "app_mention";
                    readonly when: {
                        readonly "{body.type}": "event_callback";
                    };
                    readonly kind: "shared";
                    readonly space: "{body.event.channel}";
                    readonly thread: readonly ["{body.event.thread_ts}", "{body.event.ts}"];
                    readonly id: "{body.event.channel}:{body.event.ts}";
                    readonly sender: "{body.event.user}";
                    readonly text: "{body.event.text}";
                    readonly skip_if: readonly ["{body.event.bot_id}"];
                }];
                readonly reply: {
                    readonly credential: "bot_token";
                    readonly request: "POST /api/chat.postMessage";
                    readonly body: {
                        readonly channel: "{address.space}";
                        readonly thread_ts: "{address.thread}";
                        readonly text: "{text}";
                        readonly mrkdwn: false;
                        readonly unfurl_links: false;
                        readonly unfurl_media: false;
                    };
                    readonly expect: {
                        readonly ok: true;
                    };
                    readonly id: "{body.ts}";
                    readonly error: "{body.error}";
                };
            };
        };
        readonly gaps: readonly [{
            readonly surface: "settings";
            readonly needs: "settings.choices";
            readonly detail: "GovSlack runs on slack-gov.com and has no MCP server or Real-time Search API, which a choice of Slack or GovSlack could express. It is left out because Slack's GovSlack page gives only https://slack-gov.com/oauth/v2/authorize and says to call API endpoints on slack-gov.com, and does not say that the user-token authorization address (/oauth/v2_user/authorize) or its token method the entry uses is served there, so an option would rest on a host swap the pages do not state.";
        }];
        readonly credentials: {
            readonly app: {
                readonly type: "oauth";
                readonly label: "Sign in with your Slack app";
                readonly permissions: "Acts as the person who signs in: it sees the channels, conversations, users and files that person can see, and what it writes appears as written by them. It is limited to the scopes listed in the setup steps: searching messages, files, users and channels; reading channel, group and direct message history; sending messages; listing and creating conversations and listing their members; adding and reading reactions; reading and writing canvases and lists; reading and uploading files; reading user profiles and email addresses; listing custom emoji. The same pass works on the MCP server and on the Web API, where it can call only the methods those scopes cover. A workspace admin can approve and manage the app's use of MCP.";
                readonly authorization_url: "https://slack.com/oauth/v2_user/authorize";
                readonly token_url: "https://slack.com/api/oauth.v2.user.access";
                readonly scopes: readonly ["canvases:read", "canvases:write", "channels:history", "channels:read", "channels:write", "chat:write", "emoji:read", "files:read", "files:write", "groups:history", "groups:read", "groups:write", "im:history", "im:read", "im:write", "lists:read", "lists:write", "mpim:history", "mpim:read", "mpim:write", "reactions:read", "reactions:write", "search:read.files", "search:read.im", "search:read.mpim", "search:read.private", "search:read.public", "search:read.users", "users:read", "users:read.email"];
                readonly scope_separator: ",";
                readonly client: {
                    readonly setup: readonly ["Create a Slack app at api.slack.com/apps, or open one you already have. Slack lets only internal apps and apps published in the Slack Marketplace use its MCP server.", "In the app's settings, open Agents in the sidebar and switch on Slack Model Context Protocol (MCP) Server.", "Open OAuth & Permissions and, under Redirect URLs, add this address and save: {redirect_url}", "On the same page, under Scopes, add these as user scopes: canvases:read, canvases:write, channels:history, channels:read, channels:write, chat:write, emoji:read, files:read, files:write, groups:history, groups:read, groups:write, im:history, im:read, im:write, lists:read, lists:write, mpim:history, mpim:read, mpim:write, reactions:read, reactions:write, search:read.files, search:read.im, search:read.mpim, search:read.private, search:read.public, search:read.users, users:read, users:read.email.", "Open Basic Information and, under App Credentials, copy the Client ID and Client Secret into the boxes below."];
                };
                readonly refresh: {
                    readonly rotates: true;
                };
            };
            readonly token: {
                readonly type: "secret";
                readonly label: "Bot or user token";
                readonly permissions: "Whatever scopes were added to the Slack app before it was installed, and nothing else. A bot token (it starts with xoxb-) acts as the app's bot, not as a person, and is not tied to the person who installed the app. A user token (it starts with xoxp-) acts as the person who installed the app: it sees the channels, conversations, users and reactions they can see, and what it writes appears as written by them. This token works on the Web API only.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Bot or user token";
                    readonly secret: true;
                    readonly placeholder: "xoxb-...";
                    readonly pattern: "^xox[bp]-.+";
                    readonly help: "In your Slack app's settings at api.slack.com/apps, open OAuth & Permissions, add the scopes the agent needs under Scopes (Bot Token Scopes for a bot token), choose Install to Workspace, then copy the access token shown under OAuth Tokens. Leave token rotation off: with it on, tokens expire every 12 hours, and it cannot be switched off again.";
                }];
            };
            readonly bot_token: {
                readonly type: "secret";
                readonly label: "Slack bot token";
                readonly permissions: "Add the chat:write bot scope to reply and files:read only if receiving hosted files.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Bot token";
                    readonly secret: true;
                    readonly placeholder: "xoxb-...";
                    readonly pattern: "^xoxb-.+";
                    readonly help: "Use the Bot User OAuth Token from OAuth & Permissions for the same Slack app and workspace as the event binding.";
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Signing secret";
                readonly permissions: "Proves a request came from Slack. Grants no access to Slack.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly help: "Shown on the Basic Information page of your Slack app's settings at api.slack.com/apps.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://slack.com/media-kit", "https://slack.com", "https://docs.slack.dev/index.md"];
            };
            readonly mcp: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://docs.slack.dev/ai/slack-mcp-server", "https://mcp.slack.com/.well-known/oauth-protected-resource", "https://mcp.slack.com/.well-known/oauth-authorization-server", "https://docs.slack.dev/ai/slack-mcp-server/developing"];
            };
            readonly app: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://docs.slack.dev/authentication/installing-with-oauth", "https://docs.slack.dev/reference/methods/oauth.v2.user.access", "https://docs.slack.dev/authentication/tokens", "https://docs.slack.dev/apis/web-api", "https://docs.slack.dev/authentication/using-token-rotation", "https://mcp.slack.com/.well-known/oauth-authorization-server", "https://docs.slack.dev/authentication/using-pkce"];
            };
            readonly token: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://docs.slack.dev/authentication/tokens", "https://docs.slack.dev/authentication/using-token-rotation", "https://docs.slack.dev/app-management/quickstart-app-settings"];
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://raw.githubusercontent.com/slackapi/slack-api-specs/master/web-api/slack_web_openapi_v2.json", "https://slack.com/api/METHOD", "https://docs.slack.dev/apis/web-api", "https://docs.slack.dev/reference/methods/auth.test", "https://docs.slack.dev/reference/methods/chat.postMessage/", "https://docs.slack.dev/apis/web-api/rate-limits", "https://docs.slack.dev/app-management/quickstart-app-settings"];
            };
            readonly channel: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://raw.githubusercontent.com/slackapi/slack-api-specs/master/web-api/slack_web_openapi_v2.json", "https://raw.githubusercontent.com/slackapi/slack-api-specs/master/events-api/slack_events_api_async_v1.json", "https://docs.slack.dev/reference/events/message.im", "https://docs.slack.dev/reference/events/app_mention", "https://docs.slack.dev/reference/events/message", "https://docs.slack.dev/reference/events/message/message_replied", "https://docs.slack.dev/reference/events/message/bot_message", "https://docs.slack.dev/reference/methods/chat.postMessage/", "https://docs.slack.dev/reference/events/message/file_share/", "https://docs.slack.dev/messaging/working-with-files/#downloading-files", "https://docs.slack.dev/reference/scopes/files.read/", "https://docs.slack.dev/apis/events-api/#callback-field-overview", "https://docs.slack.dev/reference/methods/auth.test/"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.slack.dev/authentication/verifying-requests-from-slack", "https://docs.slack.dev/apis/events-api/using-http-request-urls", "https://docs.slack.dev/reference/events/url_verification.md", "https://docs.slack.dev/apis/events-api", "https://docs.slack.dev/reference/events/app_rate_limited.md", "https://docs.slack.dev/app-management/quickstart-app-settings", "https://docs.slack.dev/reference/events/message.channels.md", "https://docs.slack.dev/reference/events.md", "https://docs.slack.dev/reference/app-manifest.md", "https://docs.slack.dev/reference/methods/apps.manifest.update.md"];
            };
            readonly cli: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.slack.dev/tools/slack-cli.md", "https://docs.slack.dev/tools/slack-cli/guides/installing-the-slack-cli-for-mac-and-linux", "https://docs.slack.dev/tools/slack-cli/guides/authorizing-the-slack-cli"];
            };
        };
    };
};
export default _default;
