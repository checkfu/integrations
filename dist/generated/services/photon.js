export default {
    "format": 1,
    "id": "photon",
    "name": "Photon",
    "surfaces": {
        "webhook": {
            "setup": "import",
            "secretPrefixes": [
                "whsec_"
            ]
        }
    },
    "reference": {
        "domain": "photon.codes",
        "categories": [
            "messaging"
        ],
        "credentials": {
            "signing_secret": {
                "type": "secret",
                "label": "Photon App webhook signing secret",
                "permissions": "Verifies event deliveries from the registered Photon App without granting API access.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "help": "Copy the registered App's whsec_ signing secret from Photon."
                    }
                ]
            }
        },
        "surfaces": {
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "by_hand": true,
                "requires": "A Photon Beta App installed in the target organization and approved for the event and project.",
                "setup": [
                    "Set the registered App's Event webhook URL to {events_url} and subscribe to incoming messages.",
                    "Copy the App's signing secret including its whsec_ prefix.",
                    "Bind the receiver to the approved installation ID and organization ID, joined with a colon."
                ],
                "verify": {
                    "type": "standard_webhooks",
                    "tolerance_seconds": 300
                },
                "require_equal": [
                    [
                        "{header.webhook-id}",
                        "{body.id}"
                    ],
                    [
                        "{body.data.projectId}",
                        "{body.data.object.projectId}"
                    ]
                ],
                "event_type": "{body.type}",
                "event_id": "{body.id}",
                "event_account": "{body.app_installation_id}:{body.data.organizationId}",
                "examples": [
                    {
                        "name": "App message envelope signed with Standard Webhooks",
                        "source": "https://photon.codes/docs/beta/apps/webhooks",
                        "at": "2026-12-07T00:00:00Z",
                        "secret": "whsec_CQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQk=",
                        "headers": {
                            "webhook-id": "pho_evt_fixture",
                            "webhook-timestamp": "1796601600",
                            "webhook-signature": "v1,NqqLFyQnEUCNGgBwx3/3TgBjVhKVm8V82Lou5qJhabU="
                        },
                        "body": "{\"id\":\"pho_evt_fixture\",\"type\":\"message.received\",\"app_installation_id\":\"pho_ain_fixture\",\"data\":{\"organizationId\":\"pho_org_fixture\",\"projectId\":\"pho_prj_fixture\",\"object\":{\"id\":\"pho_msg_fixture\",\"projectId\":\"pho_prj_fixture\"}}}",
                        "expected": {
                            "proof": "signature",
                            "event": "message.received",
                            "id": "pho_evt_fixture",
                            "account": "pho_ain_fixture:pho_org_fixture"
                        }
                    }
                ],
                "types": [
                    {
                        "type": "message.received",
                        "summary": "An approved installation's project received a message."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://photon.codes/docs/beta/apps/webhooks"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://photon.codes/docs/beta/apps/webhooks"
                ]
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.live_delivery",
                "detail": "A live delivery requires an approved Photon Beta App installation with project permissions."
            },
            {
                "surface": "channel",
                "needs": "channel.replies",
                "detail": "The message mapping and reply depend on the project-scoped App credential."
            }
        ]
    }
};
