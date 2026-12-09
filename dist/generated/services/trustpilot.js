export default {
    "format": 1,
    "id": "trustpilot",
    "name": "Trustpilot",
    "reference": {
        "domain": "trustpilot.com",
        "categories": [
            "customer-support",
            "marketing"
        ],
        "settings": [
            {
                "id": "business_unit_id",
                "label": "Trustpilot business unit ID",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$",
                "placeholder": "4bf2b69100006400050ce5ee",
                "help": "Obtain the ID for the business unit using the documented domain lookup."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Trustpilot API key",
                "permissions": "Use a key with Business API access. The check reads public categories for the selected business unit.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.trustpilot.com/business-units-api",
                "base_url": "https://api.trustpilot.com/v1",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "apikey",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "api_key",
                            "settings": {
                                "business_unit_id": "4bf2b69100006400050ce5ee"
                            },
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.trustpilot.com/v1/business-units/4bf2b69100006400050ce5ee/categories"
                            },
                            "auth_headers": {
                                "apikey": "fixture"
                            },
                            "response": {
                                "body": {
                                    "categories": [],
                                    "predictedTopCategory": null
                                },
                                "account": null
                            },
                            "action": "get_business_categories",
                            "denied_status": 403
                        }
                    ],
                    "request": "GET /business-units/{business_unit_id}/categories",
                    "response_fields": [
                        "categories"
                    ]
                },
                "actions": [
                    {
                        "name": "get_business_categories",
                        "request": "GET /business-units/{business_unit_id}/categories",
                        "response_media_type": "application/json",
                        "summary": "Read categories for the selected Trustpilot business unit."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.trustpilot.com/business-units-api",
                    "https://developers.trustpilot.com/business-units-api-overview"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.trustpilot_owner_categories",
                "detail": "Verify the categories response with a Business API key and the configured unit. Public categories do not establish ownership of the unit."
            }
        ]
    }
};
