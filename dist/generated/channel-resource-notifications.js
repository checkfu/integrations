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
