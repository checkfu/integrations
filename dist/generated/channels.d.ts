export declare const channels: {
    readonly discord: {
        readonly name: "Discord";
        readonly channel: {
            readonly protocol: "discord-interactions";
            readonly apiBaseUrl: "https://discord.com/api/v10";
            readonly toleranceSeconds: 300;
        };
    };
    readonly telegram: {
        readonly name: "Telegram";
        readonly channel: {
            readonly protocol: "catalog";
            readonly maxReplyCharacters: 4096;
        };
        readonly surface: {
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
        };
    };
};
