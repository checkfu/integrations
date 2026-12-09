export default {
    "format": 1,
    "id": "microsoft-word",
    "name": "Microsoft Word",
    "reference": {
        "domain": "microsoft.com",
        "categories": [
            "documents"
        ],
        "settings": [
            {
                "id": "document_id",
                "label": "Word document item ID",
                "placeholder": "fixture-document",
                "pattern": "^[A-Za-z0-9!_-]{1,180}$",
                "help": "Use the Microsoft Graph driveItem ID of a DOCX document in the signed-in user's drive."
            }
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://graph.microsoft.com/v1.0",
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
                    "request": "GET /me/drive/items/{document_id}?$select=id,name,file",
                    "response_fields": [
                        "id",
                        "file.mimeType"
                    ],
                    "expect": {
                        "file.mimeType": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    },
                    "examples": [
                        {
                            "credential": "access_token",
                            "settings": {
                                "document_id": "fixture-document"
                            },
                            "credential_values": {
                                "token": "fixture-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://graph.microsoft.com/v1.0/me/drive/items/fixture-document?%24select=id%2Cname%2Cfile"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture-token"
                            },
                            "response": {
                                "body": {
                                    "id": "fixture-document",
                                    "name": "Example.docx",
                                    "file": {
                                        "mimeType": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                    }
                                },
                                "account": null
                            },
                            "refused_responses": [
                                {
                                    "id": "fixture-document",
                                    "name": "Example.pdf",
                                    "file": {
                                        "mimeType": "application/pdf"
                                    }
                                }
                            ],
                            "action": "get_word_document_metadata"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_word_document_metadata",
                        "request": "GET /me/drive/items/{document_id}?$select=id,name,file",
                        "summary": "Read file metadata for the selected Word document in the signed-in user's drive."
                    }
                ]
            }
        },
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Access token",
                "permissions": "Use a delegated Microsoft Graph access token with Files.Read and access to the configured Word document.",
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
                    "https://learn.microsoft.com/en-us/graph/api/driveitem-get?view=graph-rest-1.0",
                    "https://learn.microsoft.com/en-us/graph/api/resources/file?view=graph-rest-1.0"
                ],
                "quote": "Retrieve the metadata for a driveItem"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "The documented request and response pass shared conformance. A live receipt requires an owner-issued credential."
            },
            {
                "surface": "api",
                "needs": "api.word_content",
                "detail": "This recipe checks Word file metadata through Microsoft Graph. Word content editing needs an Office add-in or a separately qualified document workflow."
            }
        ]
    }
};
