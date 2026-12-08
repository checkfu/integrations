export default {
    "format": 1,
    "id": "hotjar",
    "name": "Hotjar",
    "reference": {
        "domain": "hotjar.com",
        "categories": [
            "analytics",
            "forms"
        ],
        "settings": [
            {
                "id": "site_id",
                "label": "Hotjar site ID",
                "placeholder": "12345",
                "pattern": "^[1-9][0-9]{0,19}$",
                "help": "Copy the numeric ID from the Surveys page of the intended Hotjar site."
            }
        ],
        "credentials": {
            "client": {
                "type": "client_credentials",
                "label": "Hotjar Responses API client",
                "token_url": "https://api.hotjar.io/v1/oauth/token",
                "client_auth": "client_secret_post",
                "permissions": "Uses the Responses API permissions of the selected organization. The check reads one page of survey metadata for a configured site.",
                "client": {
                    "setup": [
                        "In the intended Hotjar organization, open the Responses API settings and provision an API key if the organization has access.",
                        "Copy the client ID and secret supplied for that key."
                    ]
                }
            },
            "access_token": {
                "type": "secret",
                "label": "Short-lived Hotjar Responses API token",
                "permissions": "Reads surveys the Responses API key and organization can access.",
                "fields": [
                    {
                        "id": "token",
                        "label": "OAuth access token",
                        "secret": true,
                        "help": "Exchange the Responses API client ID and secret for a token using the documented client credentials flow."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.hotjar.io/v1",
                "accepts": [
                    {
                        "credential": "client",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {access_token}"
                        }
                    },
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /sites/{site_id}/surveys?limit=1&with_questions=false",
                    "response_fields": [
                        "results"
                    ]
                },
                "actions": [
                    {
                        "name": "list_site_surveys",
                        "request": "GET /sites/{site_id}/surveys?limit=20&with_questions=false",
                        "summary": "Read one page of survey metadata, including names, status, type, dates, API links, and the next cursor. Questions are omitted and survey responses are outside the operation."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://support.contentsquare.com/hc/en-us/articles/37271834923665-Responses-API-reference-for-surveys"
                ],
                "quote": "GET /v1/sites/:site_id/surveys"
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://support.contentsquare.com/hc/en-us/articles/37271834923665-Responses-API-reference-for-surveys"
                ],
                "quote": "grant_type=client_credentials"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.hotjar_owner_responses_application",
                "detail": "Guided checks accept a manually exchanged access token. Verify hosted client-credentials exchange and a one-item read on a site in an eligible organization. Survey response contents are outside the offered reads."
            }
        ]
    }
};
