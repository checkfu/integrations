export default {
    "format": 1,
    "id": "missive",
    "name": "Missive",
    "reference": {
        "domain": "missiveapp.com",
        "categories": [
            "email",
            "messaging"
        ],
        "credentials": {
            "user_token": {
                "type": "secret",
                "label": "Missive personal API token",
                "permissions": "Use a token from a member of an organization on the Productive or Business plan.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal API token",
                        "secret": true,
                        "help": "Open Missive preferences, then the API tab, and create a token."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://missiveapp.com/docs/developers/rest-api/endpoints#list-organizations",
                "base_url": "https://public.missiveapp.com",
                "accepts": [
                    {
                        "credential": "user_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "user_token",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://public.missiveapp.com/v1/organizations?limit=1"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "organizations": [
                                        {
                                            "id": "00000000-0000-4000-8000-000000000000",
                                            "name": "Fixture"
                                        }
                                    ]
                                },
                                "account": null
                            },
                            "action": "list_first_organization"
                        }
                    ],
                    "request": "GET /v1/organizations?limit=1",
                    "response_fields": [
                        "organizations"
                    ]
                },
                "actions": [
                    {
                        "name": "list_first_organization",
                        "request": "GET /v1/organizations?limit=1",
                        "summary": "Read the ID and name of the first organization returned for the authenticated member."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://missiveapp.com/docs/developers/rest-api/endpoints#list-organizations"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://missiveapp.com/docs/developers/rest-api/",
                    "https://missiveapp.com/docs/administration/billing-and-plans"
                ],
                "quote": "You must transmit your user token as a Bearer token in the Authorization HTTP header."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.missive_owner_organization",
                "detail": "Verify the one-item organization receipt with a token issued by the account owner."
            }
        ]
    }
};
