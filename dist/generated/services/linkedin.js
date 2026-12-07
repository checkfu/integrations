export default {
    "format": 1,
    "id": "linkedin",
    "name": "LinkedIn",
    "reference": {
        "domain": "linkedin.com",
        "categories": [
            "social"
        ],
        "credentials": {
            "member_oidc": {
                "type": "oauth",
                "label": "Sign in with LinkedIn",
                "authorization_url": "https://www.linkedin.com/oauth/v2/authorization",
                "token_url": "https://www.linkedin.com/oauth/v2/accessToken",
                "client_auth": "client_secret_post",
                "scopes": [
                    "openid",
                    "profile"
                ],
                "permissions": "Read the signed-in member's basic profile.",
                "client": {
                    "setup": [
                        "In the Developer Portal, request the Sign In with LinkedIn using OpenID Connect product.",
                        "Register this HTTPS callback URL: {redirect_url}"
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.linkedin.com",
                "accepts": [
                    {
                        "credential": "member_oidc",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v2/userinfo",
                    "account": "{sub}"
                },
                "actions": [
                    {
                        "name": "get_userinfo",
                        "request": "GET /v2/userinfo",
                        "summary": "Read the signed-in member's basic profile."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/linkedin/shared/authentication/authorization-code-flow"
                ],
                "quote": "POST https://www.linkedin.com/oauth/v2/accessToken"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/linkedin/consumer/integrations/self-serve/sign-in-with-linkedin-v2"
                ],
                "quote": "Authorization: Bearer <access token>"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/linkedin/shared/api-guide/webhook-validation"
                ],
                "quote": "Combine the literal string `hmacsha256=` with the raw JSON POST body to build the string-to-sign."
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.handshake_computed_response",
                "detail": "Approved applications must answer recurring GET challenges using their app secret."
            }
        ]
    }
};
