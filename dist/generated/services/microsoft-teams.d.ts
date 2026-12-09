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
                readonly resource_notification: {
                    readonly examples: readonly [{
                        readonly from: "https://learn.microsoft.com/en-us/graph/teams-changenotifications-chatmessage#notifications-without-resource-data";
                        readonly inputs: {
                            readonly team: "fbe2bf47-16c8-47cf-b4a5-4b9b187c508b";
                            readonly channel: "19:4a95f7d8db4c4e7fae857bcebe0623e6@thread.tacv2";
                        };
                        readonly tenant: "2432b57b-0abd-43db-aa7b-16eadd115d34";
                        readonly subscription: "9f9d1ed0-c9cc-42e7-8d80-a7fc4b0cda3c";
                        readonly secret: "fixture-registration-state";
                        readonly notification: {
                            readonly value: readonly [{
                                readonly subscriptionId: "9f9d1ed0-c9cc-42e7-8d80-a7fc4b0cda3c";
                                readonly tenantId: "2432b57b-0abd-43db-aa7b-16eadd115d34";
                                readonly clientState: "fixture-registration-state";
                                readonly changeType: "created";
                                readonly resource: "teams('fbe2bf47-16c8-47cf-b4a5-4b9b187c508b')/channels('19:4a95f7d8db4c4e7fae857bcebe0623e6@thread.tacv2')/messages('1612293113399')";
                                readonly resourceData: {
                                    readonly id: "1612293113399";
                                };
                            }];
                        };
                        readonly response: {
                            readonly id: "1612293113399";
                            readonly channelIdentity: {
                                readonly teamId: "fbe2bf47-16c8-47cf-b4a5-4b9b187c508b";
                                readonly channelId: "19:4a95f7d8db4c4e7fae857bcebe0623e6@thread.tacv2";
                            };
                            readonly replyToId: null;
                            readonly deletedDateTime: null;
                            readonly createdDateTime: "2021-02-02T18:11:53.399Z";
                            readonly messageType: "message";
                            readonly from: {
                                readonly user: {
                                    readonly id: "8ea0e38b-efb3-4757-924a-5f94061cf8c2";
                                };
                            };
                            readonly body: {
                                readonly content: "Canonical message";
                                readonly contentType: "text";
                            };
                        };
                        readonly expected: {
                            readonly url: "https://graph.microsoft.com/v1.0/teams/fbe2bf47-16c8-47cf-b4a5-4b9b187c508b/channels/19%3A4a95f7d8db4c4e7fae857bcebe0623e6%40thread.tacv2/messages/1612293113399";
                            readonly id: "1612293113399";
                            readonly sender: "8ea0e38b-efb3-4757-924a-5f94061cf8c2";
                            readonly content: "Canonical message";
                            readonly format: "text";
                            readonly occurred_at: "2021-02-02T18:11:53.399Z";
                        };
                    }];
                    readonly base_url: "https://graph.microsoft.com";
                    readonly credential: "graph_channel";
                    readonly inputs: {
                        readonly team: "^[0-9a-fA-F]{8}-(?:[0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$";
                        readonly channel: "^19:[A-Za-z0-9_-]+@thread[.][A-Za-z0-9.]+$";
                    };
                    readonly id_pattern: "^[0-9]{1,24}$";
                    readonly request: "/v1.0/teams/{team}/channels/{channel}/messages/{id}";
                    readonly resource_template: "teams('{team}')/channels('{channel}')/messages('{id}')";
                    readonly registration: {
                        readonly collection: "/v1.0/subscriptions";
                        readonly resource: "/teams/{team}/channels/{channel}/messages";
                        readonly min_lifetime_seconds: 2700;
                        readonly max_lifetime_seconds: 259200;
                        readonly validation_query: "validationToken";
                        readonly setup: {
                            readonly tenant_label: "Tenant ID";
                            readonly input_labels: {
                                readonly team: "Team ID";
                                readonly channel: "Channel ID";
                            };
                        };
                        readonly list: {
                            readonly items: "value";
                            readonly next_link: "@odata.nextLink";
                            readonly cursor_query: readonly ["$skiptoken", "$skip"];
                        };
                        readonly create: {
                            readonly resource: "{resource}";
                            readonly changeType: "created";
                            readonly notificationUrl: "{callback}";
                            readonly lifecycleNotificationUrl: "{lifecycle_callback}";
                            readonly includeResourceData: false;
                            readonly expirationDateTime: "{expires_at}";
                            readonly clientState: "{secret}";
                        };
                        readonly renew: {
                            readonly expirationDateTime: "{expires_at}";
                        };
                        readonly receipt: {
                            readonly id: "id";
                            readonly resource: "resource";
                            readonly callback: "notificationUrl";
                            readonly lifecycle_callback: "lifecycleNotificationUrl";
                            readonly creator: "creatorId";
                            readonly expires_at: "expirationDateTime";
                            readonly token: "clientState";
                            readonly when: {
                                readonly changeType: "created";
                            };
                        };
                        readonly lifecycle: {
                            readonly event: "lifecycleEvent";
                            readonly actions: {
                                readonly reauthorizationRequired: "renew";
                                readonly subscriptionRemoved: "recreate";
                            };
                        };
                    };
                    readonly notification: {
                        readonly items: "value";
                        readonly token: "clientState";
                        readonly token_max_length: 128;
                        readonly subscription: "subscriptionId";
                        readonly tenant: "tenantId";
                        readonly resource: "resource";
                        readonly id: "resourceData.id";
                        readonly when: {
                            readonly changeType: "created";
                        };
                    };
                    readonly response: {
                        readonly inputs: {
                            readonly team: "channelIdentity.teamId";
                            readonly channel: "channelIdentity.channelId";
                        };
                        readonly id: "id";
                        readonly sender: "from.user.id";
                        readonly text: "body.content";
                        readonly content_format: "body.contentType";
                        readonly occurred_at: "createdDateTime";
                        readonly when: {
                            readonly messageType: "message";
                            readonly deletedDateTime: null;
                            readonly replyToId: null;
                        };
                    };
                    readonly reply: {
                        readonly suffix: "/replies";
                        readonly body: {
                            readonly body: {
                                readonly contentType: "text";
                                readonly content: "{text}";
                            };
                        };
                        readonly id: "id";
                        readonly parent: "replyToId";
                        readonly sender: "from.user.id";
                        readonly tenant: "from.user.tenantId";
                        readonly identity: {
                            readonly request: "/v1.0/me";
                            readonly id: "id";
                        };
                    };
                };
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
            readonly surface: "channel";
            readonly needs: "channel.graph_subscription_host";
            readonly detail: "Basic Graph channel-message notifications locate a root message to read with the scoped Graph credential. Subscription lifecycle, checked reply identity, and live tenant delivery remain to be qualified.";
        }, {
            readonly surface: "api";
            readonly needs: "api.credential_check";
            readonly detail: "A Connector read requires an Entra-issued Bot Connector token and the service URL and conversation of an installed bot. Verify a read against that authorized conversation before enabling a check. The separate Microsoft Graph channel credential targets another API.";
        }, {
            readonly surface: "api";
            readonly needs: "settings.dotted_path_value";
            readonly detail: "A multi-tenant bot asks for its token at login.microsoftonline.com/botframework.com, and a setting cannot hold a value with dots, so only single-tenant bots are described. A bot whose identity is a user-assigned managed identity gets its token from its host's MSI endpoint instead, which is not described.";
        }];
        readonly credentials: {
            readonly graph_channel: {
                readonly type: "oauth";
                readonly label: "Microsoft Graph channel access";
                readonly permissions: "Read channel messages and subscribe to changes through Microsoft Graph as the signed-in work or school user. ChannelMessage.Send lets the host send replies as that user.";
                readonly authorization_url: "https://login.microsoftonline.com/organizations/oauth2/v2.0/authorize";
                readonly token_url: "https://login.microsoftonline.com/organizations/oauth2/v2.0/token";
                readonly scopes: readonly ["ChannelMessage.Read.All", "ChannelMessage.Send", "User.Read", "offline_access"];
            };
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
                readonly read: "2026-12-09";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/teams-changenotifications-chatmessage", "https://learn.microsoft.com/en-us/graph/api/resources/subscription", "https://learn.microsoft.com/en-us/graph/api/subscription-list", "https://learn.microsoft.com/en-us/graph/paging", "https://learn.microsoft.com/en-us/graph/change-notifications-delivery-webhooks", "https://learn.microsoft.com/en-us/graph/change-notifications-lifecycle-events", "https://learn.microsoft.com/en-us/graph/api/chatmessage-get?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/chatmessage-post-replies?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/user-get?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/microsoftteams/platform/bots/build-conversational-capability", "https://learn.microsoft.com/en-us/microsoftteams/platform/bots/how-to/conversations/channel-and-group-conversations", "https://learn.microsoft.com/en-us/previous-versions/microsoftteams/platform/resources/bot-v3/bot-conversations/bots-conv-channel", "https://learn.microsoft.com/en-us/azure/bot-service/rest-api/bot-framework-rest-connector-send-and-receive-messages"];
            };
        };
    };
};
export default _default;
