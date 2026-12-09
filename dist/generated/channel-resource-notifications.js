export const channel_resource_notifications = {
    "microsoft-teams": {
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
    }
};
