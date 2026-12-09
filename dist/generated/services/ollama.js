export default {
    "format": 1,
    "id": "ollama",
    "name": "Ollama",
    "reference": {
        "domain": "ollama.com",
        "categories": [
            "infrastructure"
        ],
        "credentials": {
            "cloud_key": {
                "type": "secret",
                "label": "Ollama Cloud API key",
                "permissions": "An account API key can run cloud inference and access account data. The credential check reads the current credit balance without spending credits and returns only whether the key works.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Ollama Cloud API key",
                        "secret": true,
                        "help": "Sign in to Ollama, open API keys in settings, and create a dedicated key. Revoke it from the same page when it is no longer needed."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.ollama.com/api/balance",
                "base_url": "https://ollama.com/api",
                "accepts": [
                    {
                        "credential": "cloud_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /balance",
                    "response_fields": [
                        "included",
                        "purchased.balance_usd"
                    ],
                    "examples": [
                        {
                            "credential": "cloud_key",
                            "credential_values": {
                                "key": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://ollama.com/api/balance"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "included": {
                                        "balance_usd": 0,
                                        "allowance_usd": 100,
                                        "period": {
                                            "from": "2026-09-15T09:30:00Z",
                                            "until": "2026-10-15T09:30:00Z"
                                        }
                                    },
                                    "purchased": {
                                        "balance_usd": 0
                                    }
                                },
                                "account": null
                            },
                            "refused_responses": [
                                {
                                    "models": [
                                        {
                                            "name": "public-model"
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            "credential": "cloud_key",
                            "credential_values": {
                                "key": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://ollama.com/api/balance"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "included": {
                                        "session": {
                                            "remaining_percent": 75,
                                            "resets_at": "2026-10-01T07:00:00Z"
                                        },
                                        "weekly": {
                                            "remaining_percent": 40,
                                            "resets_at": "2026-10-05T00:00:00Z"
                                        }
                                    },
                                    "purchased": {
                                        "balance_usd": 25
                                    }
                                },
                                "account": null
                            }
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_cloud_balance",
                        "request": "GET /balance",
                        "summary": "Read the current cloud credit balances for the authorized account or team."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.ollama.com/cloud/api",
                    "https://docs.ollama.com/api/authentication.md"
                ],
                "quote": "API keys do not expire."
            },
            "balance": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.ollama.com/api/balance",
                    "https://docs.ollama.com/openapi.yaml"
                ],
                "quote": "Current included and purchased balances."
            },
            "public_models": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.ollama.com/cloud/models",
                    "https://docs.ollama.com/api/tags"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.ollama_cloud_owner_balance_receipt",
                "detail": "Cloud balance returned 401 both anonymously and with a known invalid key. The public model list returned 200 anonymously, so it cannot verify a credential. Official positive balance examples cover current and legacy plans. A real key and revoked-key receipt remain pending. The official OpenAPI document mixes a local base server, network and write APIs, and cloud-specific operation servers. Only the bounded cloud balance operation is exposed."
            }
        ]
    }
};
