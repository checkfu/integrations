export default {
    "format": 1,
    "id": "opsgenie",
    "name": "Opsgenie",
    "reference": {
        "domain": "opsgenie.com",
        "categories": [
            "incident-management"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.opsgenie.com/v2",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "GenieKey {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /account",
                    "response_fields": [
                        "data.name",
                        "data.userCount"
                    ],
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "token": "fixture-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.opsgenie.com/v2/account"
                            },
                            "auth_headers": {
                                "Authorization": "GenieKey fixture-token"
                            },
                            "response": {
                                "body": {
                                    "data": {
                                        "name": "Example Opsgenie account",
                                        "userCount": 10
                                    }
                                },
                                "account": null
                            },
                            "action": "read_account"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "read_account",
                        "request": "GET /account",
                        "summary": "Read account and plan information for the current Opsgenie API key."
                    }
                ]
            }
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "API key",
                "permissions": "Use an Opsgenie API key from an existing US site with permission to read account information. Atlassian schedules end of support for December 15, 2027.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.opsgenie.com/docs/account-api",
                    "https://support.atlassian.com/jira-service-management-cloud/docs/merge-opsgenie-with-jira-service-management/"
                ],
                "quote": "Get Account Info"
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
