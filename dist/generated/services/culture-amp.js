export default {
    "format": 1,
    "id": "culture-amp",
    "name": "Culture Amp",
    "reference": {
        "domain": "cultureamp.com",
        "categories": [
            "hr"
        ],
        "settings": [
            {
                "id": "employee_id",
                "label": "Culture Amp employee UUID",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$",
                "help": "Choose the exact employee record whose basic profile this credential is intended to access."
            }
        ],
        "credentials": {
            "client": {
                "type": "client_credentials",
                "label": "Culture Amp production API client",
                "token_url": "https://api.cultureamp.com/v1/oauth2/token",
                "client_auth": "client_secret_post",
                "scopes": [
                    "target-entity:8ed17dce-9eca-4383-a9e1-54f82c362b6d:employees-read"
                ],
                "permissions": "Reads basic employee data in the account that issued the client. An account owner creates the credential.",
                "client": {
                    "setup": [
                        "In the intended Culture Amp account, open Admin Settings, then API, and create an API credential with employees-read.",
                        "Copy the client ID and secret. The scope uses Culture Amp's fixed production API entity ID."
                    ]
                }
            },
            "access_token": {
                "type": "secret",
                "label": "Short-lived Culture Amp access token",
                "permissions": "An account owner provisions an API client. Request only employees-read for the intended account.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Bearer access token",
                        "secret": true,
                        "help": "Exchange your client credentials for an access token using the documented production API scope with employees-read."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.cultureamp.com/v1",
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
                    "request": "GET /employees/{employee_id}",
                    "response_fields": [
                        "data.id"
                    ]
                },
                "actions": [
                    {
                        "name": "get_employee",
                        "request": "GET /employees/{employee_id}",
                        "summary": "Read the selected employee's profile. It can include their organization employee identifier, email, name, birth date, employment dates, and related resource links."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.api.cultureamp.com/reference/get-employee",
                    "https://api.cultureamp.com/spec"
                ],
                "quote": "Returns the details of an employee corresponding to the provided Culture Amp employee identifier"
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.api.cultureamp.com/docs/customer-guide-getting-credentials",
                    "https://docs.api.cultureamp.com/docs/customer-guide-authorization-scopes",
                    "https://docs.api.cultureamp.com/docs/partner-guide-authentication"
                ],
                "quote": "client id and client secret"
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://support.cultureamp.com/en/articles/16754009-activate-culture-amp-mcp-for-your-account"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.culture_amp_owner_employee",
                "detail": "Verify one allowed employee record after exchanging an authorized account client."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.culture_amp_owner_exchange",
                "detail": "Verify the production client-credentials exchange with an account-issued client limited to employees-read. The sandbox uses a different scope entity."
            },
            {
                "surface": "mcp",
                "needs": "oauth.culture_amp_general_client",
                "detail": "Public documentation lists supported clients through an account-admin setup. A general-client endpoint and consent are unverified."
            }
        ]
    }
};
