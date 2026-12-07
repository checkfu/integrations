export default {
    "format": 1,
    "id": "segment",
    "name": "Segment",
    "reference": {
        "domain": "segment.com",
        "categories": [
            "analytics"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{region.api}",
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /",
                    "account": "{data.workspace.name}"
                },
                "refused": [
                    {
                        "status": 403
                    }
                ],
                "actions": [
                    {
                        "name": "get_workspace",
                        "request": "GET /",
                        "summary": "Get the workspace the token belongs to: data.workspace holds its id, name and slug. The token is scoped to one workspace, so no other is returned."
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "shared_secret"
                    }
                ],
                "requires": "A Webhooks destination added to a source in the workspace, with a shared secret entered in its advanced settings.",
                "setup": [
                    "From the Destinations page in the Segment app, click Add Destination, search for Webhooks, and confirm the source to connect.",
                    "Enter this as one of the Webhook URLs (up to five are allowed): {events_url}",
                    "Add any header values you want sent with the requests.",
                    "Enter a shared secret in the advanced settings, and copy the same value into the box below.",
                    "Toggle on Webhooks. Segment then starts sending the requests its API receives."
                ],
                "by_hand": true,
                "verify": {
                    "type": "hmac_sha1",
                    "encoding": "hex",
                    "header": "X-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{body.type}",
                "types": [
                    {
                        "type": "page",
                        "summary": "A page call, sent when a source forwards one to the Webhooks destination."
                    },
                    {
                        "type": "screen",
                        "summary": "A screen call, sent when a source forwards one to the Webhooks destination."
                    },
                    {
                        "type": "identify",
                        "summary": "An identify call, sent when a source forwards one. Personas audience updates are also sent as identify calls."
                    },
                    {
                        "type": "track",
                        "summary": "A track call, sent when a source forwards one to the Webhooks destination."
                    },
                    {
                        "type": "alias",
                        "summary": "An alias call, sent when a source forwards one to the Webhooks destination."
                    },
                    {
                        "type": "group",
                        "summary": "A group call, sent when a source forwards one to the Webhooks destination."
                    },
                    {
                        "type": "delete",
                        "summary": "A deletion request was created for an affected source that has webhooks enabled."
                    }
                ]
            }
        },
        "settings": [
            {
                "id": "region",
                "label": "Region",
                "choices": [
                    {
                        "value": "us",
                        "label": "US-based Workspaces",
                        "hosts": {
                            "api": "api.segmentapis.com"
                        },
                        "surfaces": [
                            "api",
                            "events"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "EU-based Workspaces",
                        "hosts": {
                            "api": "eu1.api.segmentapis.com"
                        },
                        "surfaces": [
                            "api",
                            "events"
                        ]
                    }
                ]
            }
        ],
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Public API token",
                "permissions": "Whatever the token's permissions allow in the one Segment workspace it was created in. A Public API token is scoped to that workspace and has its own identity and set of permissions.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Public API token",
                        "secret": true,
                        "help": "In the Segment app, choose the workspace, open Settings, then the Access Management tab, then Tokens, and create a token. Choose a Public API token, not a Config API token."
                    }
                ]
            },
            "shared_secret": {
                "type": "secret",
                "label": "Webhook shared secret",
                "permissions": "Proves a delivery came from Segment's Webhooks destination. Grants no access to Segment.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Shared secret",
                        "secret": true,
                        "help": "The value you typed into the Shared Secret field in the Webhooks destination's advanced settings. Segment signs requests only when one is set."
                    }
                ]
            }
        },
        "sources": {
            "settings": {
                "read": "2026-11-30",
                "from": [
                    "https://docs.segmentapis.com/tag/Getting-Started/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.segmentapis.com/tag/Getting-Started/",
                    "https://docs.segmentapis.com/tag/Authentication/"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.segmentapis.com/tag/Getting-Started/",
                    "https://docs.segmentapis.com/tag/Workspaces"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://segment.com/docs/connections/destinations/catalog/webhooks/"
                ]
            }
        }
    }
};
