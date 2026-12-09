export default {
    "format": 1,
    "id": "thinkific",
    "name": "Thinkific",
    "reference": {
        "domain": "thinkific.com",
        "categories": [
            "cms",
            "commerce"
        ],
        "settings": [
            {
                "id": "subdomain",
                "label": "Thinkific school subdomain",
                "placeholder": "example-school",
                "pattern": "^[a-z0-9][a-z0-9-]{0,62}$",
                "help": "Enter the school subdomain shown in the Thinkific API settings."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Thinkific school API key",
                "permissions": "Uses the privileges of a school API key on the selected Thinkific site.",
                "fields": [
                    {
                        "id": "token",
                        "label": "School API key",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.thinkific.com/api/api-documentation/",
                "base_url": "https://api.thinkific.com/api/public/v1",
                "headers": {
                    "Accept": "application/json",
                    "X-Auth-Subdomain": "{subdomain}"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-Auth-API-Key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "api_key",
                            "settings": {
                                "subdomain": "example-school"
                            },
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.thinkific.com/api/public/v1/courses?limit=1",
                                "headers": {
                                    "X-Auth-Subdomain": "example-school"
                                }
                            },
                            "auth_headers": {
                                "X-Auth-API-Key": "fixture"
                            },
                            "response": {
                                "body": {
                                    "items": [],
                                    "meta": {
                                        "pagination": {
                                            "current_page": 1
                                        }
                                    }
                                },
                                "account": null
                            },
                            "action": "list_first_course"
                        }
                    ],
                    "request": "GET /courses?limit=1",
                    "response_fields": [
                        "items",
                        "meta"
                    ]
                },
                "actions": [
                    {
                        "name": "list_first_course",
                        "request": "GET /courses?limit=1",
                        "response_media_type": "application/json",
                        "summary": "Read metadata for up to one course in the selected school."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.thinkific.com/api/api-documentation/",
                    "https://support.thinkific.dev/hc/en-us/articles/4422657425431-Authorization-using-API-Key",
                    "https://support.thinkific.dev/hc/en-us/articles/4422657182743-REST-API-Response-Format"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.thinkific_owner_course_receipt",
                "detail": "Verify course metadata with the selected school's authorized API key."
            }
        ]
    }
};
