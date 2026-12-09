export default {
    "format": 1,
    "id": "wise",
    "name": "Wise",
    "reference": {
        "domain": "wise.com",
        "categories": [
            "payments"
        ],
        "settings": [
            {
                "id": "profile_id",
                "label": "Wise profile ID",
                "placeholder": "1234",
                "pattern": "^[1-9][0-9]{0,18}$",
                "help": "Enter the numeric ID of an authorized Wise profile."
            }
        ],
        "credentials": {
            "personal_token": {
                "type": "secret",
                "label": "Wise personal API token",
                "permissions": "Use a personal API token authorized for the selected profile.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Wise personal API token",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.wise.com/api-reference/2026q3/profile/profileget",
                "base_url": "https://api.wise.com/2026Q3",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "personal_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "personal_token",
                            "settings": {
                                "profile_id": "1234"
                            },
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.wise.com/2026Q3/profiles/1234"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "id": 1234,
                                    "type": "BUSINESS"
                                },
                                "account": "1234"
                            },
                            "action": "get_profile"
                        }
                    ],
                    "request": "GET /profiles/{profile_id}",
                    "account": "{id}",
                    "response_fields": [
                        "type"
                    ]
                },
                "actions": [
                    {
                        "name": "get_profile",
                        "request": "GET /profiles/{profile_id}",
                        "response_media_type": "application/json",
                        "summary": "Read the configured Wise profile using its authorized token."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.wise.com/api-reference/2026q3/profile/profileget",
                    "https://docs.wise.com/guides/product/accounts/bank-account-details"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.wise_owner_profile_receipt",
                "detail": "Verify receipt parsing with the owner-authorized production profile and a denied token. The credential check retains only the profile ID."
            }
        ]
    }
};
