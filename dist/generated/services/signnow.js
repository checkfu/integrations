export default {
    "format": 1,
    "id": "signnow",
    "name": "SignNow",
    "reference": {
        "domain": "signnow.com",
        "categories": [
            "documents",
            "e-signature"
        ],
        "credentials": {
            "user_token": {
                "type": "secret",
                "label": "SignNow OAuth access token",
                "permissions": "Acts as the SignNow user who granted access. The credential check retains the user ID from the documented identity response.",
                "fields": [
                    {
                        "id": "token",
                        "label": "User access token",
                        "secret": true,
                        "help": "Obtain an OAuth access token using the SignNow authorization flow for your application. Use a fresh token when it expires."
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to SignNow MCP",
                "permissions": "The hosted tools act within the authorized SignNow account and include reading documents and sending invites. Review the consent before connecting.",
                "discover": "https://mcp-server.signnow.com/mcp",
                "registration": "client_id_document"
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.signnow.com/docs/user/operations/get-user-info.md",
                "base_url": "https://api.signnow.com",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "user_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "user_token",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.signnow.com/user"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "id": "fixture-user",
                                    "emails": [
                                        "fixture@example.test"
                                    ]
                                },
                                "account": "fixture-user"
                            },
                            "denied_status": 400
                        }
                    ],
                    "request": "GET /user",
                    "response_fields": [
                        "id"
                    ],
                    "account": "{id}"
                }
            },
            "mcp": {
                "url": "https://mcp-server.signnow.com/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    }
                ]
            }
        },
        "sources": {
            "key": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.signnow.com/docs/authentication.md"
                ]
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.signnow.com/docs/user/operations/get-user-info.md",
                    "https://github.com/signnow/SignNowPHPSDK/blob/master/src/SignNow/Api/User/Request/UserGet.php"
                ],
                "quote": "Details of the user account."
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.signnow.com/docs/mcp-hosted-setup.md",
                    "https://docs.signnow.com/docs/mcp-tools.md",
                    "https://mcp-server.signnow.com/.well-known/oauth-protected-resource/mcp",
                    "https://mcp-server.signnow.com/.well-known/oauth-authorization-server"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.signnow.com/docs/guides-webhooks.md",
                    "https://docs.signnow.com/docs/guides-handling-signnow-event-callbacks.md"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.signnow_owner_identity",
                "detail": "Verify the protected identity response with an owner-authorized token. A refresh or interactive consent flow is separate from this token check."
            },
            {
                "surface": "mcp",
                "needs": "mcp.signnow_owner_consent",
                "detail": "Anonymous initialize returned an OAuth challenge. The exact resource and issuer advertised client ID metadata documents and S256. Test consent, a scoped read, and revocation with an owner account."
            },
            {
                "surface": "events",
                "needs": "events.signnow_signed_delivery_and_cleanup",
                "detail": "Verify the current subscribed event, signature or authenticated retrieval, a stable delivery identity, and revocation with an owned tenant."
            }
        ]
    }
};
