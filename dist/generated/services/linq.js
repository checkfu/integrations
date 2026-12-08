export default {
    "format": 1,
    "id": "linq",
    "name": "Linq",
    "surfaces": {
        "webhook": {
            "setup": "import",
            "secretPrefixes": [
                "whsec_"
            ]
        }
    },
    "reference": {
        "domain": "linqapp.com",
        "categories": [
            "messaging"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Linq Partner API token",
                "permissions": "The token grants access to the Linq phone numbers and conversations assigned to it and manages the account's webhook subscriptions.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true,
                        "help": "Generate a V3 API token under API Overview in the Linq dashboard."
                    }
                ]
            },
            "signing_secret": {
                "type": "secret",
                "label": "Linq webhook signing secret",
                "permissions": "Verifies signed callbacks from one webhook subscription.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "help": "Copy the whsec_ signing secret returned when creating the webhook subscription."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.linqapp.com/channel/imessage/api/resources/chats/methods/list_chats/",
                "base_url": "https://api.linqapp.com/api/partner/v3",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /chats?limit=1",
                    "response_fields": [
                        "chats"
                    ]
                },
                "actions": [
                    {
                        "name": "list_recent_chats",
                        "request": "GET /chats?limit=20",
                        "summary": "Read one page of the authenticated partner's chats."
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "requires": "A Linq Partner account with an API token to manage subscriptions and an active messaging line to receive messages.",
                "setup": [
                    "Use this callback URL when creating the subscription from the Linq dashboard or Partner API: {events_url}",
                    "Subscribe to incoming messages and copy the signing secret returned on creation.",
                    "Bind the receiver to the Linq partner ID in the signed event envelope."
                ],
                "verify": {
                    "type": "standard_webhooks",
                    "tolerance_seconds": 300
                },
                "event_type": "{body.event_type}",
                "event_id": "{body.event_id}",
                "event_account": "{body.partner_id}",
                "occurred_at": {
                    "value": "{body.created_at}",
                    "unit": "iso"
                },
                "examples": [
                    {
                        "name": "Incoming message envelope signed with Standard Webhooks",
                        "source": "https://docs.linqapp.com/channel/imessage/guides/webhooks/",
                        "at": "2026-12-07T00:00:00Z",
                        "secret": "whsec_CAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAg=",
                        "headers": {
                            "webhook-id": "f8041736-d04f-467a-8217-825dbea28d30",
                            "webhook-timestamp": "1796601600",
                            "webhook-signature": "v1,LDQBb1jpI0/rMC3AjTlo4kEJfkimcd3kI8BeCaIwsbI="
                        },
                        "body": "{\"api_version\":\"v3\",\"webhook_version\":\"2026-02-03\",\"event_type\":\"message.received\",\"event_id\":\"f8041736-d04f-467a-8217-825dbea28d30\",\"created_at\":\"2026-12-07T00:00:00.000Z\",\"partner_id\":\"partner_fixture\",\"data\":{\"id\":\"a5639a22-d04c-48a3-9019-a786340fc427\",\"direction\":\"inbound\",\"chat\":{\"id\":\"15fc5a73-aace-49f4-b303-8ee70851eb7e\",\"is_group\":false},\"parts\":[{\"type\":\"text\",\"value\":\"Fixture text\"}]}}",
                        "expected": {
                            "proof": "signature",
                            "event": "message.received",
                            "id": "f8041736-d04f-467a-8217-825dbea28d30",
                            "account": "partner_fixture"
                        }
                    }
                ],
                "subscribe": {
                    "credential": "api_key",
                    "request": "POST /webhook-subscriptions",
                    "require_events": true,
                    "body": {
                        "target_url": "{events_url}",
                        "subscribed_events": "{types}"
                    },
                    "secret": {
                        "from_response": "{signing_secret}"
                    },
                    "expect": {
                        "is_active": true
                    },
                    "id": "{id}",
                    "unsubscribe": "DELETE /webhook-subscriptions/{subscription_id}",
                    "response_example": {
                        "source": "https://docs.linqapp.com/channel/imessage/api/python/resources/webhook_subscriptions/methods/create/",
                        "body": {
                            "id": "webhook-fixture",
                            "is_active": true,
                            "target_url": "https://receiver.example.test/linq",
                            "signing_secret": "whsec_CAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAg=",
                            "created_at": "2026-12-07T00:00:00Z",
                            "subscribed_events": [
                                "message.received"
                            ]
                        }
                    }
                },
                "types": [
                    {
                        "type": "message.received",
                        "summary": "A participant sent a message to one of the partner's lines."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.linqapp.com/channel/imessage/",
                    "https://docs.linqapp.com/channel/imessage/api/resources/chats/methods/list_chats/"
                ]
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.linqapp.com/channel/imessage/getting-started/authentication/",
                    "https://docs.linqapp.com/channel/imessage/guides/webhooks/"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.linqapp.com/channel/imessage/guides/webhooks/",
                    "https://docs.linqapp.com/channel/imessage/guides/webhooks/events/",
                    "https://docs.linqapp.com/channel/imessage/guides/messaging/sender-devices/",
                    "https://docs.linqapp.com/channel/imessage/guides/webhooks/subscriptions/",
                    "https://docs.linqapp.com/channel/imessage/api/python/resources/webhook_subscriptions/methods/create/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.live_delivery",
                "detail": "A live partner account must qualify creating, delivering, and removing a subscription."
            },
            {
                "surface": "channel",
                "needs": "channel.replies",
                "detail": "The message mapping and a live reply require a separate channel qualification."
            }
        ]
    }
};
