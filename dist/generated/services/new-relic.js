export default {
    "format": 1,
    "id": "new-relic",
    "name": "New Relic",
    "reference": {
        "domain": "newrelic.com",
        "categories": [
            "monitoring"
        ],
        "settings": [
            {
                "id": "region",
                "label": "New Relic account region",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "US data center",
                        "hosts": {
                            "api": "api.newrelic.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "European data center",
                        "hosts": {
                            "api": "api.eu.newrelic.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "jp",
                        "label": "Japan data center",
                        "hosts": {
                            "api": "api.jp.newrelic.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            }
        ],
        "credentials": {
            "user_key": {
                "type": "secret",
                "label": "New Relic user API key",
                "permissions": "Use a user key for the selected New Relic region. The key has its user's access.",
                "fields": [
                    {
                        "id": "token",
                        "label": "User API key",
                        "secret": true,
                        "help": "In the selected region, open the API keys page and copy a User key."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "graphql",
                "base_url": "https://{region.api}",
                "url": "https://api.newrelic.com/graphql",
                "accepts": [
                    {
                        "credential": "user_key",
                        "send": {
                            "header": "Api-Key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "POST /graphql",
                    "body": {
                        "query": "{ actor { user { id } } }"
                    },
                    "account": "{data.actor.user.id}",
                    "response_fields": [
                        "data.actor.user.id"
                    ],
                    "examples": [
                        {
                            "credential": "user_key",
                            "credential_values": {
                                "token": "fixture-key"
                            },
                            "settings": {
                                "region": "eu"
                            },
                            "request": {
                                "method": "POST",
                                "url": "https://api.eu.newrelic.com/graphql",
                                "headers": {
                                    "Content-Type": "application/json"
                                },
                                "body": {
                                    "query": "{ actor { user { id } } }"
                                }
                            },
                            "auth_headers": {
                                "Api-Key": "fixture-key"
                            },
                            "response": {
                                "body": {
                                    "data": {
                                        "actor": {
                                            "user": {
                                                "id": 1234
                                            }
                                        }
                                    }
                                },
                                "account": "1234"
                            },
                            "refused_responses": [
                                {
                                    "data": {
                                        "actor": {
                                            "user": null
                                        }
                                    }
                                },
                                {
                                    "errors": [
                                        {
                                            "message": "Not authorized"
                                        }
                                    ]
                                }
                            ],
                            "rejected_settings": [
                                {
                                    "setting": "region",
                                    "value": "another.example"
                                }
                            ]
                        }
                    ]
                }
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.newrelic.com/docs/apis/nerdgraph/get-started/introduction-new-relic-nerdgraph/",
                    "https://docs.newrelic.com/docs/apis/nerdgraph/get-started/nerdgraph-explorer/",
                    "https://docs.newrelic.com/docs/new-relic-solutions/build-nr-ui/sdk-component/query-and-storage/nerdgraphquery/"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.newrelic.com/docs/apis/nerdgraph/get-started/introduction-new-relic-nerdgraph/",
                    "https://docs.newrelic.com/docs/apis/intro-apis/new-relic-api-keys/"
                ],
                "quote": "user keys"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.new_relic_region_user",
                "detail": "Verify the fixed actor user query with an owner-issued user key in its account region."
            }
        ]
    }
};
