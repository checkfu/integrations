declare const _default: {
    readonly format: 1;
    readonly id: "line";
    readonly name: "LINE";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
        readonly channel: {
            readonly protocol: "catalog";
            readonly maxReplyCharacters: 5000;
            readonly replyCharacterUnit: "utf16";
        };
    };
    readonly reference: {
        readonly domain: "line.biz";
        readonly categories: readonly ["messaging"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.line.me";
                readonly accepts: readonly [{
                    readonly credential: "channel_access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly actions: readonly [{
                    readonly name: "push_message";
                    readonly request: "POST /v2/bot/message/push";
                    readonly summary: "Sends messages to a user, group chat or multi-person chat, by its ID, at any time.";
                    readonly input: {
                        readonly to: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The ID of the user, group chat or multi-person chat to send to.";
                        };
                        readonly messages: {
                            readonly type: "array";
                            readonly required: true;
                            readonly description: "Message objects, such as {\"type\": \"text\", \"text\": \"Hello\"}; up to five in one request.";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /v2/bot/info";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "channel_secret";
                }];
                readonly requires: "A Messaging API channel in the LINE Developers Console, with Use webhook turned on.";
                readonly setup: readonly ["Copy the channel secret from the channel's Basic settings tab into the box below and connect.", "On the channel's Messaging API tab, enter this as the Webhook URL: {events_url}", "Turn on Use webhook, and choose Verify. LINE's check is an empty list of events, which is answered for you."];
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "x-line-signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly examples: readonly [{
                    readonly name: "Published signature for an empty webhook confirmation";
                    readonly source: "https://developers.line.biz/en/docs/messaging-api/verify-webhook-signature/#signature-verification-procedure";
                    readonly at: "2026-12-07T00:00:00Z";
                    readonly secret: "8c570fa6dd201bb328f1c1eac23a96d8";
                    readonly headers: {
                        readonly "x-line-signature": "GhRKmvmHys4Pi8DxkF4+EayaH0OqtJtaZxgTD9fMDLs=";
                    };
                    readonly body: "{\"destination\":\"U8e742f61d673b39c7fff3cecb7536ef0\",\"events\":[]}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: null;
                        readonly id: null;
                        readonly account: "U8e742f61d673b39c7fff3cecb7536ef0";
                        readonly events: readonly [];
                    };
                }];
                readonly batch: "body.events";
                readonly event_type: "{event.type}";
                readonly event_id: "{event.webhookEventId}";
                readonly event_account: "{body.destination}";
                readonly field_formats: {
                    readonly id: "opaque_id";
                };
                readonly occurred_at: {
                    readonly value: "{event.timestamp}";
                    readonly unit: "ms";
                };
                readonly types: readonly [{
                    readonly type: "message";
                    readonly summary: "A user, group chat or multi-person chat sent the account a message.";
                }];
            };
            readonly channel: {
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
        readonly credentials: {
            readonly channel_access_token: {
                readonly type: "secret";
                readonly label: "Channel access token";
                readonly permissions: "Sends messages as the LINE Official Account of one Messaging API channel, to the users, group chats and multi-person chats it is in, and reads what that channel's API allows. It does not act as any person.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Channel access token (long-lived)";
                    readonly secret: true;
                    readonly help: "In the LINE Developers Console, open your Messaging API channel, then the Messaging API tab, and issue a long-lived channel access token. Long-lived tokens do not expire; the other kinds (v2.1, short-lived and stateless) do, and are not handled here.";
                }];
            };
            readonly channel_secret: {
                readonly type: "secret";
                readonly label: "Channel secret";
                readonly permissions: "Proves a webhook came from LINE. Grants no access to the channel.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Channel secret";
                    readonly secret: true;
                    readonly help: "On the channel's Basic settings tab in the LINE Developers Console. Getting it needs Admin privileges for the channel.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.line.biz/en/docs/basics/channel-access-token/", "https://developers.line.biz/en/docs/messaging-api/verify-webhook-signature/"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.line.biz/en/docs/messaging-api/sending-messages/", "https://developers.line.biz/en/reference/messaging-api/", "https://raw.githubusercontent.com/line/line-openapi/main/messaging-api.yml"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.line.biz/en/docs/messaging-api/verify-webhook-signature/", "https://developers.line.biz/en/reference/messaging-api/", "https://developers.line.biz/en/docs/messaging-api/receiving-messages/", "https://raw.githubusercontent.com/line/line-openapi/main/webhook.yml", "https://raw.githubusercontent.com/line/line-openapi/main/messaging-api.yml"];
            };
            readonly channel: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.line.biz/en/reference/messaging-api/", "https://developers.line.biz/en/docs/messaging-api/sending-messages/", "https://developers.line.biz/en/docs/messaging-api/text-character-count/", "https://raw.githubusercontent.com/line/line-openapi/main/webhook.yml", "https://raw.githubusercontent.com/line/line-openapi/main/messaging-api.yml"];
            };
        };
    };
};
export default _default;
