export default {
    "format": 1,
    "id": "pardot",
    "name": "Salesforce Account Engagement",
    "reference": {
        "domain": "pardot.com",
        "categories": [
            "marketing"
        ],
        "settings": [
            {
                "id": "business_unit_id",
                "label": "Account Engagement business unit ID",
                "placeholder": "0Uv000000000001AAA",
                "pattern": "^[A-Za-z0-9]{18}$",
                "help": "Copy the business unit ID from Salesforce Setup in the intended production org."
            },
            {
                "id": "campaign_id",
                "label": "Account Engagement campaign ID",
                "placeholder": "123",
                "pattern": "^[0-9]{1,20}$",
                "help": "Enter the numeric campaign ID from the selected Account Engagement business unit."
            }
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Salesforce OAuth access token",
                "permissions": "The Salesforce user needs API access and permission to view campaigns in the chosen Account Engagement business unit.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "Supply an access token issued by Salesforce OAuth for the intended production user."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://pi.pardot.com/api/v5",
                "headers": {
                    "Pardot-Business-Unit-Id": "{business_unit_id}"
                },
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /objects/campaigns/{campaign_id}?fields=id,name",
                    "response_fields": [
                        "id",
                        "name"
                    ],
                    "examples": [
                        {
                            "credential": "access_token",
                            "settings": {
                                "business_unit_id": "0Uv000000000001AAA",
                                "campaign_id": "123"
                            },
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://pi.pardot.com/api/v5/objects/campaigns/123?fields=id%2Cname",
                                "headers": {
                                    "Pardot-Business-Unit-Id": "0Uv000000000001AAA"
                                }
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "action": "get_campaign",
                            "response": {
                                "body": {
                                    "id": 123,
                                    "name": "Fixture"
                                },
                                "account": null
                            },
                            "refused_responses": [
                                {
                                    "message": "Invalid business unit"
                                }
                            ],
                            "rejected_settings": [
                                {
                                    "setting": "business_unit_id",
                                    "value": "unknown"
                                },
                                {
                                    "setting": "campaign_id",
                                    "value": "../campaigns"
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_campaign",
                        "request": "GET /objects/campaigns/{campaign_id}?fields=id,name",
                        "summary": "Get the ID and name of the selected Account Engagement campaign."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.salesforce.com/docs/marketing/pardot/guide/campaign-v5.html",
                    "https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.html"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.salesforce.com/docs/marketing/pardot/guide/authentication.html"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_salesforce_oauth_receipt",
                "detail": "Verify the production campaign read with an owner-supplied Salesforce OAuth token. Managed sign-in and the separate sandbox host need their own verification."
            }
        ]
    }
};
