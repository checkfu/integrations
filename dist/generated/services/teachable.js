export default {
    "format": 1,
    "id": "teachable",
    "name": "Teachable",
    "reference": {
        "domain": "teachable.com",
        "categories": [
            "cms",
            "commerce"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Teachable school API key",
                "permissions": "Uses the key's school permissions. The check and listed action read one course page.",
                "fields": [
                    {
                        "id": "token",
                        "label": "School API key",
                        "secret": true,
                        "help": "Use a key issued by the administrator of the intended Teachable school."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.teachable.com/reference/listcourses",
                "base_url": "https://developers.teachable.com/v1",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "apiKey",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://developers.teachable.com/v1/courses?per=1"
                            },
                            "auth_headers": {
                                "apiKey": "fixture"
                            },
                            "response": {
                                "body": {
                                    "courses": [],
                                    "meta": {
                                        "total": 0
                                    }
                                },
                                "account": null
                            },
                            "action": "list_first_course"
                        }
                    ],
                    "request": "GET /courses?per=1",
                    "response_fields": [
                        "courses",
                        "meta"
                    ]
                },
                "actions": [
                    {
                        "name": "list_first_course",
                        "request": "GET /courses?per=1",
                        "response_media_type": "application/json",
                        "summary": "Read metadata for up to one course in the school."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.teachable.com/reference/listcourses.md",
                    "https://docs.teachable.com/docs/quickstart-guide.md"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.teachable_owner_course_receipt",
                "detail": "Verify the bounded course response using an owner-authorized school API key."
            }
        ]
    }
};
