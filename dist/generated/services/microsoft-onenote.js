export default {
    "format": 1,
    "id": "microsoft-onenote",
    "name": "Microsoft OneNote",
    "reference": {
        "domain": "onenote.com",
        "categories": [
            "documents",
            "productivity"
        ],
        "credentials": {
            "user_token": {
                "type": "secret",
                "label": "Microsoft Graph delegated OneNote token",
                "permissions": "Use a delegated Microsoft Graph token with the read-only Notes.Read permission for the signed-in account.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Delegated access token",
                        "secret": true,
                        "help": "Use a Microsoft Graph access token issued through user sign-in for a personal or work or school account."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://learn.microsoft.com/en-us/graph/api/onenote-list-notebooks?view=graph-rest-1.0",
                "base_url": "https://graph.microsoft.com/v1.0",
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
                                "url": "https://graph.microsoft.com/v1.0/me/onenote/notebooks?%24top=1&%24select=id%2CdisplayName"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "value": [
                                        {
                                            "id": "fixture-notebook",
                                            "displayName": "Fixture notebook"
                                        }
                                    ]
                                },
                                "account": null
                            },
                            "action": "list_first_notebook"
                        }
                    ],
                    "request": "GET /me/onenote/notebooks?$top=1&$select=id,displayName",
                    "response_fields": [
                        "value"
                    ]
                },
                "actions": [
                    {
                        "name": "list_first_notebook",
                        "request": "GET /me/onenote/notebooks?$top=1&$select=id,displayName",
                        "summary": "Read the ID and display name of the first notebook returned for the signed-in user."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://learn.microsoft.com/en-us/graph/api/onenote-list-notebooks?view=graph-rest-1.0",
                    "https://learn.microsoft.com/en-us/graph/onenote-get-content",
                    "https://learn.microsoft.com/en-us/graph/api/resources/notebook?view=graph-rest-1.0"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://learn.microsoft.com/en-us/graph/api/onenote-list-notebooks?view=graph-rest-1.0"
                ],
                "quote": "Bearer {token}. Required."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.onenote_owner_notebook_metadata",
                "detail": "Verify the exact first-page field projection with the owner's delegated Notes.Read token. The credential receipt retains neither notebook data nor a notebook ID."
            }
        ]
    }
};
