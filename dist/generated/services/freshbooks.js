export default {
    "format": 1,
    "id": "freshbooks",
    "name": "FreshBooks",
    "reference": {
        "domain": "freshbooks.com",
        "categories": [
            "accounting"
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "FreshBooks OAuth access token",
                "permissions": "Authorize an OAuth application with user:profile:read to call the identity endpoint. The access token is issued by FreshBooks after browser consent.",
                "fields": [
                    {
                        "id": "token",
                        "label": "OAuth access token",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://www.freshbooks.com/api/identity_model",
                "base_url": "https://api.freshbooks.com",
                "headers": {
                    "Api-Version": "alpha",
                    "Accept": "application/json",
                    "Content-Type": "application/json"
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
                    "request": "GET /auth/api/v1/users/me",
                    "account": "{response.id}"
                },
                "actions": [
                    {
                        "name": "get_profile",
                        "request": "GET /auth/api/v1/users/me",
                        "summary": "Read the signed-in user's identity, profile, and business memberships."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://www.freshbooks.com/api/identity_model",
                    "https://www.freshbooks.com/api/start/"
                ],
                "quote": "user:profile:read"
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://www.freshbooks.com/api/authentication"
                ],
                "quote": "https://api.freshbooks.com/auth/oauth/token"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://www.freshbooks.com/api/webhooks"
                ],
                "quote": "X-FreshBooks-Hmac-SHA256"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://www.freshbooks.com/press/releases/freshbooks-anthropicmcpconnector",
                    "https://support.freshbooks.com/hc/en-us/articles/49963536840077-How-does-the-FreshBooks-plugin-for-ChatGPT-work"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.freshbooks_owner_oauth",
                "detail": "Qualify consent and refresh with a registered app and a test owner. FreshBooks rotates its refresh token on exchange."
            },
            {
                "surface": "events",
                "needs": "events.freshbooks_verification_and_canonical_form",
                "detail": "FreshBooks POSTs the verifier and callback ID after registration. The receiver PUTs the verifier back and retains it as the signing key. Verification signs JSON serialized from URL-encoded fields with string values. Confirm the exact field order, serialization, and replay identity against a delivery."
            },
            {
                "surface": "mcp",
                "needs": "mcp.freshbooks_generic_client_setup",
                "detail": "The vendor documents client-specific plugins. A public endpoint and generic registration instructions need verification."
            }
        ]
    }
};
