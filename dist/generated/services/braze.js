export default {
    "format": 1,
    "id": "braze",
    "name": "Braze",
    "reference": {
        "domain": "braze.com",
        "categories": [
            "marketing"
        ],
        "settings": [
            {
                "id": "rest_host",
                "label": "Braze workspace REST host",
                "placeholder": "rest.iad-01.braze.com",
                "pattern": "^rest\\.(?:(?:iad-0[1-8]|us-10|au-01|id-01|jp-01|kr-01)\\.braze\\.com|fra-0[12]\\.braze\\.eu)$",
                "help": "Copy the REST endpoint from Settings, APIs and Identifiers, API Keys. Enter only its hostname."
            }
        ],
        "credentials": {
            "rest_key": {
                "type": "secret",
                "label": "Braze segment-list REST API key",
                "permissions": "Choose the segments.list permission for the intended workspace. Braze can restrict key use by IP address. The check and named action read the first page of segment metadata.",
                "fields": [
                    {
                        "id": "key",
                        "label": "REST API key",
                        "secret": true,
                        "help": "In the workspace's API Keys page, create a key with the segments.list permission."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://www.braze.com/docs/api/endpoints/export/segments/get_segment",
                "base_url": "https://{rest_host}",
                "accepts": [
                    {
                        "credential": "rest_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /segments/list?page=0",
                    "expect": {
                        "message": "success"
                    },
                    "response_fields": [
                        "segments"
                    ]
                },
                "actions": [
                    {
                        "name": "list_segment_metadata",
                        "request": "GET /segments/list?page=0",
                        "summary": "Read names, API identifiers and analytics tracking flags for up to 100 non-archived segments from the first page."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://www.braze.com/docs/api/basics"
                ],
                "quote": "These keys can be individually scoped to include access to specific endpoints on the API."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://www.braze.com/docs/api/endpoints/export/segments/get_segment",
                    "https://www.braze.com/docs/assets/api/openapi/export_segments_get_segment.yaml"
                ],
                "quote": "The segments are returned in groups of 100 sorted by time of creation"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.braze_scoped_workspace_receipt",
                "detail": "The check covers segment-list permission and the workspace's REST host. The response has no stable workspace ID. A scoped owner key and an authenticated segment-list receipt remain pending."
            }
        ]
    }
};
