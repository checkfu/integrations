export default {
    "format": 1,
    "id": "microsoft-teams",
    "name": "Microsoft Teams",
    "reference": {
        "domain": "microsoft.com",
        "categories": [
            "messaging"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://smba.trafficmanager.net",
                "accepts": [
                    {
                        "credential": "bot"
                    }
                ],
                "actions": [
                    {
                        "name": "send_to_conversation",
                        "request": "POST /teams/v3/conversations/{conversationId}/activities",
                        "summary": "Sends an activity (message) to the specified conversation; it is appended to the end of the conversation. The body is an Activity, such as {\"type\": \"message\", \"text\": \"...\"}.",
                        "input": {
                            "type": {
                                "type": "string",
                                "required": true,
                                "description": "The activity's type; message for a message."
                            },
                            "text": {
                                "type": "string",
                                "description": "The text of the message."
                            }
                        }
                    }
                ],
                "refused": [
                    {
                        "status": 401
                    }
                ]
            },
            "events": {
                "by_hand": true,
                "accepts": [
                    {
                        "credential": "app_id"
                    }
                ],
                "requires": "An Azure Bot resource with the Microsoft Teams channel, whose messaging endpoint Teams can reach over HTTPS, and a Teams app whose manifest names the bot's App ID.",
                "setup": [
                    "Copy the bot's Microsoft App ID into the box below and connect.",
                    "In Azure, enter this address as the web address where your bot is hosted: {events_url}",
                    "On the Azure Bot resource blade, open Channels and select Microsoft Teams: agree to the terms of service, select the cloud environment on the Messaging tab, and select Apply.",
                    "Add the bot to Teams as part of a Teams app whose manifest lists its App ID as botId, with the scopes personal, team and groupChat."
                ],
                "verify": {
                    "type": "jwt",
                    "header": "Authorization",
                    "keys": "https://login.botframework.com/v1/.well-known/keys",
                    "algorithm": "RS256",
                    "issuer": "https://api.botframework.com",
                    "skew_seconds": 300,
                    "keys_max_age_seconds": 86400,
                    "claims": {
                        "serviceurl": "{body.serviceUrl}"
                    },
                    "endorsement": "{body.channelId}"
                },
                "event_type": "{body.type}",
                "event_id": "{body.id}",
                "occurred_at": {
                    "value": "{body.timestamp}",
                    "unit": "iso"
                },
                "types": [
                    {
                        "type": "message",
                        "summary": "A person sent the bot a message, in a personal chat, a group chat or a channel."
                    }
                ]
            },
            "channel": {
                "resource_notification": {
                    "examples": [
                        {
                            "from": "https://learn.microsoft.com/en-us/graph/teams-changenotifications-chatmessage#notifications-without-resource-data",
                            "inputs": {
                                "team": "fbe2bf47-16c8-47cf-b4a5-4b9b187c508b",
                                "channel": "19:4a95f7d8db4c4e7fae857bcebe0623e6@thread.tacv2"
                            },
                            "tenant": "2432b57b-0abd-43db-aa7b-16eadd115d34",
                            "subscription": "9f9d1ed0-c9cc-42e7-8d80-a7fc4b0cda3c",
                            "secret": "fixture-registration-state",
                            "notification": {
                                "value": [
                                    {
                                        "subscriptionId": "9f9d1ed0-c9cc-42e7-8d80-a7fc4b0cda3c",
                                        "tenantId": "2432b57b-0abd-43db-aa7b-16eadd115d34",
                                        "clientState": "fixture-registration-state",
                                        "changeType": "created",
                                        "resource": "teams('fbe2bf47-16c8-47cf-b4a5-4b9b187c508b')/channels('19:4a95f7d8db4c4e7fae857bcebe0623e6@thread.tacv2')/messages('1612293113399')",
                                        "resourceData": {
                                            "id": "1612293113399"
                                        }
                                    }
                                ]
                            },
                            "response": {
                                "id": "1612293113399",
                                "channelIdentity": {
                                    "teamId": "fbe2bf47-16c8-47cf-b4a5-4b9b187c508b",
                                    "channelId": "19:4a95f7d8db4c4e7fae857bcebe0623e6@thread.tacv2"
                                },
                                "replyToId": null,
                                "deletedDateTime": null,
                                "createdDateTime": "2021-02-02T18:11:53.399Z",
                                "messageType": "message",
                                "from": {
                                    "user": {
                                        "id": "8ea0e38b-efb3-4757-924a-5f94061cf8c2"
                                    }
                                },
                                "body": {
                                    "content": "Canonical message",
                                    "contentType": "text"
                                }
                            },
                            "expected": {
                                "url": "https://graph.microsoft.com/v1.0/teams/fbe2bf47-16c8-47cf-b4a5-4b9b187c508b/channels/19%3A4a95f7d8db4c4e7fae857bcebe0623e6%40thread.tacv2/messages/1612293113399",
                                "id": "1612293113399",
                                "sender": "8ea0e38b-efb3-4757-924a-5f94061cf8c2",
                                "content": "Canonical message",
                                "format": "text",
                                "occurred_at": "2021-02-02T18:11:53.399Z"
                            }
                        }
                    ],
                    "base_url": "https://graph.microsoft.com",
                    "credential": "graph_channel",
                    "inputs": {
                        "team": "^[0-9a-fA-F]{8}-(?:[0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$",
                        "channel": "^19:[A-Za-z0-9_-]+@thread[.][A-Za-z0-9.]+$"
                    },
                    "id_pattern": "^[0-9]{1,24}$",
                    "request": "/v1.0/teams/{team}/channels/{channel}/messages/{id}",
                    "resource_template": "teams('{team}')/channels('{channel}')/messages('{id}')",
                    "registration": {
                        "collection": "/v1.0/subscriptions",
                        "resource": "/teams/{team}/channels/{channel}/messages",
                        "min_lifetime_seconds": 2700,
                        "max_lifetime_seconds": 259200,
                        "validation_query": "validationToken",
                        "setup": {
                            "tenant_label": "Tenant ID",
                            "input_labels": {
                                "team": "Team ID",
                                "channel": "Channel ID"
                            }
                        },
                        "list": {
                            "items": "value",
                            "next_link": "@odata.nextLink",
                            "cursor_query": [
                                "$skiptoken",
                                "$skip"
                            ]
                        },
                        "create": {
                            "resource": "{resource}",
                            "changeType": "created",
                            "notificationUrl": "{callback}",
                            "lifecycleNotificationUrl": "{lifecycle_callback}",
                            "includeResourceData": false,
                            "expirationDateTime": "{expires_at}",
                            "clientState": "{secret}"
                        },
                        "renew": {
                            "expirationDateTime": "{expires_at}"
                        },
                        "receipt": {
                            "id": "id",
                            "resource": "resource",
                            "callback": "notificationUrl",
                            "lifecycle_callback": "lifecycleNotificationUrl",
                            "creator": "creatorId",
                            "expires_at": "expirationDateTime",
                            "token": "clientState",
                            "when": {
                                "changeType": "created"
                            }
                        },
                        "lifecycle": {
                            "event": "lifecycleEvent",
                            "actions": {
                                "reauthorizationRequired": "renew",
                                "subscriptionRemoved": "recreate"
                            }
                        }
                    },
                    "notification": {
                        "items": "value",
                        "token": "clientState",
                        "token_max_length": 128,
                        "subscription": "subscriptionId",
                        "tenant": "tenantId",
                        "resource": "resource",
                        "id": "resourceData.id",
                        "when": {
                            "changeType": "created"
                        }
                    },
                    "response": {
                        "inputs": {
                            "team": "channelIdentity.teamId",
                            "channel": "channelIdentity.channelId"
                        },
                        "id": "id",
                        "sender": "from.user.id",
                        "text": "body.content",
                        "content_format": "body.contentType",
                        "occurred_at": "createdDateTime",
                        "when": {
                            "messageType": "message",
                            "deletedDateTime": null,
                            "replyToId": null
                        }
                    },
                    "reply": {
                        "suffix": "/replies",
                        "body": {
                            "body": {
                                "contentType": "text",
                                "content": "{text}"
                            }
                        },
                        "id": "id",
                        "parent": "replyToId",
                        "sender": "from.user.id",
                        "tenant": "from.user.tenantId",
                        "identity": {
                            "request": "/v1.0/me",
                            "id": "id"
                        }
                    }
                },
                "route": "{body.channelData.tenant.id}",
                "base": "{body.serviceUrl}",
                "messages": [
                    {
                        "event": "message",
                        "when": {
                            "{body.conversation.conversationType}": "personal"
                        },
                        "kind": "direct",
                        "space": "{body.conversation.id}",
                        "id": "{body.id}",
                        "sender": "{body.from.id}",
                        "text": "{body.text}"
                    },
                    {
                        "event": "message",
                        "when": {
                            "{body.conversation.conversationType}": "groupChat"
                        },
                        "kind": "shared",
                        "space": "{body.conversation.id}",
                        "id": "{body.id}",
                        "sender": "{body.from.id}",
                        "text": "{body.text}"
                    },
                    {
                        "event": "message",
                        "when": {
                            "{body.conversation.conversationType}": "channel"
                        },
                        "kind": "shared",
                        "space": "{body.conversation.id}",
                        "id": "{body.id}",
                        "sender": "{body.from.id}",
                        "text": "{body.text}"
                    }
                ],
                "reply": {
                    "credential": "bot",
                    "request": "POST /v3/conversations/{address.space}/activities",
                    "body": {
                        "type": "message",
                        "text": "{text}"
                    },
                    "error": "{body.error.message}"
                }
            }
        },
        "settings": [
            {
                "id": "tenant",
                "label": "App tenant ID",
                "pattern": "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
                "placeholder": "00000000-0000-0000-0000-000000000000",
                "help": "The bot's App Tenant ID, which you can copy from the Azure Bot's Configuration blade."
            }
        ],
        "gaps": [
            {
                "surface": "channel",
                "needs": "channel.graph_subscription_host",
                "detail": "Basic Graph channel-message notifications locate a root message to read with the scoped Graph credential. Subscription lifecycle, checked reply identity, and live tenant delivery remain to be qualified."
            },
            {
                "surface": "api",
                "needs": "api.credential_check",
                "detail": "A Connector read requires an Entra-issued Bot Connector token and the service URL and conversation of an installed bot. Verify a read against that authorized conversation before enabling a check. The separate Microsoft Graph channel credential targets another API."
            },
            {
                "surface": "api",
                "needs": "settings.dotted_path_value",
                "detail": "A multi-tenant bot asks for its token at login.microsoftonline.com/botframework.com, and a setting cannot hold a value with dots, so only single-tenant bots are described. A bot whose identity is a user-assigned managed identity gets its token from its host's MSI endpoint instead, which is not described."
            }
        ],
        "credentials": {
            "graph_channel": {
                "type": "oauth",
                "label": "Microsoft Graph channel access",
                "permissions": "Read channel messages and subscribe to changes through Microsoft Graph as the signed-in work or school user. ChannelMessage.Send lets the host send replies as that user.",
                "authorization_url": "https://login.microsoftonline.com/organizations/oauth2/v2.0/authorize",
                "token_url": "https://login.microsoftonline.com/organizations/oauth2/v2.0/token",
                "scopes": [
                    "ChannelMessage.Read.All",
                    "ChannelMessage.Send",
                    "User.Read",
                    "offline_access"
                ]
            },
            "bot": {
                "type": "client_credentials",
                "label": "Bot's App ID and password",
                "permissions": "Acts as the bot itself, with no person signing in: it can send messages into the Teams conversations the bot is part of, through the Bot Connector service. It cannot read anything the bot was not sent.",
                "token_url": "https://login.microsoftonline.com/{tenant}/oauth2/v2.0/token",
                "scopes": [
                    "https://api.botframework.com/.default"
                ],
                "client": {
                    "setup": [
                        "In the Azure portal, create an Azure Bot resource: Create a resource, search for bot, choose the Azure Bot card, then Create. Under Microsoft App ID, manage the bot's identity as a single-tenant app.",
                        "Open the bot's Configuration blade, choose Manage next to Microsoft App ID, then Certificates + secrets, and create a new client secret. Record its value at once.",
                        "Enter the Microsoft App ID as the client ID and the secret's value as the client secret below, and the bot's tenant ID as the App tenant ID."
                    ]
                }
            },
            "app_id": {
                "type": "secret",
                "label": "Microsoft App ID",
                "permissions": "Says which bot a request from the Bot Connector is meant for: a token addressed to another bot is refused. Grants no access to Teams.",
                "fields": [
                    {
                        "id": "app_id",
                        "label": "Microsoft App ID",
                        "pattern": "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
                        "placeholder": "00000000-0000-0000-0000-000000000000",
                        "help": "The same Microsoft App ID as above, which you can copy from the Azure Bot's Configuration blade."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.microsoft.com/en-us/microsoft-teams/group-chat-software",
                    "https://learn.microsoft.com/en-us/microsoftteams/platform/",
                    "https://learn.microsoft.com/en-us/microsoftteams/platform/developer-announcements",
                    "https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks"
                ]
            },
            "settings": {
                "read": "2026-11-29",
                "from": [
                    "https://learn.microsoft.com/en-us/azure/bot-service/rest-api/bot-framework-rest-connector-authentication",
                    "https://learn.microsoft.com/en-us/azure/bot-service/bot-service-quickstart-registration"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://learn.microsoft.com/en-us/azure/bot-service/rest-api/bot-framework-rest-connector-authentication",
                    "https://learn.microsoft.com/en-us/azure/bot-service/bot-service-quickstart-registration",
                    "https://learn.microsoft.com/en-us/microsoft-365/extensibility/schema/root-bots?view=m365-app-1.31"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://learn.microsoft.com/en-us/azure/bot-service/rest-api/bot-framework-rest-connector-api-reference",
                    "https://learn.microsoft.com/en-us/azure/bot-service/rest-api/bot-framework-rest-connector-send-and-receive-messages",
                    "https://learn.microsoft.com/en-us/microsoftteams/platform/bots/build-conversational-capability"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://learn.microsoft.com/en-us/azure/bot-service/rest-api/bot-framework-rest-connector-authentication",
                    "https://login.botframework.com/v1/.well-known/openidconfiguration",
                    "https://raw.githubusercontent.com/microsoft/botframework-sdk/main/specs/botframework-activity/botframework-activity.md",
                    "https://learn.microsoft.com/en-us/azure/bot-service/bot-service-quickstart-registration",
                    "https://learn.microsoft.com/en-us/azure/bot-service/channel-connect-teams",
                    "https://raw.githubusercontent.com/microsoft/botbuilder-js/main/libraries/botframework-connector/src/auth/authenticationConstants.ts"
                ]
            },
            "channel": {
                "read": "2026-12-09",
                "from": [
                    "https://learn.microsoft.com/en-us/graph/teams-changenotifications-chatmessage",
                    "https://learn.microsoft.com/en-us/graph/api/resources/subscription",
                    "https://learn.microsoft.com/en-us/graph/api/subscription-list",
                    "https://learn.microsoft.com/en-us/graph/paging",
                    "https://learn.microsoft.com/en-us/graph/change-notifications-delivery-webhooks",
                    "https://learn.microsoft.com/en-us/graph/change-notifications-lifecycle-events",
                    "https://learn.microsoft.com/en-us/graph/api/chatmessage-get?view=graph-rest-1.0",
                    "https://learn.microsoft.com/en-us/graph/api/chatmessage-post-replies?view=graph-rest-1.0",
                    "https://learn.microsoft.com/en-us/graph/api/user-get?view=graph-rest-1.0",
                    "https://learn.microsoft.com/en-us/microsoftteams/platform/bots/build-conversational-capability",
                    "https://learn.microsoft.com/en-us/microsoftteams/platform/bots/how-to/conversations/channel-and-group-conversations",
                    "https://learn.microsoft.com/en-us/previous-versions/microsoftteams/platform/resources/bot-v3/bot-conversations/bots-conv-channel",
                    "https://learn.microsoft.com/en-us/azure/bot-service/rest-api/bot-framework-rest-connector-send-and-receive-messages"
                ]
            }
        }
    }
};
