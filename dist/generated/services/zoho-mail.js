export default {
    "format": 1,
    "id": "zoho-mail",
    "name": "Zoho Mail",
    "reference": {
        "domain": "zoho.com",
        "categories": [
            "email"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://mail.zoho.com/api",
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Zoho-oauthtoken {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /accounts",
                    "expect": {
                        "status.code": 200
                    },
                    "response_fields": [
                        "data"
                    ],
                    "examples": [
                        {
                            "credential": "access_token",
                            "credential_values": {
                                "token": "fixture-access-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://mail.zoho.com/api/accounts"
                            },
                            "auth_headers": {
                                "Authorization": "Zoho-oauthtoken fixture-access-token"
                            },
                            "response": {
                                "body": {
                                    "status": {
                                        "code": 200
                                    },
                                    "data": [
                                        {
                                            "accountId": "42",
                                            "accountName": "fixture"
                                        }
                                    ]
                                },
                                "account": null
                            },
                            "refused_responses": [
                                {
                                    "status": {
                                        "code": 401
                                    },
                                    "data": []
                                }
                            ],
                            "action": "list_accounts"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "list_accounts",
                        "request": "GET /accounts",
                        "summary": "List the mail accounts visible to the current user."
                    }
                ]
            }
        },
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "US access token",
                "permissions": "Use a Zoho OAuth access token with ZohoMail.accounts.READ for this read.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "Use a token issued for the US data center. Replace the token when it expires."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://www.zoho.com/mail/help/api/get-all-users-accounts.html",
                    "https://www.zoho.com/mail/help/api/getting-started-with-api.html"
                ],
                "quote": "ZohoMail.accounts.READ"
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://www.zoho.com/mail/help/api/get-all-users-accounts.html",
                    "https://www.zoho.com/mail/help/api/getting-started-with-api.html"
                ],
                "quote": "Authorization:Zoho-oauthtoken"
            }
        },
        "gaps": [
            {
                "surface": "sign-in",
                "needs": "oauth.regional_consent",
                "detail": "The documented US access-token request is available. Managed OAuth, refresh, and other data-center routes need account-backed verification."
            }
        ]
    }
};
