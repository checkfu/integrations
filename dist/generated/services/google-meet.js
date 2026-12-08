export default {
    "format": 1,
    "id": "google-meet",
    "name": "Google Meet",
    "reference": {
        "domain": "google.com",
        "categories": [
            "communications"
        ],
        "settings": [
            {
                "id": "space_id",
                "label": "Meeting space ID",
                "pattern": "^[A-Za-z0-9]{1,128}$",
                "placeholder": "jQCFfuBOdN5z",
                "help": "Enter the case-sensitive resource ID without the spaces prefix."
            }
        ],
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Google Meet OAuth access token",
                "permissions": "Use a user OAuth access token with the meetings.space.readonly scope and access to the configured meeting space.",
                "fields": [
                    {
                        "id": "token",
                        "label": "OAuth access token",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://meet.googleapis.com",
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
                    "request": "GET /v2/spaces/{space_id}",
                    "response_fields": [
                        "name"
                    ]
                },
                "actions": [
                    {
                        "name": "get_meeting_space",
                        "request": "GET /v2/spaces/{space_id}",
                        "summary": "Read the configured meeting space, including its join URL, phone and SIP access when available, settings and any active conference reference."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/workspace/meet/api/reference/rest/v2/spaces/get",
                    "https://developers.google.com/workspace/meet/api/reference/rest/v2/spaces",
                    "https://developers.google.com/workspace/meet/api/guides/authenticate-authorize"
                ],
                "quote": "https://www.googleapis.com/auth/meetings.space.readonly"
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/identity/protocols/oauth2/web-server#callinganapi"
                ],
                "quote": "Authorization: Bearer access_token"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/workspace/events/guides/events-meet"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.google_meet_owner_read",
                "detail": "Verify the meeting space read with an authorized Workspace user."
            },
            {
                "surface": "events",
                "needs": "events.google_meet_subscription",
                "detail": "Google Workspace Events subscriptions deliver through Cloud Pub/Sub and need an authorized receiver."
            }
        ]
    }
};
