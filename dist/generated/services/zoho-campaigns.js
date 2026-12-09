export default {
    "format": 1,
    "id": "zoho-campaigns",
    "name": "Zoho Campaigns",
    "reference": {
        "domain": "zoho.com",
        "categories": [
            "marketing"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://campaigns.zoho.com/api/v1.1",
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
                    "request": "GET /getmailinglists?resfmt=JSON&sort=asc&fromindex=1&range=1",
                    "expect": {
                        "code": "0",
                        "status": "success"
                    },
                    "response_fields": [
                        "list_of_details"
                    ],
                    "examples": [
                        {
                            "credential": "access_token",
                            "credential_values": {
                                "token": "fixture-access-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://campaigns.zoho.com/api/v1.1/getmailinglists?resfmt=JSON&sort=asc&fromindex=1&range=1"
                            },
                            "auth_headers": {
                                "Authorization": "Zoho-oauthtoken fixture-access-token"
                            },
                            "response": {
                                "body": {
                                    "code": "0",
                                    "status": "success",
                                    "list_of_details": [
                                        {
                                            "listname": "Example"
                                        }
                                    ]
                                },
                                "account": null
                            },
                            "refused_responses": [
                                {
                                    "code": "2706",
                                    "status": "error"
                                }
                            ]
                        }
                    ]
                }
            }
        },
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "US access token",
                "permissions": "Use a Zoho OAuth access token with ZohoCampaigns.contact.READ for this read.",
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
                    "https://www.zoho.com/campaigns/help/developers/get-mailing-lists.html"
                ],
                "quote": "ZohoCampaigns.contact.READ"
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://www.zoho.com/campaigns/help/developers/get-mailing-lists.html",
                    "https://www.zoho.com/campaigns/help/developers/access-token.html"
                ],
                "quote": "Authorization: Zoho-oauthtoken"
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
