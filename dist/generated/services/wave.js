export default {
    "format": 1,
    "id": "wave",
    "name": "Wave",
    "reference": {
        "domain": "waveapps.com",
        "categories": [
            "accounting"
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Wave access token",
                "permissions": "Use a token for an authorized Wave business. OAuth tokens need business:read.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Wave access token",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "graphql",
                "url": "https://developer.waveapps.com/hc/en-us/articles/50682329964564-4-Making-API-calls",
                "base_url": "https://gql.waveapps.com",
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
                    "examples": [
                        {
                            "credential": "access_token",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "POST",
                                "url": "https://gql.waveapps.com/graphql/public",
                                "headers": {
                                    "Content-Type": "application/json"
                                },
                                "body": {
                                    "query": "query { businesses(page: 1, pageSize: 1) { edges { node { id } } } }"
                                }
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "data": {
                                        "businesses": {
                                            "edges": [
                                                {
                                                    "node": {
                                                        "id": "fixture-business"
                                                    }
                                                }
                                            ]
                                        }
                                    }
                                },
                                "account": "fixture-business"
                            },
                            "refused_responses": [
                                {
                                    "data": null,
                                    "errors": [
                                        {
                                            "message": "Not authorized"
                                        }
                                    ]
                                },
                                {
                                    "data": {
                                        "businesses": {
                                            "edges": []
                                        }
                                    }
                                }
                            ]
                        }
                    ],
                    "request": "POST /graphql/public",
                    "body": {
                        "query": "query { businesses(page: 1, pageSize: 1) { edges { node { id } } } }"
                    },
                    "account": "{data.businesses.edges.0.node.id}"
                }
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.waveapps.com/hc/en-us/articles/50682329964564-4-Making-API-calls",
                    "https://developer.waveapps.com/hc/en-us/articles/360019968212-API-Reference",
                    "https://developer.waveapps.com/hc/en-us/articles/360032818132-OAuth-Scopes"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.wave_owner_business_receipt",
                "detail": "Verify a scoped owner token and an insufficient-scope token against a test business."
            },
            {
                "surface": "api",
                "needs": "api.wave_fixed_document_action",
                "detail": "A named Wave action needs a fixed GraphQL document enforced by the governed tool runtime."
            }
        ]
    }
};
