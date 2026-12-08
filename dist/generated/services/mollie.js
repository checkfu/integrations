export default {
    "format": 1,
    "id": "mollie",
    "name": "Mollie",
    "reference": {
        "domain": "mollie.com",
        "categories": [
            "payments"
        ],
        "settings": [
            {
                "id": "profile_id",
                "label": "Mollie website profile ID",
                "placeholder": "pfl_fixture",
                "pattern": "^pfl_[A-Za-z0-9]{1,28}$",
                "help": "Enter a live profile ID beginning with pfl_ followed by letters and digits. The profile must belong to the connected merchant account."
            }
        ],
        "credentials": {
            "sign_in": {
                "type": "oauth",
                "label": "Sign in with Mollie using your own Mollie app",
                "permissions": "Read website profiles in the consenting merchant account with profiles.read.",
                "authorization_url": "https://my.mollie.com/oauth2/authorize",
                "token_url": "https://api.mollie.com/oauth2/tokens",
                "client_auth": "client_secret_basic",
                "scopes": [
                    "profiles.read"
                ],
                "client": {
                    "setup": [
                        "In the Mollie Web App, go to Developers, Your apps, and create an application.",
                        "Set the redirect URI to {redirect_url}.",
                        "Copy the client ID and secret from the app details."
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.mollie.com/v2",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ],
                "check": {
                    "request": "GET /profiles/{profile_id}",
                    "expect": {
                        "resource": "profile"
                    },
                    "response_fields": [
                        "id",
                        "name"
                    ]
                },
                "actions": [
                    {
                        "name": "get_profile",
                        "request": "GET /profiles/{profile_id}",
                        "summary": "Read the selected website profile, including its ID, name, and business contact details."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.mollie.com/reference/get-profile",
                    "https://docs.mollie.com/reference/common-data-types"
                ],
                "quote": "OAuth access with profiles.read"
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.mollie.com/docs/authentication-via-oauth",
                    "https://docs.mollie.com/reference/authorize-endpoint",
                    "https://docs.mollie.com/reference/oauth-generate-tokens",
                    "https://docs.mollie.com/reference/authentication"
                ],
                "quote": "Basic authentication"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.mollie_owner_profile_grant",
                "detail": "Verify app registration, merchant consent, token renewal and the selected profile on a dedicated merchant account."
            }
        ]
    }
};
