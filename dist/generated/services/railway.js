export default {
    "format": 1,
    "id": "railway",
    "name": "Railway",
    "reference": {
        "domain": "railway.com",
        "categories": [
            "hosting"
        ],
        "surfaces": {
            "api": {
                "type": "graphql",
                "base_url": "https://backboard.railway.com",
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
                    "request": "POST /graphql/v2",
                    "body": {
                        "query": "query { me { id } }"
                    },
                    "account": "{data.me.id}",
                    "response_fields": [
                        "data.me.id"
                    ],
                    "examples": [
                        {
                            "credential": "access_token",
                            "credential_values": {
                                "token": "fixture-access-token"
                            },
                            "request": {
                                "method": "POST",
                                "url": "https://backboard.railway.com/graphql/v2",
                                "headers": {
                                    "Content-Type": "application/json"
                                },
                                "body": {
                                    "query": "query { me { id } }"
                                }
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture-access-token"
                            },
                            "response": {
                                "body": {
                                    "data": {
                                        "me": {
                                            "id": "fixture-user"
                                        }
                                    }
                                },
                                "account": "fixture-user"
                            },
                            "refused_responses": [
                                {
                                    "data": {
                                        "me": null
                                    },
                                    "errors": [
                                        {
                                            "message": "Unauthorized"
                                        }
                                    ]
                                }
                            ]
                        }
                    ]
                }
            }
        },
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Access token",
                "permissions": "Use a Railway account token. Workspace and project tokens use different scopes and are outside this identity check.",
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
                    "https://docs.railway.com/integrations/api",
                    "https://docs.railway.com/cli/api"
                ],
                "quote": "Using an account token"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.graphql_action_projection",
                "detail": "The credential check uses a fixed GraphQL identity query. The catalog does not project it as an OpenAPI action."
            },
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "The published request and response shape pass the shared conformance suite. An owner-issued credential and a live read receipt are pending."
            }
        ]
    }
};
