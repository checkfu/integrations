export default {
    "format": 1,
    "id": "hootsuite",
    "name": "Hootsuite",
    "reference": {
        "domain": "hootsuite.com",
        "categories": [
            "marketing",
            "social"
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Hootsuite access token",
                "permissions": "Use the token issued for a member of the intended Hootsuite account. Access follows that member's permissions.",
                "fields": [
                    {
                        "id": "token",
                        "label": "OAuth access token",
                        "secret": true,
                        "help": "Use a current access token from a Hootsuite app authorized by the intended member."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://platform.hootsuite.com/v1",
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /me",
                    "response_fields": [
                        "data.fullName"
                    ]
                },
                "actions": [
                    {
                        "name": "get_current_member",
                        "request": "GET /me",
                        "summary": "Read the current Hootsuite member's name, email, and account status."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.hootsuite.com/api-reference/",
                    "https://developer.hootsuite.com/api-reference/rest-api/retrieve-me/"
                ],
                "quote": "Retrieves authenticated member."
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.hootsuite.com/docs/api-authentication/",
                    "https://developer.hootsuite.com/analytics/guides/pull-data-into-bi/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.hootsuite_owner_member",
                "detail": "Verify a positive member response with an owner-approved app and confirm token renewal. Guided setup accepts an access token."
            }
        ]
    }
};
