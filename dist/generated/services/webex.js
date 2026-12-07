export default {
    "format": 1,
    "id": "webex",
    "name": "Webex",
    "reference": {
        "domain": "webex.com",
        "categories": [
            "chat",
            "video-conferencing"
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Webex REST bearer token",
                "permissions": "The profile read uses spark:people_read. For persistent access, authorize your Webex integration with that scope. Developer portal personal tokens are for short-lived testing.",
                "fields": [
                    {
                        "id": "token",
                        "label": "REST bearer token",
                        "secret": true,
                        "help": "Use a Webex access token that can read the signed-in user's profile."
                    }
                ]
            },
            "mcp_login": {
                "type": "oauth_discovered",
                "label": "Sign in to Webex Messaging MCP",
                "permissions": "An organization administrator must enable the server in Control Hub. OAuth clients register spark:mcp and the required tool scopes up front. Messaging advertises read and write scopes for messages, rooms, memberships, and webhooks.",
                "discover": "https://mcp.webexapis.com/mcp/webex-messaging",
                "registration": "preregistered",
                "client": {
                    "setup": [
                        "Register a Webex integration with your callback, spark:mcp, and the scopes needed for the selected tools. Enable the Messaging MCP server before connecting."
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developer.webex.com/messaging/docs/api/v1/people",
                "base_url": "https://webexapis.com/v1",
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
                    "request": "GET /people/me",
                    "account": "{id}"
                },
                "actions": [
                    {
                        "name": "get_my_profile",
                        "request": "GET /people/me",
                        "summary": "Read the signed-in Webex user's profile."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.webexapis.com/mcp/webex-messaging",
                "registration": "preregistered",
                "accepts": [
                    {
                        "credential": "mcp_login"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.webex.com/docs/understanding-oauth-flow-of-webex-integration",
                    "https://developer.webex.com/messaging/docs/api/v1/people"
                ],
                "quote": "Searching and viewing People requires an auth token with a scope of spark:people_read."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.webex.com/messaging/docs/api/v1/people",
                    "https://developer.webex.com/blog/announcing-the-official-webex-postman-workspace",
                    "https://developer.webex.com/docs/api/v1/people/get-my-own-details"
                ],
                "quote": "GET /v1/people/me"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.webex.com/messaging/docs/messaging-mcp-server",
                    "https://developer.webex.com/mcp/docs/webex-agentic-mcp-servers",
                    "https://mcp.webexapis.com/.well-known/oauth-protected-resource/mcp/webex-messaging",
                    "https://mcp.webexapis.com/.well-known/oauth-authorization-server",
                    "https://developer.webex.com/create/docs/login-with-webex#access-token-endpoint"
                ],
                "quote": "This MCP server must be enabled by your organization's admin in Webex Control Hub before it can be used."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.webex.com/admin/docs/webhooks",
                    "https://developer.webex.com/admin/docs/register-and-manage-webhooks",
                    "https://developer.webex.com/admin/docs/receive-and-verify-webhooks"
                ],
                "quote": "The registration id is not a unique event identifier."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.webex_live_profile_and_spec",
                "detail": "Anonymous profile access returned 401. Acceptance of an authorized user token and a directly importable first-party profile spec remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.webex_registered_client_and_consent",
                "detail": "Public Messaging discovery returned an exact protected resource and a preregistered OAuth issuer with S256. Webex documents a separate Meetings profile and a Webex Client Identity Token flow with per-tool scope elicitation. The registered OAuth client requires tool scopes up front. Tenant enablement, consent, and runtime tool access remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.webex_native_signature_and_delivery",
                "detail": "The platform accepts a registration secret. X-Spark-Signature signs the raw body with HMAC-SHA1, and supported resources may send X-Webex-Signature with labeled SHA-256 and SHA-512 digests. The vendor's synthetic signature example is separate from its sample event. The envelope ID identifies the registration. A signed vendor delivery and automated registration remain unqualified."
            }
        ]
    }
};
