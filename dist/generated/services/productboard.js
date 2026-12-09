export default {
    "format": 1,
    "id": "productboard",
    "name": "Productboard",
    "reference": {
        "domain": "productboard.com",
        "categories": [
            "productivity",
            "project-management"
        ],
        "credentials": {
            "workspace_token": {
                "type": "secret",
                "label": "Productboard workspace API token",
                "permissions": "Use a Productboard admin's workspace API token. OAuth uses notes:read. Confirm API access in the workspace plan.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API access token",
                        "secret": true,
                        "help": "Ask a Productboard admin to generate a token in the settings of the intended workspace."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developer.productboard.com/reference/getnoteconfiguration",
                "base_url": "https://api.productboard.com/v2",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "workspace_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /notes/configurations/textNote",
                    "expect": {
                        "data.type": "textNote"
                    },
                    "response_fields": [
                        "data.fields"
                    ],
                    "examples": [
                        {
                            "credential": "workspace_token",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.productboard.com/v2/notes/configurations/textNote"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "data": {
                                        "type": "textNote",
                                        "fields": {
                                            "name": {
                                                "id": "name"
                                            }
                                        }
                                    }
                                },
                                "account": null
                            },
                            "action": "get_text_note_configuration",
                            "refused_responses": [
                                {
                                    "data": {
                                        "type": "conversationNote",
                                        "fields": {}
                                    }
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_text_note_configuration",
                        "request": "GET /notes/configurations/textNote",
                        "summary": "Read the selected workspace's field and validation metadata for text notes.",
                        "response_media_type": "application/json"
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.productboard.com/reference/getnoteconfiguration",
                    "https://developer.productboard.com/reference/configuration-endpoint"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.productboard.com/reference/authentication",
                    "https://developer.productboard.com/reference/getting-started",
                    "https://www.productboard.com/integrations/api/",
                    "https://www.productboard.com/pricing/"
                ],
                "quote": "Authorization: Bearer"
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://support.productboard.com/hc/en-us/articles/52211546007443-Productboard-MCP-server",
                    "https://developer.productboard.com/reference/oauth-public-client",
                    "https://mcp.productboard.com/.well-known/oauth-protected-resource",
                    "https://mcp.productboard.com/.well-known/oauth-authorization-server"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.productboard.com/reference/createwebhook",
                    "https://developer.productboard.com/reference/deletewebhook"
                ]
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.productboard_signed_delivery",
                "detail": "Verify a vendor delivery signature, stable identity and the authorized webhook lifecycle."
            },
            {
                "surface": "api",
                "needs": "api.productboard_owner_note_configuration",
                "detail": "Verify the text note configuration with the owner's workspace token. The check reads schema metadata and omits customer note records. The API quickstart names Pro, while current pricing lists API access for Business and Enterprise."
            },
            {
                "surface": "mcp",
                "needs": "mcp.productboard_owner_role_and_tools",
                "detail": "The official server at https://mcp.productboard.com requires a workspace admin to enable access. Anonymous discovery confirmed a matching resource and authorization server with S256 and dynamic client registration. Verify role permissions, consent and a granted tool with a workspace owner before enabling setup."
            }
        ]
    }
};
