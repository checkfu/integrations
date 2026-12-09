export default {
    "format": 1,
    "id": "livechat",
    "name": "LiveChat",
    "reference": {
        "domain": "livechat.com",
        "categories": [
            "customer-support"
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
                    }
                ],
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
                "read": "2026-12-08",
                "from": [
                    "https://platform.text.com/docs/management/configuration-api/v3.5#get-agent"
                ],
                "quote": "It returns the info about an agent specified by"
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://platform.text.com/docs/authorization/personal-access-tokens"
                ],
                "quote": "Personal Access Tokens use the Basic authentication scheme."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.livechat_owner_agent_token",
                "detail": "Verify the selected agent with an owner-issued agents--my:ro credential. The documented read uses POST with an agent ID. It remains an explicit action pending a qualified automatic credential check."
            }
        ]
    }
};
