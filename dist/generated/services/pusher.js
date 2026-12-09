export default {
    "format": 1,
    "id": "pusher",
    "name": "Pusher Channels",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "pusher.com",
        "categories": [
            "communications",
            "infrastructure"
        ],
        "credentials": {
            "app_secret": {
                "type": "secret",
                "label": "Channels app secret",
                "permissions": "Verifies webhook bodies for this Channels app. The same app secret can authorize Channels API operations.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Channels app secret",
                        "secret": true,
                        "help": "Use the active token's secret from the Channels app dashboard."
                    }
                ]
            }
        },
        "surfaces": {
            "events": {
                "accepts": [
                    {
                        "credential": "app_secret"
                    }
                ],
                "requires": "A Pusher Channels app and permission to configure its webhooks.",
                "setup": [
                    "In the Channels app dashboard, open Webhooks and add the URL {events_url}.",
                    "Choose the event types to deliver. Use the secret of the app token that signs the deliveries."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-Pusher-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}",
                    "timestamp": {
                        "unit": "ms",
                        "value": "{body.time_ms}",
                        "tolerance_seconds": 300
                    }
                },
                "batch": "body.events",
                "event_type": "{event.name}",
                "deliveries_repeat": true,
                "types": [
                    {
                        "type": "channel_occupied",
                        "summary": "A channel gained its first subscriber."
                    },
                    {
                        "type": "channel_vacated",
                        "summary": "A channel lost its last subscriber."
                    },
                    {
                        "type": "cache_miss",
                        "summary": "A subscriber joined an empty cache channel."
                    },
                    {
                        "type": "member_added",
                        "summary": "A member joined a presence channel."
                    },
                    {
                        "type": "member_removed",
                        "summary": "A member left a presence channel."
                    },
                    {
                        "type": "client_event",
                        "summary": "A client sent an event to a private or presence channel."
                    },
                    {
                        "type": "subscription_count",
                        "summary": "A channel reported a change in subscriber count."
                    }
                ],
                "examples": [
                    {
                        "name": "Node SDK signed channel event",
                        "source": "https://github.com/pusher/pusher-http-node/blob/076bc1ffa80e4b8ad969bc4505b314ebb70dcf9b/tests/integration/webhook.js",
                        "at": "2014-06-19T10:58:30.755Z",
                        "secret": "tofu",
                        "headers": {
                            "Content-Type": "application/json",
                            "X-Pusher-Key": "123456789",
                            "X-Pusher-Signature": "c17257e92037cd7de407ebc1ed174ceb7b2e518db127f44411b9ffc4f5b28cc5"
                        },
                        "body": "{\"time_ms\":1403175510755,\"events\":[{\"channel\":\"test_channel\",\"name\":\"channel_vacated\"}]}",
                        "expected": {
                            "proof": "signature",
                            "event": null,
                            "id": null,
                            "account": null,
                            "events": [
                                {
                                    "event": "channel_vacated",
                                    "id": null,
                                    "account": null
                                }
                            ]
                        }
                    }
                ]
            }
        },
        "sources": {
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://pusher.com/docs/channels/server_api/webhooks/",
                    "https://github.com/pusher/pusher-http-node/blob/076bc1ffa80e4b8ad969bc4505b314ebb70dcf9b/tests/integration/webhook.js"
                ],
                "quote": "A HMAC SHA256 hex digest formed by signing the POST payload (body) with the token’s secret."
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.owner_app_delivery",
                "detail": "Check an owner app's mixed event batch, token rotation and retry handling. The app key header is unsigned and the provider does not supply per-event IDs."
            },
            {
                "surface": "api",
                "needs": "api.signed_query_credential",
                "detail": "The Channels HTTP API requires a timestamped request signature. The catalog does not prepare that authorization."
            }
        ]
    }
};
