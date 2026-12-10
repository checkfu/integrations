export default {
    "format": 1,
    "id": "workos",
    "name": "WorkOS",
    "reference": {
        "domain": "workos.com",
        "categories": [
            "authentication"
        ],
        "credentials": {
            "environment_key": {
                "type": "secret",
                "label": "WorkOS environment API key",
                "permissions": "A standard WorkOS secret key can make API requests across its environment, including writes. This poll reads directory user creation and update events and may expose contact details and directory attributes from any organization in that environment.",
                "fields": [
                    {
                        "id": "api_key",
                        "label": "WorkOS environment API key",
                        "secret": true,
                        "help": "Obtain a dedicated key in the intended environment in the WorkOS Dashboard. Use a staging environment for testing. Give the host a production key only when it should access production data."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.workos.com",
                "accepts": [
                    {
                        "credential": "environment_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {api_key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /events?events=dsync.user.created,dsync.user.updated&limit=1",
                    "expect": {
                        "object": "list"
                    },
                    "response_fields": [
                        "data",
                        "list_metadata"
                    ]
                }
            },
            "poll": [
                {
                    "id": "directory_user_changes",
                    "summary": "Read created and updated Directory Sync users in the connected WorkOS environment.",
                    "credential": "environment_key",
                    "request": "GET /events",
                    "query": {
                        "events": "dsync.user.created,dsync.user.updated",
                        "limit": 10
                    },
                    "page_size_parameter": "limit",
                    "items": "data",
                    "item_id": "id",
                    "occurred_at": {
                        "unit": "iso",
                        "value": "created_at"
                    },
                    "cursor": {
                        "kind": "opaque",
                        "parameter": "after",
                        "initial_parameter": "range_start",
                        "initial_unit": "iso",
                        "initial_range": {
                            "end_parameter": "range_end",
                            "max_seconds": 2592000,
                            "lag_seconds": 5
                        },
                        "token_field": "list_metadata.after",
                        "token_from_item_id": true
                    },
                    "examples": [
                        {
                            "source": "https://workos.com/docs/reference/events.md",
                            "inputs": {},
                            "host": "api.workos.com",
                            "request": {
                                "url": "https://api.workos.com/events?events=dsync.user.created%2Cdsync.user.updated&limit=10&range_start=2026-12-07T12%3A00%3A00.000Z"
                            },
                            "start": "2026-12-07T12:00:00Z",
                            "body": {
                                "object": "list",
                                "data": [
                                    {
                                        "object": "event",
                                        "id": "event_01EHZNVPK3SFK441A1RGBFSHRT",
                                        "event": "dsync.user.created",
                                        "created_at": "2021-06-25T19:07:33.155Z",
                                        "data": {
                                            "id": "directory_user_01E1JG7J09H96KYP8HM9B0G5SJ",
                                            "object": "directory_user"
                                        }
                                    }
                                ],
                                "list_metadata": {
                                    "after": "event_01EHZNVPK3SFK441A1RGBFSHRT"
                                }
                            }
                        }
                    ]
                }
            ]
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "quote": "API keys can perform any API request to WorkOS.",
                "from": [
                    "https://workos.com/docs/reference/api-authentication",
                    "https://workos.com/docs/reference/platform/api-key",
                    "https://workos.com/docs/dashboard"
                ]
            },
            "poll": {
                "read": "2026-12-07",
                "quote": "List events for the current environment. Events are returned oldest first; use `after` to page forward.",
                "from": [
                    "https://workos.com/docs/reference/events.md",
                    "https://workos.com/docs/events/data-syncing/events-api.md",
                    "https://workos.com/docs/events",
                    "https://workos.com/blog/failed-authentication-events",
                    "https://workos.github.io/workos-android/workos-android/com.workos.android.resources/-events/list.html",
                    "https://raw.githubusercontent.com/workos/sync-engine/main/packages/sync-engine/src/workos/events.ts",
                    "https://raw.githubusercontent.com/workos/sync-engine/main/packages/sync-engine/test/helpers/fake-workos.ts"
                ]
            },
            "poll_range": {
                "read": "2026-12-07",
                "quote": "You can query for up to 30 days of events per request.",
                "from": [
                    "https://workos.com/docs/events/data-syncing/events-api.md"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.workos_events_key_scope",
                "detail": "The event read requires an environment key. A separate read-only Events API credential remains unverified, and the list response identifies events rather than the account or environment."
            },
            {
                "surface": "poll",
                "needs": "poll.workos_owner_replay",
                "detail": "The vendor example and sync engine cover oldest-first paging and the empty tail. An authenticated replay in a staging Directory Sync environment remains unverified. Events are retained for 90 days, with up to 30 days of events per range request. After a gap exceeding retention, start a new poll and reconcile any missing history separately."
            }
        ]
    }
};
