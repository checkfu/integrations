export default {
    "format": 1,
    "id": "salesloft",
    "name": "Salesloft",
    "reference": {
        "domain": "salesloft.com",
        "categories": [
            "crm"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Salesloft customer API key",
                "permissions": "Acts as the user who issued the key, within the selected key scopes and that user's permissions. The current-user operation requires no specific scope. Salesloft requires at least one scope to create a key. The team:read scope can also read team data.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Salesloft API key",
                        "secret": true,
                        "help": "For an existing Salesloft customer account, create a key under Your Applications, then API Keys. If the form requires a scope for this check, select only team:read."
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Salesloft MCP",
                "permissions": "Uses the permissions of the signed-in Salesloft user and the scopes approved for the MCP client. The issuer advertises read scopes and ai_feedback:write.",
                "discover": "https://mcp.salesloft.com/sse",
                "registration": "dynamic",
                "client": {
                    "setup": [
                        "Use a Salesloft team with an Agent package and have a team admin enable the MCP server.",
                        "Sign in with your Salesloft user and review the requested permissions."
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.salesloft.com/docs/api/me-index/",
                "base_url": "https://api.salesloft.com/v2",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /me",
                    "response_fields": [
                        "data.id"
                    ]
                }
            },
            "mcp": {
                "url": "https://mcp.salesloft.com/sse",
                "registration": "dynamic",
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
                    "https://developers.salesloft.com/docs/platform/api-basics/api-key-authentication/",
                    "https://developers.salesloft.com/docs/platform/api-basics/scopes/"
                ],
                "quote": "Authorization: Bearer YOUR_API_KEY"
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.salesloft.com/docs/api/me-index/",
                    "https://developers.salesloft.com/docs/platform/api-basics/request-response-format/"
                ],
                "quote": "The key that all returned data lives under is called data"
            },
            "oauth": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.salesloft.com/docs/platform/api-basics/oauth-authentication/",
                    "https://developers.salesloft.com/docs/api/salesloft-platform/"
                ],
                "quote": "https://accounts.salesloft.com/oauth/token"
            },
            "regions": {
                "read": "2026-12-08",
                "from": [
                    "https://www.salesloft.com/legal/salesloft-security-measures-description",
                    "https://developers.salesloft.com/docs/api/me-index/"
                ],
                "quote": "depending on the applicable service configuration and customer selection"
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://help.salesloft.com/s/article/Salesloft-MCP-Server",
                    "https://help.salesloft.com/s/article/Connect-Salesloft-MCP-Server-in-ChatGPT?language=en_US",
                    "https://mcp.salesloft.com/.well-known/oauth-protected-resource/sse",
                    "https://accounts.salesloft.com/.well-known/oauth-authorization-server/sse"
                ],
                "quote": "https://accounts.salesloft.com/oauth/client/register"
            },
            "webhook_signature": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.salesloft.com/docs/platform/webhooks/delivery-headers/"
                ],
                "quote": "The HMAC hex digest of the response body."
            },
            "webhook_lifecycle": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.salesloft.com/docs/platform/webhooks/introduction/",
                    "https://developers.salesloft.com/docs/platform/webhooks/event-types/",
                    "https://developers.salesloft.com/docs/api/webhook-subscriptions-create/",
                    "https://developers.salesloft.com/docs/api/webhook-subscriptions-update/",
                    "https://developers.salesloft.com/docs/api/webhook-subscriptions-destroy/"
                ],
                "quote": "A failing webhook is retried three additional times, spaced 15 seconds apart"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.salesloft_current_user_owner_receipt",
                "detail": "GET https://api.salesloft.com/v2/me returned 401 without a bearer credential. Its generated 200 example shows id, guid, name and email for the issuing user. The response-format guide documents the data envelope. The fixture puts the published object inside that envelope and the check returns credential status only. A scoped customer key and the exact successful wire response remain unverified. A current, importable OpenAPI document remains unqualified."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.salesloft_partner_client_exchange",
                "detail": "Partners use an OAuth authorization-code app registered with its callback, client ID and client secret. Salesloft documents https://accounts.salesloft.com/oauth/authorize and https://accounts.salesloft.com/oauth/token. The token and refresh requests put the client ID and secret in the request body. The guide shows JSON examples and also mentions form encoding in Postman troubleshooting. The sample access token lifetime is 7200 seconds, and a refresh revokes previous refresh tokens. Partner approval, exact wire encoding, successful consent and replacement-token handling remain unverified."
            },
            {
                "surface": "settings",
                "needs": "settings.salesloft_regional_owner_receipts",
                "detail": "Salesloft documents US and EU hosting based on configuration and customer selection. The cited REST reference publishes api.salesloft.com. Separate regional REST, OAuth and delivery routing remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.salesloft_generic_client_consent_and_tools",
                "detail": "The vendor documents the SSE address and dynamic registration for its ChatGPT custom connector. Anonymous discovery returned the protected resource and its accounts.salesloft.com/sse issuer, which advertises dynamic registration, S256 and a revocation endpoint. A registered client, redirect acceptance, enabled-team consent, current_user tool access and revocation remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.salesloft_callback_token_and_delivery",
                "detail": "The team subscription API uses an OAuth token or API key with scopes and permissions for the selected event. POST /v2/webhook_subscriptions creates a subscription, PUT on its ID controls enabled state, and DELETE removes it. Deliveries use x-salesloft-signature for a hex HMAC-SHA1 over the body keyed by callback_token. The x-salesloft-event header is outside that signature. The create reference also says callback_token appears in deliveries. Keep webhook setup pending until an owner receipt establishes secret-safe payload handling, event routing and retry identity. Registration, signed delivery and removal remain unverified."
            }
        ]
    }
};
