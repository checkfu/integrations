declare const _default: {
    readonly format: 1;
    readonly id: "discord";
    readonly name: "Discord";
    readonly surfaces: {
        readonly channel: {
            readonly protocol: "discord-interactions";
            readonly apiBaseUrl: "https://discord.com/api/v10";
            readonly toleranceSeconds: 300;
            readonly maxReplyCharacters: 2000;
        };
    };
    readonly reference: {
        readonly domain: "discord.com";
        readonly categories: readonly ["messaging"];
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/discord/discord-api-spec/main/specs/openapi.json";
                readonly document_base_url: "https://discord.com/api/v10";
                readonly document_operations: readonly ["get_my_user"];
                readonly base_url: "https://discord.com";
                readonly headers: {
                    readonly "User-Agent": "DiscordBot ({host_url}, {host_version})";
                };
                readonly accepts: readonly [{
                    readonly credential: "bot_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bot {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/v10/users/@me";
                    readonly account: "{username}";
                };
            };
            readonly events: {
                readonly by_hand: true;
                readonly accepts: readonly [{
                    readonly credential: "public_key";
                }];
                readonly requires: "An application with an Interactions Endpoint URL that Discord can reach over HTTPS, and a slash command with a text option for people to write to the agent with. Discord sends interactions to that address instead of over the Gateway once it is saved.";
                readonly setup: readonly ["Open your app in the Discord Developer Portal. On General Information, copy the Public Key into the box below and connect.", "Paste this address into the Interactions Endpoint URL field on the same page and save: {events_url}", "Discord checks the address with a PING, and with requests signed wrongly on purpose; both are answered for you, and the address saves.", "Register a command people write to the agent with, such as /ask with one required text option (type 3), by POST /applications/{application.id}/commands with the bot token. Give it contexts [0, 1] so it works in servers and in a direct message with the bot.", "Install the app to a server with an install link whose scope includes applications.commands."];
                readonly verify: {
                    readonly type: "ed25519";
                    readonly encoding: "hex";
                    readonly header: "X-Signature-Ed25519";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{header.X-Signature-Timestamp}{body}";
                    readonly secret: {
                        readonly decode: "hex";
                    };
                };
                readonly handshake: {
                    readonly when: {
                        readonly method: "POST";
                        readonly values: {
                            readonly "{body.type}": "1";
                        };
                    };
                    readonly verify: true;
                    readonly respond: {
                        readonly status: 200;
                        readonly headers: {
                            readonly "Content-Type": "application/json";
                        };
                        readonly body: "{\"type\":1}";
                    };
                };
                readonly event_type: "{body.type}";
                readonly event_id: "{body.id}";
                readonly ignore_types: readonly ["1"];
                readonly types: readonly [{
                    readonly type: "2";
                    readonly summary: "APPLICATION_COMMAND: a person used one of the app's commands.";
                }, {
                    readonly type: "3";
                    readonly summary: "MESSAGE_COMPONENT: a person used a component, such as a button or select menu, on one of the app's messages.";
                }, {
                    readonly type: "4";
                    readonly summary: "APPLICATION_COMMAND_AUTOCOMPLETE: a person is typing a command option that offers autocomplete.";
                }, {
                    readonly type: "5";
                    readonly summary: "MODAL_SUBMIT: a person submitted a modal the app showed.";
                }];
            };
            readonly channel: {
                readonly route: "{body.application_id}";
                readonly messages: readonly [{
                    readonly event: "2";
                    readonly when: {
                        readonly "{body.context}": "0";
                    };
                    readonly kind: "shared";
                    readonly space: "{body.channel_id}";
                    readonly thread: readonly ["{body.token}"];
                    readonly id: "{body.id}";
                    readonly sender: "{body.member.user.id}";
                    readonly text: "{body.data.options.0.value}";
                    readonly respond: {
                        readonly status: 200;
                        readonly headers: {
                            readonly "Content-Type": "application/json";
                        };
                        readonly body: "{\"type\":5}";
                    };
                }, {
                    readonly event: "2";
                    readonly when: {
                        readonly "{body.context}": "1";
                    };
                    readonly kind: "direct";
                    readonly space: "{body.channel_id}";
                    readonly thread: readonly ["{body.token}"];
                    readonly id: "{body.id}";
                    readonly sender: "{body.user.id}";
                    readonly text: "{body.data.options.0.value}";
                    readonly respond: {
                        readonly status: 200;
                        readonly headers: {
                            readonly "Content-Type": "application/json";
                        };
                        readonly body: "{\"type\":5}";
                    };
                }, {
                    readonly event: "2";
                    readonly when: {
                        readonly "{body.context}": "2";
                    };
                    readonly kind: "shared";
                    readonly space: "{body.channel_id}";
                    readonly thread: readonly ["{body.token}"];
                    readonly id: "{body.id}";
                    readonly sender: "{body.user.id}";
                    readonly text: "{body.data.options.0.value}";
                    readonly respond: {
                        readonly status: 200;
                        readonly headers: {
                            readonly "Content-Type": "application/json";
                        };
                        readonly body: "{\"type\":5}";
                    };
                }];
                readonly reply: {
                    readonly credential: "bot_token";
                    readonly request: "PATCH /api/v10/webhooks/{address.route}/{address.thread}/messages/@original";
                    readonly body: {
                        readonly content: "{text}";
                    };
                    readonly id: "{body.id}";
                    readonly error: "{body.message}";
                };
            };
        };
        readonly credentials: {
            readonly bot_token: {
                readonly type: "secret";
                readonly label: "Bot token";
                readonly permissions: "Acts as the app's bot user, with whatever permissions the bot was given in each server it was added to, and nothing else. It can read and write what those permissions allow, such as sending messages in channels the bot can see.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Bot token";
                    readonly secret: true;
                    readonly help: "In the Discord Developer Portal, open your app, then the Bot page; under Token, choose Reset Token to make a new one and copy it.";
                }];
            };
            readonly public_key: {
                readonly type: "secret";
                readonly label: "Application public key";
                readonly permissions: "Proves a request came from Discord. Grants no access to Discord.";
                readonly fields: readonly [{
                    readonly id: "public_key";
                    readonly label: "Public key";
                    readonly secret: true;
                    readonly help: "Shown on your app's General Information page in the Discord Developer Portal, as Public Key, written in hex.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://discord.com/", "https://discord.com/branding"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/reference.mdx", "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/interactions/overview.mdx", "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/quick-start/getting-started.mdx"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://raw.githubusercontent.com/discord/discord-api-spec/main/specs/openapi.json", "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/reference.mdx", "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/topics/opcodes-and-status-codes.mdx", "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/resources/user.mdx"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/interactions/overview.mdx", "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/interactions/receiving-and-responding.mdx", "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/events/webhook-events.mdx", "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/interactions/application-commands.mdx"];
            };
            readonly channel: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.discord.com/developers/resources/message#create-message", "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/interactions/receiving-and-responding.mdx", "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/resources/webhook.mdx", "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/resources/message.mdx"];
            };
        };
    };
};
export default _default;
