export default {
    "format": 1,
    "id": "keap",
    "name": "Keap",
    "reference": {
        "domain": "keap.com",
        "categories": [
            "crm"
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Keap bearer token",
                "permissions": "Use credentials issued to the intended Keap application and account.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Bearer token",
                        "secret": true,
                        "help": "Use a Keap Personal Access Token or a current OAuth access token for the intended account."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.keap.com/crm/rest/v2",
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
                    "request": "GET /businessProfile",
                    "response_fields": [
                        "name"
                    ]
                },
                "actions": [
                    {
                        "name": "get_business_profile",
                        "request": "GET /businessProfile",
                        "summary": "Read the authenticated Keap account's business profile."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://raw.githubusercontent.com/infusionsoft/keap-sdk-php/main/docs/Api/BusinessProfileApi.md",
                    "https://raw.githubusercontent.com/infusionsoft/keap-sdk-php/main/docs/Model/GetBusinessProfileResponse.md"
                ],
                "quote": "Retrieves Business Profile information."
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.keap.com/docs/getting-started",
                    "https://developer.keap.com/docs/resources/personal-access-tokens",
                    "https://raw.githubusercontent.com/infusionsoft/keap-sdk-php/main/docs/Api/BusinessProfileApi.md"
                ],
                "quote": "Authorization: Bearer"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.keap_owner_business_profile",
                "detail": "Verify a positive profile read with an owner-issued token. The positive check requires a configured business name."
            }
        ]
    }
};
