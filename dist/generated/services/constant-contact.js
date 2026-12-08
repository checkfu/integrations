export default {
    "format": 1,
    "id": "constant-contact",
    "name": "Constant Contact",
    "reference": {
        "domain": "constantcontact.com",
        "categories": [
            "marketing"
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "V3 OAuth access token",
                "permissions": "The account summary needs the account_read scope and the signed-in user's account:read privilege. The token may hold additional scopes from the grant.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "Complete Constant Contact's V3 OAuth authorization with the account_read scope, then paste the access token from the token response. Replace it when it expires."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://v3.developer.constantcontact.com/api_guide/account-services/account-get-details",
                "base_url": "https://api.cc.email/v3",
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
                    "request": "GET /account/summary",
                    "account": "{encoded_account_id}"
                },
                "actions": [
                    {
                        "name": "get_account_summary",
                        "request": "GET /account/summary",
                        "response_media_type": "application/json",
                        "summary": "Read the organization, account identifier and location settings, and account contact details including the contact name, email, phone and website. The request omits extra fields."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://v3.developer.constantcontact.com/api_guide/oauth2-authorization/auth-overview"
                ],
                "quote": "Authorization: Bearer {your_JWT_access_token}"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://v3.developer.constantcontact.com/api_guide/account-services/account-get-details"
                ],
                "quote": "account:read"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.constant_contact_owner_read_receipt",
                "detail": "An owner-issued access token, a successful account read, and host-managed OAuth consent and refresh remain pending."
            }
        ]
    }
};
