export default {
    "format": 1,
    "id": "zoho-invoice",
    "name": "Zoho Invoice",
    "reference": {
        "domain": "zoho.com",
        "categories": [
            "accounting"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://www.zohoapis.com/invoice/v3",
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
                    "request": "GET /organizations",
                    "expect": {
                        "code": 0
                    },
                    "response_fields": [
                        "organizations"
                    ],
                    "examples": [
                        {
                            "credential": "access_token",
                            "credential_values": {
                                "token": "fixture-access-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://www.zohoapis.com/invoice/v3/organizations"
                            },
                            "auth_headers": {
                                "Authorization": "Zoho-oauthtoken fixture-access-token"
                            },
                            "response": {
                                "body": {
                                    "code": 0,
                                    "organizations": [
                                        {
                                            "organization_id": "42",
                                            "name": "Example Company"
                                        }
                                    ]
                                },
                                "account": null
                            },
                            "refused_responses": [
                                {
                                    "code": 1,
                                    "organizations": []
                                }
                            ],
                            "action": "list_organizations"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "list_organizations",
                        "request": "GET /organizations",
                        "summary": "List the organizations available to the authenticated Zoho Invoice user."
                    }
                ]
            }
        },
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "US access token",
                "permissions": "Use a Zoho OAuth access token with ZohoInvoice.settings.READ for this read.",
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
                    "https://www.zoho.com/invoice/api/v3/organizations/",
                    "https://www.zoho.com/invoice/api/v3/introduction/"
                ],
                "quote": "ZohoInvoice.settings.READ"
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://www.zoho.com/invoice/api/v3/organizations/",
                    "https://www.zoho.com/invoice/api/v3/introduction/"
                ],
                "quote": "Zoho-oauthtoken"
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
