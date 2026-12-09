export default {
    "format": 1,
    "id": "buttondown",
    "name": "Buttondown",
    "reference": {
        "domain": "buttondown.com",
        "categories": [
            "email"
        ],
        "settings": [
            {
                "id": "newsletter_id",
                "label": "Newsletter ID",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[A-Za-z0-9_-]{1,128}$",
                "help": "Enter the ID of a newsletter with a configured hosting domain."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Buttondown API credentials",
                "permissions": "Use a secondary key with read access to newsletter settings.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Create a secondary key in API, Keys and grant read access only."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.buttondown.com/v1",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Token {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /newsletters/{newsletter_id}/hosting-domain",
                    "response_fields": [
                        "domain",
                        "status"
                    ],
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "settings": {
                                "newsletter_id": "00000000-0000-4000-8000-000000000000"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.buttondown.com/v1/newsletters/00000000-0000-4000-8000-000000000000/hosting-domain"
                            },
                            "auth_headers": {
                                "Authorization": "Token fixture"
                            },
                            "action": "get_hosting_domain",
                            "response": {
                                "body": {
                                    "domain": "newsletter.example.com",
                                    "record_type": "CNAME",
                                    "data": [
                                        "custom-domains.buttondown.com"
                                    ],
                                    "status": "valid"
                                },
                                "account": null
                            },
                            "rejected_settings": [
                                {
                                    "setting": "newsletter_id",
                                    "value": "../newsletters"
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_hosting_domain",
                        "request": "GET /newsletters/{newsletter_id}/hosting-domain",
                        "response_media_type": "application/json",
                        "summary": "Read the selected newsletter's configured hosting domain and DNS status."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.buttondown.com/api-newsletters-hosting-domain",
                    "https://docs.buttondown.com/api-authentication"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_credential_receipt",
                "detail": "Verify with a secondary settings-read key for a newsletter with a hosting domain configured."
            }
        ]
    }
};
