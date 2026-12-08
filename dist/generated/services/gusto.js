export default {
    "format": 1,
    "id": "gusto",
    "name": "Gusto",
    "reference": {
        "domain": "gusto.com",
        "categories": [
            "hr"
        ],
        "settings": [
            {
                "id": "deployment",
                "label": "Gusto API deployment",
                "default": "production",
                "choices": [
                    {
                        "value": "production",
                        "label": "Production",
                        "hosts": {
                            "api": "api.gusto.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "demo",
                        "label": "Demo",
                        "hosts": {
                            "api": "api.gusto-demo.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            }
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Gusto Embedded OAuth access token",
                "permissions": "Token introspection returns the scope and optional bound resource and resource owner. Scope enforcement differs between demo and production.",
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
                "base_url": "https://{deployment.api}",
                "headers": {
                    "X-Gusto-API-Version": "2026-06-15"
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
                    "request": "GET /v1/token_info",
                    "response_fields": [
                        "scope"
                    ]
                },
                "actions": [
                    {
                        "name": "inspect_access_token",
                        "request": "GET /v1/token_info",
                        "summary": "Inspect the token's scopes, associated resource and any resource owner."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.gusto.com/embedded-payroll/reference/get-v1-token-info",
                    "https://docs.gusto.com/embedded-payroll/docs/api-fundamentals"
                ],
                "quote": "X-Gusto-API-Version"
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.gusto.com/embedded-payroll/docs/authentication-and-authorization"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.gusto.com/embedded-payroll/docs/webhooks"
                ],
                "quote": "X-Gusto-Signature"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.gusto_owner_token",
                "detail": "Verify demo and production introspection with authorized applications and their own tokens."
            },
            {
                "surface": "events",
                "needs": "events.gusto_confirmation_and_signature",
                "detail": "Registration returns a verification token through a callback and requires an explicit verification operation. Confirm the signature encoding and vendor delivery before enabling it."
            }
        ]
    }
};
