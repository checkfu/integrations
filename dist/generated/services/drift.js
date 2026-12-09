export default {
    "format": 1,
    "id": "drift",
    "name": "Drift",
    "reference": {
        "domain": "drift.com",
        "categories": [
            "sales",
            "customer-support"
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Installed Drift app access token",
                "permissions": "The metadata request reports the organization and grants on this token. Install the app with only the scopes it needs.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Drift access token",
                        "secret": true,
                        "help": "Use the access token from your installed Drift app. Tokens issued by a regular OAuth exchange may expire."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://driftapi.com",
                "url": "https://devdocs.drift.com/docs/get-token-information",
                "accepts": [
                    {
                        "credential": "access_token"
                    }
                ],
                "check": {
                    "body_credential": {
                        "credential": "access_token",
                        "field": "access_token"
                    },
                    "examples": [
                        {
                            "credential": "access_token",
                            "credential_values": {
                                "token": "fixture-token"
                            },
                            "request": {
                                "method": "POST",
                                "url": "https://driftapi.com/app/token_info",
                                "headers": {
                                    "Content-Type": "application/json"
                                },
                                "body": {
                                    "access_token": "fixture-token"
                                }
                            },
                            "auth_headers": {},
                            "response": {
                                "body": {
                                    "authenticated_userid": "orgId:123",
                                    "access_token": "fixture-token",
                                    "token_type": "bearer"
                                },
                                "account": "orgId:123"
                            }
                        }
                    ],
                    "request": "POST /app/token_info",
                    "expect": {
                        "token_type": "bearer"
                    },
                    "account": "{authenticated_userid}"
                }
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://devdocs.drift.com/docs/authentication-and-scopes",
                    "https://devdocs.drift.com/docs/get-token-information"
                ],
                "quote": "An expires_in time of 0"
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://devdocs.drift.com/docs/get-token-information"
                ],
                "quote": "POST https://driftapi.com/app/token_info"
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://devdocs.drift.com/docs/webhook-events-1"
                ],
                "quote": "X-Verification-Token"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.drift_installed_app_receipt",
                "detail": "The JSON metadata request without a token returned 401 and the documented positive shape includes the organization identifier and echoes the access token. The check returns the organization identifier alone. Leave token metadata out of named tool results. A positive receipt from an installed app remains pending."
            },
            {
                "surface": "events",
                "needs": "events.drift_app_token_and_claimed_org",
                "detail": "The app's static verification token is copied into the body and X-Verification-Token. This is a shared token rather than a payload signature. Before enabling delivery, verify the per-app scope, rotation, and how the host handles the claimed organization and replays."
            }
        ]
    }
};
