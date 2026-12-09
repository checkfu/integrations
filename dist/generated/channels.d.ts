export declare const channels: {
    readonly discord: {
        readonly name: "Discord";
        readonly channel: {
            readonly protocol: "discord-interactions";
            readonly apiBaseUrl: "https://discord.com/api/v10";
            readonly toleranceSeconds: 300;
            readonly maxReplyCharacters: 2000;
        };
    };
    readonly "facebook-messenger": {
        readonly name: "Facebook Messenger";
        readonly channel: {
            readonly protocol: "catalog";
            readonly maxReplyCharacters: 2000;
            readonly replyCharacterUnit: "utf16";
        };
        readonly surface: {
            readonly private_conversation_check: {
                readonly proof: "signature";
                readonly identity: {
                    readonly id: "id";
                    readonly when: {};
                };
                readonly conversation: {
                    readonly path: "/v27.0";
                    readonly append_address: true;
                    readonly query: {
                        readonly fields: "id";
                    };
                    readonly id: "id";
                    readonly when: {};
                };
            };
            readonly route: "{body.recipient.id}";
            readonly messages: readonly [{
                readonly event: "message";
                readonly kind: "direct";
                readonly space: "{body.sender.id}";
                readonly id: "{body.message.mid}";
                readonly sender: "{body.sender.id}";
                readonly text: "{body.message.text}";
                readonly skip_if: readonly ["{body.message.is_echo}"];
            }];
            readonly reply: {
                readonly credential: "page_access_token";
                readonly request: "POST /v27.0/me/messages";
                readonly body: {
                    readonly recipient: {
                        readonly id: "{address.space}";
                    };
                    readonly messaging_type: "RESPONSE";
                    readonly message: {
                        readonly text: "{text}";
                    };
                };
                readonly id: "{body.message_id}";
            };
        };
    };
    readonly github: {
        readonly name: "GitHub";
        readonly channel: {
            readonly protocol: "catalog";
            readonly maxReplyCharacters: 4000;
        };
        readonly surface: {
            readonly route: "{body.repository.node_id}";
            readonly shared_conversation: {
                readonly organization: "data.node.repository.id";
                readonly viewer: "data.viewer.id";
                readonly space: "data.node.id";
                readonly check: {
                    readonly credential: "token";
                    readonly request: "POST /graphql";
                    readonly static_body: {
                        readonly query: "query($subject: ID!) { viewer { id } node(id: $subject) { id ... on Issue { repository { id } } ... on PullRequest { repository { id } } } }";
                    };
                    readonly body: {
                        readonly variables: {
                            readonly subject: "{address.space}";
                        };
                    };
                };
            };
            readonly messages: readonly [{
                readonly event: "issue_comment.created";
                readonly kind: "shared";
                readonly when: {
                    readonly "{body.sender.type}": "User";
                };
                readonly id: "{body.comment.node_id}";
                readonly space: "{body.issue.node_id}";
                readonly sender: "{body.sender.node_id}";
                readonly text: "{body.comment.body}";
            }];
            readonly reply: {
                readonly credential: "token";
                readonly request: "POST /graphql";
                readonly static_body: {
                    readonly query: "mutation($input: AddCommentInput!) { addComment(input: $input) { commentEdge { node { id } } } }";
                };
                readonly body: {
                    readonly variables: {
                        readonly input: {
                            readonly subjectId: "{address.space}";
                            readonly body: "{text}";
                        };
                    };
                };
                readonly id: "{body.data.addComment.commentEdge.node.id}";
            };
        };
    };
    readonly line: {
        readonly name: "LINE";
        readonly channel: {
            readonly protocol: "catalog";
            readonly maxReplyCharacters: 5000;
            readonly replyCharacterUnit: "utf16";
        };
        readonly surface: {
            readonly private_conversation_check: {
                readonly proof: "signature";
                readonly identity: {
                    readonly id: "userId";
                    readonly when: {};
                };
                readonly conversation: {
                    readonly path: "/v2/bot/profile";
                    readonly append_address: true;
                    readonly id: "userId";
                    readonly when: {};
                };
            };
            readonly messages: readonly [{
                readonly event: "message";
                readonly kind: "direct";
                readonly when: {
                    readonly "{body.source.type}": "user";
                    readonly "{body.message.type}": "text";
                    readonly "{body.mode}": "active";
                };
                readonly space: "{body.source.userId}";
                readonly id: "{body.message.id}";
                readonly sender: "{body.source.userId}";
                readonly text: "{body.message.text}";
            }, {
                readonly event: "message";
                readonly kind: "shared";
                readonly when: {
                    readonly "{body.source.type}": "group";
                    readonly "{body.message.type}": "text";
                    readonly "{body.mode}": "active";
                };
                readonly space: "{body.source.groupId}";
                readonly id: "{body.message.id}";
                readonly sender: "{body.source.userId}";
                readonly text: "{body.message.text}";
            }, {
                readonly event: "message";
                readonly kind: "shared";
                readonly when: {
                    readonly "{body.source.type}": "room";
                    readonly "{body.message.type}": "text";
                    readonly "{body.mode}": "active";
                };
                readonly space: "{body.source.roomId}";
                readonly id: "{body.message.id}";
                readonly sender: "{body.source.userId}";
                readonly text: "{body.message.text}";
            }];
            readonly reply: {
                readonly credential: "channel_access_token";
                readonly request: "POST /v2/bot/message/push";
                readonly body: {
                    readonly to: "{address.space}";
                    readonly messages: readonly [{
                        readonly type: "text";
                        readonly text: "{text}";
                    }];
                };
                readonly error: "{body.message}";
            };
        };
    };
    readonly linear: {
        readonly name: "Linear";
        readonly channel: {
            readonly protocol: "catalog";
            readonly maxReplyCharacters: 4000;
        };
        readonly surface: {
            readonly shared_conversation: {
                readonly organization: "data.organization.id";
                readonly viewer: "data.viewer.id";
                readonly space: "data.issue.id";
                readonly check: {
                    readonly credential: "api_key";
                    readonly request: "POST /graphql";
                    readonly static_body: {
                        readonly query: "query($issue: String!) { viewer { id } organization { id } issue(id: $issue) { id } }";
                    };
                    readonly body: {
                        readonly variables: {
                            readonly issue: "{address.space}";
                        };
                    };
                };
            };
            readonly messages: readonly [{
                readonly event: "Comment.create";
                readonly kind: "shared";
                readonly when: {
                    readonly "{body.actor.type}": "user";
                };
                readonly id: "{body.data.id}";
                readonly space: "{body.data.issueId}";
                readonly sender: "{body.actor.id}";
                readonly text: "{body.data.body}";
            }];
            readonly reply: {
                readonly credential: "api_key";
                readonly request: "POST /graphql";
                readonly static_body: {
                    readonly query: "mutation($input: CommentCreateInput!) { commentCreate(input: $input) { success comment { id } } }";
                };
                readonly body: {
                    readonly variables: {
                        readonly input: {
                            readonly issueId: "{address.space}";
                            readonly body: "{text}";
                        };
                    };
                };
                readonly expect: {
                    readonly "data.commentCreate.success": true;
                };
                readonly id: "{body.data.commentCreate.comment.id}";
            };
        };
    };
    readonly linq: {
        readonly name: "Linq";
        readonly channel: {
            readonly protocol: "catalog";
            readonly maxReplyCharacters: 10000;
        };
        readonly surface: {
            readonly route: "{body.partner_id}";
            readonly signed_conversation: {
                readonly request: "GET /chats/{address.space}";
                readonly response_id: "id";
                readonly response_when: {
                    readonly is_group: false;
                };
                readonly retry_seconds: 1800;
            };
            readonly messages: readonly [{
                readonly event: "message.received";
                readonly when: {
                    readonly "{body.webhook_version}": "2026-02-03";
                    readonly "{body.data.direction}": "inbound";
                    readonly "{body.data.chat.is_group}": false;
                };
                readonly skip_if: readonly ["{body.data.sender_handle.is_me}"];
                readonly kind: "direct";
                readonly space: "{body.data.chat.id}";
                readonly sender: "{body.data.sender_handle.id}";
                readonly id: "{body.data.id}";
                readonly text: {
                    readonly items: "body.data.parts";
                    readonly value: "value";
                    readonly when: {
                        readonly type: "text";
                    };
                };
            }, {
                readonly event: "message.received";
                readonly when: {
                    readonly "{body.webhook_version}": "2026-02-03";
                    readonly "{body.data.direction}": "inbound";
                    readonly "{body.data.chat.is_group}": true;
                };
                readonly skip_if: readonly ["{body.data.sender_handle.is_me}"];
                readonly kind: "shared";
                readonly space: "{body.data.chat.id}";
                readonly sender: "{body.data.sender_handle.id}";
                readonly id: "{body.data.id}";
                readonly text: {
                    readonly items: "body.data.parts";
                    readonly value: "value";
                    readonly when: {
                        readonly type: "text";
                    };
                };
            }];
            readonly reply: {
                readonly credential: "api_key";
                readonly request: "POST /chats/{address.space}/messages";
                readonly body: {
                    readonly message: {
                        readonly parts: readonly [{
                            readonly type: "text";
                            readonly value: "{text}";
                        }];
                    };
                };
                readonly id: "{body.message.id}";
                readonly error: "{body.error.message}";
            };
        };
    };
    readonly slack: {
        readonly name: "Slack";
        readonly channel: {
            readonly protocol: "catalog";
            readonly maxReplyCharacters: 4000;
        };
        readonly surface: {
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
    readonly telegram: {
        readonly name: "Telegram";
        readonly channel: {
            readonly protocol: "catalog";
            readonly maxReplyCharacters: 4096;
        };
        readonly surface: {
            readonly private_conversation_check: {
                readonly identity: {
                    readonly id: "result.id";
                    readonly when: {
                        readonly ok: true;
                        readonly "result.is_bot": true;
                    };
                };
                readonly conversation: {
                    readonly path: "/getChat";
                    readonly parameter: "chat_id";
                    readonly id: "result.id";
                    readonly when: {
                        readonly ok: true;
                        readonly "result.type": "private";
                    };
                };
            };
            readonly messages: readonly [{
                readonly event: "message";
                readonly when: {
                    readonly "{body.message.chat.type}": "private";
                };
                readonly kind: "direct";
                readonly space: "{body.message.chat.id}";
                readonly thread: readonly ["{body.message.message_thread_id}"];
                readonly id: "{body.message.chat.id}:{body.message.message_id}";
                readonly sender: "{body.message.from.id}";
                readonly text: "{body.message.text}";
            }, {
                readonly event: "message";
                readonly kind: "shared";
                readonly space: "{body.message.chat.id}";
                readonly thread: readonly ["{body.message.message_thread_id}"];
                readonly id: "{body.message.chat.id}:{body.message.message_id}";
                readonly sender: "{body.message.from.id}";
                readonly text: "{body.message.text}";
            }];
            readonly reply: {
                readonly credential: "bot_token";
                readonly request: "POST /sendMessage";
                readonly body: {
                    readonly chat_id: "{address.space}";
                    readonly message_thread_id: "{address.thread}";
                    readonly text: "{text}";
                };
                readonly expect: {
                    readonly ok: true;
                };
                readonly id: "{body.result.message_id}";
                readonly error: "{body.description}";
            };
            readonly typing: {
                readonly credential: "bot_token";
                readonly request: "POST /sendChatAction";
                readonly body: {
                    readonly chat_id: "{address.space}";
                    readonly message_thread_id: "{address.thread}";
                    readonly action: "typing";
                };
                readonly expect: {
                    readonly ok: true;
                    readonly result: true;
                };
            };
        };
    };
    readonly whatsapp: {
        readonly name: "WhatsApp";
        readonly channel: {
            readonly protocol: "catalog";
            readonly maxReplyCharacters: 4096;
        };
        readonly surface: {
            readonly route: "{body.value.metadata.phone_number_id}";
            readonly route_format: "digits";
            readonly signed_conversation: {
                readonly identity_setting: "phone_number_id";
                readonly response_id: "id";
                readonly reply_recipient: "recipient";
                readonly retry_seconds: 604800;
            };
            readonly messages: readonly [{
                readonly event: "messages";
                readonly kind: "direct";
                readonly each: "body.value.messages";
                readonly when: {
                    readonly "{body.value.messaging_product}": "whatsapp";
                    readonly "{item.type}": "text";
                };
                readonly skip_if: readonly ["{item.group_id}"];
                readonly space: "{item.from_user_id}";
                readonly id: "{item.id}";
                readonly sender: "{item.from_user_id}";
                readonly text: "{item.text.body}";
            }];
            readonly reply: {
                readonly credential: "access_token";
                readonly request: "POST /v27.0/{address.route}/messages";
                readonly body: {
                    readonly messaging_product: "whatsapp";
                    readonly recipient_type: "individual";
                    readonly recipient: "{address.space}";
                    readonly type: "text";
                    readonly text: {
                        readonly body: "{text}";
                    };
                };
                readonly id: "{body.messages.0.id}";
                readonly error: "{body.error.message}";
            };
        };
    };
};
