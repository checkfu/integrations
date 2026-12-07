export default {
    "format": 1,
    "id": "surveymonkey",
    "name": "SurveyMonkey",
    "reference": {
        "domain": "surveymonkey.com",
        "categories": [
            "forms",
            "analytics"
        ],
        "settings": [
            {
                "id": "api_host",
                "label": "SurveyMonkey API hostname",
                "default": "api.surveymonkey.com",
                "help": "Use your account's API hostname. The default is for US accounts.",
                "host": {
                    "suffixes": [
                        "api.surveymonkey.com",
                        "api.eu.surveymonkey.com",
                        "api.surveymonkey.ca"
                    ]
                },
                "pattern": "^api\\.(?:surveymonkey\\.(?:com|ca)|eu\\.surveymonkey\\.com)$"
            }
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "SurveyMonkey access token",
                "permissions": "Public app tokens need users_read for the credential check and surveys_read for the list action.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "For a private app, copy the token from the app's Settings in My Apps."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{api_host}",
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "headers": {
                    "Accept": "application/json"
                },
                "check": {
                    "request": "GET /v3/users/me",
                    "account": "{id}"
                },
                "actions": [
                    {
                        "name": "list_surveys",
                        "request": "GET /v3/surveys?page=1&per_page=5",
                        "summary": "List the first five surveys available to the signed-in account."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://api.surveymonkey.com/v3/docs#authentication",
                    "https://api.surveymonkey.com/v3/docs#access-url"
                ],
                "quote": "Authorization: Bearer {access-token}"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://api.surveymonkey.com/v3/docs#api-endpoints-get-users-me",
                    "https://api.surveymonkey.com/v3/docs#api-endpoints-get-surveys"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://www.surveymonkey.com/apps/BKcduxPnkCN4NFCRokUYCw_3D_3D/details/",
                    "https://mcp.surveymonkey.com/.well-known/oauth-protected-resource"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://api.surveymonkey.com/v3/docs#api-endpoints--webhook-callbacks"
                ]
            }
        },
        "gaps": [
            {
                "surface": "mcp",
                "needs": "mcp.resource_metadata_scope",
                "detail": "Protected-resource metadata names the origin, while the documented endpoint ends in /mcp. The vendor also requires an approved client callback."
            },
            {
                "surface": "events",
                "needs": "events.vendor_signed_fixture",
                "detail": "Qualification needs a vendor signature and fixture key and a HEAD response for callback validation."
            }
        ]
    }
};
