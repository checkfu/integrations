export default {
    "format": 1,
    "id": "deepgram",
    "name": "Deepgram",
    "reference": {
        "domain": "deepgram.com",
        "categories": [
            "communications"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Deepgram API key",
                "permissions": "The API key carries its configured project and role permissions. This action reads the visible project list.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Create an API key in the Deepgram Console with permission to list the relevant projects."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.deepgram.com/reference/manage/projects/list",
                "base_url": "https://api.deepgram.com/v1",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Token {key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /projects",
                    "response_fields": [
                        "projects"
                    ]
                },
                "actions": [
                    {
                        "name": "list_projects",
                        "request": "GET /projects",
                        "summary": "List the projects visible to the Deepgram API key."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.deepgram.com/guides/fundamentals/authenticating",
                    "https://developers.deepgram.com/reference/manage/projects/list"
                ],
                "quote": "Token <apiKey>"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.deepgram.com/reference/manage/projects/list"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.deepgram_owner_read_receipt",
                "detail": "An authorized account key and a positive live read receipt remain pending."
            }
        ]
    }
};
