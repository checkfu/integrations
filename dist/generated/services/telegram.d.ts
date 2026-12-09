declare const _default: {
    readonly format: 1;
    readonly id: "telegram";
    readonly name: "Telegram";
    readonly surfaces: {
        readonly channel: {
            readonly protocol: "catalog";
            readonly maxReplyCharacters: 4096;
        };
        readonly webhook: {
            readonly setup: "generate";
        };
    };
    readonly reference: {
        readonly domain: "telegram.org";
        readonly categories: readonly ["messaging"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.telegram.org";
                readonly body: "form";
                readonly accepts: readonly [{
                    readonly credential: "bot_token";
                    readonly send: {
                        readonly path: "/bot{token}";
                    };
                }];
                readonly actions: readonly [{
                    readonly name: "getMe";
                    readonly request: "GET /getMe";
                    readonly summary: "A simple method for testing your bot's authentication token. Returns the bot's own details.";
                }, {
                    readonly name: "sendMessage";
                    readonly request: "POST /sendMessage";
                    readonly summary: "Sends a text message (1 to 4096 characters) to a chat, optionally into a forum topic (message_thread_id). Returns the sent message.";
                    readonly input: {
                        readonly chat_id: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The chat to send to: its id, or a channel's @username.";
                        };
                        readonly text: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "Text of the message to be sent, 1 to 4096 characters.";
                        };
                        readonly message_thread_id: {
                            readonly type: "integer";
                            readonly description: "Unique identifier for the target message thread (topic) of a forum; for forum supergroups only.";
                        };
                    };
                }, {
                    readonly name: "getWebhookInfo";
                    readonly request: "GET /getWebhookInfo";
                    readonly summary: "Gets the current webhook status.";
                }];
                readonly check: {
                    readonly request: "GET /getMe";
                    readonly expect: {
                        readonly ok: true;
                    };
                    readonly account: "{result.username}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly requires: "A bot, and an address that Telegram can reach over HTTPS (TLS 1.2 or newer) on port 443, 80, 88 or 8443. While a webhook is set, getUpdates cannot be used for the same bot.";
                readonly setup: readonly ["Choose a secret token of 1 to 256 characters (letters, digits, underscore, hyphen), paste it into the box below and connect.", "Call setWebhook for your bot with url set to this address and secret_token set to the same secret: {events_url}", "Telegram then sends every update to that address as an HTTPS POST with the header X-Telegram-Bot-Api-Secret-Token holding the secret."];
                readonly verify: {
                    readonly type: "token";
                    readonly header: "X-Telegram-Bot-Api-Secret-Token";
                    readonly token_max_length: 256;
                };
                readonly type_from_key: {
                    readonly in: "body";
                    readonly keys: readonly ["message", "edited_message", "channel_post", "edited_channel_post", "business_connection", "business_message", "edited_business_message", "deleted_business_messages", "guest_message", "message_reaction", "message_reaction_count", "inline_query", "chosen_inline_result", "callback_query", "widget_query", "shared_widget_query", "shipping_query", "pre_checkout_query", "purchased_paid_media", "poll", "poll_answer", "my_chat_member", "chat_member", "chat_join_request", "chat_boost", "removed_chat_boost", "managed_bot", "subscription", "stopped_message_generation"];
                };
                readonly event_id: "{body.update_id}";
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
                    readonly response_example: {
                        readonly source: "https://core.telegram.org/bots/api#setwebhook";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["message", "callback_query"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.telegram.org/setWebhook";
                            readonly secret: "receiver_fixture-secret";
                            readonly headers: {
                                readonly "Content-Type": "application/json";
                            };
                            readonly body: {
                                readonly url: "https://example.com/webhooks";
                                readonly allowed_updates: readonly ["message", "callback_query"];
                                readonly secret_token: "receiver_fixture-secret";
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "POST";
                            readonly url: "https://api.telegram.org/deleteWebhook";
                        };
                        readonly body: {
                            readonly ok: true;
                            readonly result: true;
                        };
                    };
                };
                readonly occurred_at: {
                    readonly value: "{body.message.date}";
                    readonly unit: "s";
                };
            };
            readonly channel: {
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
        readonly credentials: {
            readonly bot_token: {
                readonly type: "secret";
                readonly label: "Bot token";
                readonly permissions: "Acts as the bot, and as nothing else: it can read and send messages only in chats the bot is in, and in a group it sees only what the bot's privacy mode lets it see. Anyone holding the token controls the bot; BotFather's /token command issues a new one and ends the old one.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Bot token";
                    readonly secret: true;
                    readonly placeholder: "123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11";
                    readonly help: "In Telegram, open @BotFather and send /newbot, then follow the steps until it gives you a token. For a bot you already have, /token issues a new one.";
                }];
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Webhook secret token";
                readonly permissions: "Proves a request came from Telegram. Grants no access to Telegram.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook secret token";
                    readonly secret: true;
                    readonly pattern: "^[A-Za-z0-9_-]{1,256}$";
                    readonly help: "The secret_token you give setWebhook: 1 to 256 characters, letters, digits, underscore and hyphen only.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://telegram.org/press", "https://core.telegram.org/bots/api", "https://core.telegram.org/bots/api-changelog"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://core.telegram.org/bots/api", "https://core.telegram.org/bots/features", "https://core.telegram.org/bots/tutorial", "https://core.telegram.org/bots/api/methods/setwebhook.md"];
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://core.telegram.org/bots/api", "https://core.telegram.org/bots/api/methods/getme.md", "https://core.telegram.org/bots/api#getchat", "https://core.telegram.org/bots/api/methods/sendmessage.md", "https://core.telegram.org/bots/api/types/botfullinfo.md"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://core.telegram.org/bots/api", "https://core.telegram.org/bots/api/methods/setwebhook.md", "https://core.telegram.org/bots/webhooks"];
                readonly quote: "A secret token to be sent in a header";
            };
            readonly channel: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://core.telegram.org/bots/api#sendchataction", "https://core.telegram.org/bots/api", "https://core.telegram.org/bots/features", "https://core.telegram.org/bots/api/methods/sendmessage.md"];
            };
        };
    };
};
export default _default;
