export default {
    "format": 1,
    "id": "retool",
    "name": "Retool",
    "reference": {
        "domain": "retool.com",
        "categories": [
            "infrastructure"
        ],
        "settings": [
            {
                "id": "tenant",
                "label": "Retool organization",
                "placeholder": "fixture",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$",
                "help": "Use the organization subdomain from your retool.com address."
            }
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{tenant}.retool.com/api/v2",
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
                    "request": "GET /users",
                    "response_fields": [
                        "data"
                    ],
                    "examples": [
                        {
                            "credential": "access_token",
                            "settings": {
                                "tenant": "fixture"
                            },
                            "credential_values": {
                                "token": "fixture-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://fixture.retool.com/api/v2/users"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture-token"
                            },
                            "response": {
                                "body": {
                                    "data": [
                                        {
                                            "id": 42
                                        }
                                    ]
                                },
                                "account": null
                            },
                            "action": "list_users"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "list_users",
                        "request": "GET /users",
                        "summary": "List users visible to the Retool organization token."
                    }
                ]
            }
        },
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Retool API token",
                "permissions": "Use a Retool API access token for this cloud organization with Users Read access.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Retool API token",
                        "secret": true
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.retool.com/org-users/guides/retool-api/authentication",
                    "https://docs.retool.com/education/labs/bootcamp/lab0"
                ],
                "quote": "Grants access to read Users data with the Retool API."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "The documented request and response pass the shared conformance checks. A live receipt needs an owner-issued credential."
            }
        ]
    }
};
