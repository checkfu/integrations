export default {
    "format": 1,
    "id": "zoho-projects",
    "name": "Zoho Projects",
    "reference": {
        "domain": "zoho.com",
        "categories": [
            "project-management"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://projects.zoho.com",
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
                    "request": "GET /api/v3.1/portals",
                    "response_fields": [
                        "portals"
                    ],
                    "examples": [
                        {
                            "credential": "access_token",
                            "credential_values": {
                                "token": "fixture-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://projects.zoho.com/api/v3.1/portals"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture-token"
                            },
                            "response": {
                                "body": {
                                    "portals": [
                                        {
                                            "id": "42",
                                            "name": "Example portal",
                                            "environment": "production"
                                        }
                                    ]
                                },
                                "account": null
                            },
                            "action": "list_portals"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "list_portals",
                        "request": "GET /api/v3.1/portals",
                        "summary": "Read the portals available to the current Zoho Projects user."
                    }
                ]
            }
        },
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Access token",
                "permissions": "Use a US data center access token with the ZohoProjects.portals.READ scope.",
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
                    "https://projects.zoho.com/api-docs/portals"
                ],
                "quote": "Get All Portals with Details"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "The shared fixture verifies the documented request and response. A live receipt requires an owner-issued credential."
            }
        ]
    }
};
