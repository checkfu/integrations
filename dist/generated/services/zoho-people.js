export default {
    "format": 1,
    "id": "zoho-people",
    "name": "Zoho People",
    "reference": {
        "domain": "zoho.com",
        "categories": [
            "hr"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://people.zoho.com",
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Zoho-oauthtoken {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /api/forms/employee/views",
                    "response_fields": [
                        "response.result"
                    ],
                    "expect": {
                        "response.status": 0
                    },
                    "examples": [
                        {
                            "credential": "access_token",
                            "credential_values": {
                                "token": "fixture-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://people.zoho.com/api/forms/employee/views"
                            },
                            "auth_headers": {
                                "Authorization": "Zoho-oauthtoken fixture-token"
                            },
                            "response": {
                                "body": {
                                    "response": {
                                        "status": 0,
                                        "result": [
                                            {
                                                "viewId": "42",
                                                "viewName": "Example_View"
                                            }
                                        ]
                                    }
                                },
                                "account": null
                            },
                            "refused_responses": [
                                {
                                    "response": {
                                        "status": 1,
                                        "errors": {
                                            "code": 7011,
                                            "message": "Invalid form"
                                        }
                                    }
                                }
                            ],
                            "action": "list_employee_form_views"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "list_employee_form_views",
                        "request": "GET /api/forms/employee/views",
                        "summary": "List available views of the Employee form."
                    }
                ]
            }
        },
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Access token",
                "permissions": "Use a US data center access token with the ZOHOPEOPLE.forms.READ scope.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://www.zoho.com/people/api/fetch-view.html",
                    "https://www.zoho.com/people/api/oauth-steps.html"
                ],
                "quote": "Fetch View of a Specific Form API"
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
