export const channels = {
    "discord": {
        "name": "Discord",
        "channel": {
            "protocol": "discord-interactions",
            "apiBaseUrl": "https://discord.com/api/v10",
            "toleranceSeconds": 300
        }
    },
    "telegram": {
        "name": "Telegram",
        "channel": {
            "protocol": "catalog",
            "maxReplyCharacters": 4096
        },
        "surface": {
            "messages": [
                {
                    "event": "message",
                    "when": {
                        "{body.message.chat.type}": "private"
                    },
                    "kind": "direct",
                    "space": "{body.message.chat.id}",
                    "thread": [
                        "{body.message.message_thread_id}"
                    ],
                    "id": "{body.message.chat.id}:{body.message.message_id}",
                    "sender": "{body.message.from.id}",
                    "text": "{body.message.text}"
                },
                {
                    "event": "message",
                    "kind": "shared",
                    "space": "{body.message.chat.id}",
                    "thread": [
                        "{body.message.message_thread_id}"
                    ],
                    "id": "{body.message.chat.id}:{body.message.message_id}",
                    "sender": "{body.message.from.id}",
                    "text": "{body.message.text}"
                }
            ],
            "reply": {
                "credential": "bot_token",
                "request": "POST /sendMessage",
                "body": {
                    "chat_id": "{address.space}",
                    "message_thread_id": "{address.thread}",
                    "text": "{text}"
                },
                "expect": {
                    "ok": true
                },
                "id": "{body.result.message_id}",
                "error": "{body.description}"
            }
        }
    }
};
