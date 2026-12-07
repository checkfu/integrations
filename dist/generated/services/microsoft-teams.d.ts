declare const _default: {
    readonly format: 1;
    readonly id: "microsoft-teams";
    readonly name: "Microsoft Teams";
    readonly reference: {
        readonly domain: "microsoft.com";
        readonly categories: readonly ["messaging"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://smba.trafficmanager.net";
                readonly accepts: readonly [{
                    readonly credential: "bot";
                }];
                readonly actions: readonly [{
                    readonly name: "send_to_conversation";
                    readonly request: "POST /teams/v3/conversations/{conversationId}/activities";
                    readonly summary: "Sends an activity (message) to the specified conversation; it is appended to the end of the conversation. The body is an Activity, such as {\"type\": \"message\", \"text\": \"...\"}.";
                    readonly input: {
                        readonly type: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The activity's type; message for a message.";
                        };
                        readonly text: {
                            readonly type: "string";
                            readonly description: "The text of the message.";
                        };
                    };
                }];
                readonly refused: readonly [{
                    readonly status: 401;
                }];
            };
            readonly events: {
                readonly by_hand: true;
                readonly accepts: readonly [{
                    readonly credential: "app_id";
                }];
                readonly requires: "An Azure Bot resource with the Microsoft Teams channel, whose messaging endpoint Teams can reach over HTTPS, and a Teams app whose manifest names the bot's App ID.";
                readonly setup: readonly ["Copy the bot's Microsoft App ID into the box below and connect.", "In Azure, enter this address as the web address where your bot is hosted: {events_url}", "On the Azure Bot resource blade, open Channels and select Microsoft Teams: agree to the terms of service, select the cloud environment on the Messaging tab, and select Apply.", "Add the bot to Teams as part of a Teams app whose manifest lists its App ID as botId, with the scopes personal, team and groupChat."];
                readonly verify: {
                    readonly type: "jwt";
                    readonly header: "Authorization";
                    readonly keys: "https://login.botframework.com/v1/.well-known/keys";
                    readonly algorithm: "RS256";
                    readonly issuer: "https://api.botframework.com";
                    readonly skew_seconds: 300;
                    readonly keys_max_age_seconds: 86400;
                    readonly claims: {
                        readonly serviceurl: "{body.serviceUrl}";
                    };
                    readonly endorsement: "{body.channelId}";
                };
                readonly event_type: "{body.type}";
                readonly event_id: "{body.id}";
                readonly occurred_at: {
                    readonly value: "{body.timestamp}";
                    readonly unit: "iso";
                };
                readonly types: readonly [{
                    readonly type: "message";
                    readonly summary: "A person sent the bot a message, in a personal chat, a group chat or a channel.";
                }];
            };
            readonly channel: {
                readonly route: "{body.channelData.tenant.id}";
                readonly base: "{body.serviceUrl}";
                readonly messages: readonly [{
                    readonly event: "message";
                    readonly when: {
                        readonly "{body.conversation.conversationType}": "personal";
                    };
                    readonly kind: "direct";
                    readonly space: "{body.conversation.id}";
                    readonly id: "{body.id}";
                    readonly sender: "{body.from.id}";
                    readonly text: "{body.text}";
                }, {
                    readonly event: "message";
                    readonly when: {
                        readonly "{body.conversation.conversationType}": "groupChat";
                    };
                    readonly kind: "shared";
                    readonly space: "{body.conversation.id}";
                    readonly id: "{body.id}";
                    readonly sender: "{body.from.id}";
                    readonly text: "{body.text}";
                }, {
                    readonly event: "message";
                    readonly when: {
                        readonly "{body.conversation.conversationType}": "channel";
                    };
                    readonly kind: "shared";
                    readonly space: "{body.conversation.id}";
                    readonly id: "{body.id}";
                    readonly sender: "{body.from.id}";
                    readonly text: "{body.text}";
                }];
                readonly reply: {
                    readonly credential: "bot";
                    readonly request: "POST /v3/conversations/{address.space}/activities";
                    readonly body: {
                        readonly type: "message";
                        readonly text: "{text}";
                    };
                    readonly error: "{body.error.message}";
                };
            };
        };
        readonly settings: readonly [{
            readonly id: "tenant";
            readonly label: "App tenant ID";
            readonly pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$";
            readonly placeholder: "00000000-0000-0000-0000-000000000000";
            readonly help: "The bot's App Tenant ID, which you can copy from the Azure Bot's Configuration blade.";
        }];
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "settings.dotted_path_value";
            readonly detail: "A multi-tenant bot asks for its token at login.microsoftonline.com/botframework.com, and a setting cannot hold a value with dots, so only single-tenant bots are described. A bot whose identity is a user-assigned managed identity gets its token from its host's MSI endpoint instead, which is not described.";
        }];
        readonly credentials: {
            readonly bot: {
                readonly type: "client_credentials";
                readonly label: "Bot's App ID and password";
                readonly permissions: "Acts as the bot itself, with no person signing in: it can send messages into the Teams conversations the bot is part of, through the Bot Connector service. It cannot read anything the bot was not sent.";
                readonly token_url: "https://login.microsoftonline.com/{tenant}/oauth2/v2.0/token";
                readonly scopes: readonly ["https://api.botframework.com/.default"];
                readonly client: {
                    readonly setup: readonly ["In the Azure portal, create an Azure Bot resource: Create a resource, search for bot, choose the Azure Bot card, then Create. Under Microsoft App ID, manage the bot's identity as a single-tenant app.", "Open the bot's Configuration blade, choose Manage next to Microsoft App ID, then Certificates + secrets, and create a new client secret. Record its value at once.", "Enter the Microsoft App ID as the client ID and the secret's value as the client secret below, and the bot's tenant ID as the App tenant ID."];
                };
            };
            readonly app_id: {
                readonly type: "secret";
                readonly label: "Microsoft App ID";
                readonly permissions: "Says which bot a request from the Bot Connector is meant for: a token addressed to another bot is refused. Grants no access to Teams.";
                readonly fields: readonly [{
                    readonly id: "app_id";
                    readonly label: "Microsoft App ID";
                    readonly pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$";
                    readonly placeholder: "00000000-0000-0000-0000-000000000000";
                    readonly help: "The same Microsoft App ID as above, which you can copy from the Azure Bot's Configuration blade.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.microsoft.com/en-us/microsoft-teams/group-chat-software", "https://learn.microsoft.com/en-us/microsoftteams/platform/", "https://learn.microsoft.com/en-us/microsoftteams/platform/developer-announcements", "https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks"];
            };
            readonly settings: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://learn.microsoft.com/en-us/azure/bot-service/rest-api/bot-framework-rest-connector-authentication", "https://learn.microsoft.com/en-us/azure/bot-service/bot-service-quickstart-registration"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://learn.microsoft.com/en-us/azure/bot-service/rest-api/bot-framework-rest-connector-authentication", "https://learn.microsoft.com/en-us/azure/bot-service/bot-service-quickstart-registration", "https://learn.microsoft.com/en-us/microsoft-365/extensibility/schema/root-bots?view=m365-app-1.31"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://learn.microsoft.com/en-us/azure/bot-service/rest-api/bot-framework-rest-connector-api-reference", "https://learn.microsoft.com/en-us/azure/bot-service/rest-api/bot-framework-rest-connector-send-and-receive-messages", "https://learn.microsoft.com/en-us/microsoftteams/platform/bots/build-conversational-capability"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://learn.microsoft.com/en-us/azure/bot-service/rest-api/bot-framework-rest-connector-authentication", "https://login.botframework.com/v1/.well-known/openidconfiguration", "https://raw.githubusercontent.com/microsoft/botframework-sdk/main/specs/botframework-activity/botframework-activity.md", "https://learn.microsoft.com/en-us/azure/bot-service/bot-service-quickstart-registration", "https://learn.microsoft.com/en-us/azure/bot-service/channel-connect-teams", "https://raw.githubusercontent.com/microsoft/botbuilder-js/main/libraries/botframework-connector/src/auth/authenticationConstants.ts"];
            };
            readonly channel: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://learn.microsoft.com/en-us/microsoftteams/platform/bots/build-conversational-capability", "https://learn.microsoft.com/en-us/microsoftteams/platform/bots/how-to/conversations/channel-and-group-conversations", "https://learn.microsoft.com/en-us/previous-versions/microsoftteams/platform/resources/bot-v3/bot-conversations/bots-conv-channel", "https://learn.microsoft.com/en-us/azure/bot-service/rest-api/bot-framework-rest-connector-send-and-receive-messages"];
            };
        };
    };
};
export default _default;
