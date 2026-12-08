export default {
    "format": 1,
    "id": "deel",
    "name": "Deel",
    "reference": {
        "domain": "deel.com",
        "categories": [
            "hr"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Deel organization API token",
                "permissions": "Use an organization token with the read permissions the organization-structures endpoint requires.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Organization API token",
                        "secret": true,
                        "help": "Create a Deel API token in the Developer Center for the organization."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developer.deel.com/api/stable/reference/endpoints/organization-structure/get-organization-structures",
                "base_url": "https://api.letsdeel.com/rest",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /hris/organization_structures?limit=1",
                    "response_fields": [
                        "data"
                    ]
                },
                "actions": [
                    {
                        "name": "list_organization_structures",
                        "request": "GET /hris/organization_structures",
                        "summary": "List organization structure records such as departments and teams.",
                        "input": {
                            "limit": {
                                "type": "integer",
                                "description": "Requested page size."
                            }
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.deel.com/api/authentication",
                    "https://developer.deel.com/api/stable/reference/endpoints/organization-structure/get-organization-structures"
                ],
                "quote": "Token scopes: organizations:read, worker:read"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.deel.com/api/stable/reference/endpoints/organization-structure/get-organization-structures"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.deel_owner_read_receipt",
                "detail": "An authorized account key and a positive live read receipt remain pending."
            }
        ]
    }
};
