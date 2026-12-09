export default {
    "format": 1,
    "id": "retell-ai",
    "name": "Retell AI",
    "reference": {
        "domain": "retellai.com",
        "categories": [
            "communications",
            "messaging"
        ],
        "settings": [
            {
                "id": "voice_id",
                "label": "Retell voice ID",
                "help": "Enter the identifier of a voice available in your Retell account, such as retell-Cimo.",
                "placeholder": "retell-Cimo",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$"
            }
        ],
        "credentials": {
            "private_key": {
                "type": "secret",
                "label": "Retell private API key",
                "permissions": "Use the private API key for the workspace with access to the selected voice.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Create or copy the key from the API Keys tab in the Retell dashboard."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.retellai.com/api-references/get-voice",
                "base_url": "https://api.retellai.com",
                "accepts": [
                    {
                        "credential": "private_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /get-voice/{voice_id}",
                    "response_fields": [
                        "voice_id",
                        "voice_name",
                        "provider",
                        "gender"
                    ],
                    "examples": [
                        {
                            "credential": "private_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.retellai.com/get-voice/retell-Cimo"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "voice_id": "retell-Cimo",
                                    "voice_name": "Fixture",
                                    "provider": "openai",
                                    "gender": "male"
                                },
                                "account": null
                            },
                            "settings": {
                                "voice_id": "retell-Cimo"
                            },
                            "action": "get_voice",
                            "rejected_settings": [
                                {
                                    "setting": "voice_id",
                                    "value": "voice/../list-voices"
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_voice",
                        "request": "GET /get-voice/{voice_id}",
                        "summary": "Read metadata for one selected Retell voice, including its provider and any preview URL."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.retellai.com/api-references/get-voice",
                    "https://docs.retellai.com/api-references/get-voice.md"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.retellai.com/api-references/overview.md",
                    "https://docs.retellai.com/accounts/manage-api-keys.md"
                ],
                "quote": "Authorization: Bearer YOUR_API_KEY"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.retell_owner_voice_metadata",
                "detail": "Verify a successful metadata receipt with the owner-issued key. A voice identifier names a resource and does not identify the key owner. This route reads metadata without creating calls or synthesizing audio."
            }
        ]
    }
};
