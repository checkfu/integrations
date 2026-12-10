export default {
    "format": 1,
    "id": "livechat",
    "name": "LiveChat",
    "reference": {
        "domain": "livechat.com",
        "categories": [
            "customer-support"
        ],
        "settings": [
            {
                "id": "agent_id",
                "label": "Agent ID",
                "placeholder": "agent@example.com",
                "pattern": "^[^\\s\\x00-\\x1f\\x7f]{1,320}$",
                "help": "Enter the agent ID for the token holder."
            }
        ],
        "credentials": {
            "agent_pat": {
                "type": "secret",
                "label": "LiveChat agent personal access token",
                "permissions": "Use agents--my:ro for an internal workflow that runs as the token holder. Apps that act on behalf of multiple users need OAuth.",
                "fields": [
                    {
                        "id": "account_id",
                        "label": "Account ID",
                        "secret": true,
                        "help": "Copy the Account ID shown with the personal access token in the Text Developer Console."
                    },
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true,
                        "help": "Copy the raw personal access token for the intended agent and account."
                    }
                ]
            },
            "encoded_agent_pat": {
                "type": "secret",
                "label": "Base64-encoded LiveChat personal access token",
                "permissions": "Use agents--my:ro to read the token holder's agent record.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Base64-encoded token",
                        "secret": true,
                        "help": "Copy the Base64 encoded token from the Text Developer Console."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.livechatinc.com/v3.5/configuration/action",
                "accepts": [
                    {
                        "credential": "agent_pat",
                        "send": {
                            "basic": {
                                "username": "{account_id}",
                                "password": "{token}"
                            }
                        }
                    },
                    {
                        "credential": "encoded_agent_pat",
                        "send": {
                            "header": "Authorization",
                            "value": "Basic {token}"
                        }
                    }
                ],
                "check": {
                    "request": "POST /get_agent",
                    "body_settings": {
                        "id": "agent_id"
                    },
                    "response_type": "object",
                    "response_fields": [
                        "account_id"
                    ],
                    "account": "{id}",
                    "examples": [
                        {
                            "credential": "encoded_agent_pat",
                            "settings": {
                                "agent_id": "smith@example.com"
                            },
                            "credential_values": {
                                "token": "Zml4dHVyZS1hY2NvdW50OmZpeHR1cmUtcGF0"
                            },
                            "request": {
                                "method": "POST",
                                "url": "https://api.livechatinc.com/v3.5/configuration/action/get_agent",
                                "headers": {
                                    "Content-Type": "application/json"
                                },
                                "body": {
                                    "id": "smith@example.com"
                                }
                            },
                            "auth_headers": {
                                "Authorization": "Basic Zml4dHVyZS1hY2NvdW50OmZpeHR1cmUtcGF0"
                            },
                            "response": {
                                "body": {
                                    "id": "smith@example.com",
                                    "account_id": "d24fa41e-bc16-41b8-a15b-9ca45ff7e0cf"
                                },
                                "account": "smith@example.com"
                            },
                            "refused_responses": [
                                {
                                    "id": "smith@example.com"
                                }
                            ],
                            "rejected_settings": [
                                {
                                    "setting": "agent_id",
                                    "value": "two words"
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_agent",
                        "request": "POST /get_agent",
                        "summary": "Read one agent's ID, account ID, name, avatar, role, and configured status after login.",
                        "input": {
                            "id": {
                                "type": "string",
                                "required": true,
                                "description": "Enter the agent ID for the token holder."
                            }
                        },
                        "examples": [
                            {
                                "input": {
                                    "id": "agent@example.com"
                                },
                                "request": {
                                    "method": "POST",
                                    "url": "https://api.livechatinc.com/v3.5/configuration/action/get_agent",
                                    "headers": {
                                        "Content-Type": "application/json"
                                    },
                                    "body": {
                                        "id": "agent@example.com"
                                    }
                                },
                                "rejected_inputs": [
                                    {
                                        "id": "agent@example.com",
                                        "fields": [
                                            "mobile"
                                        ]
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-10",
                "from": [
                    "https://platform.text.com/docs/management/configuration-api/v3.5#get-agent"
                ],
                "quote": "It returns the info about an agent specified by"
            },
            "credentials": {
                "read": "2026-12-10",
                "from": [
                    "https://platform.text.com/docs/authorization/personal-access-tokens"
                ],
                "quote": "Personal Access Tokens use the Basic authentication scheme."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "A live Get Agent receipt with an owner-issued agents--my:ro credential remains pending."
            }
        ]
    }
};
