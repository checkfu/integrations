export default {
    "format": 1,
    "id": "reply-io",
    "name": "Reply.io",
    "reference": {
        "domain": "reply.io",
        "categories": [
            "sales"
        ],
        "credentials": {
            "personal_key": {
                "type": "secret",
                "label": "Reply.io personal API key",
                "permissions": "Use a scoped My API key from a Reply plan with API access. The current-user endpoint requires a valid key and no extra scopes. Leave data, messaging, sequence, billing, and legacy permissions off for this read.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal API key",
                        "secret": true,
                        "help": "In the Reply dashboard, open Settings, then API keys, and select Create My API key. Reply shows an upgrade banner when the plan lacks API access."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.reply.io/v3",
                "url": "https://docs.reply.io/api-reference/user-account/get-current-user",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "personal_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /whoami",
                    "response_fields": [
                        "userId",
                        "username",
                        "teamId"
                    ]
                },
                "actions": [
                    {
                        "name": "get_current_user",
                        "request": "GET /whoami",
                        "response_media_type": "application/json",
                        "summary": "Read the authenticated user's ID, username, team ID and name, and organization ID and name when available."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.reply.io/api-reference/authentication.md",
                    "https://support.reply.io/hc/reply-help-center/articles/api-keys"
                ],
                "quote": "Authorization: Bearer YOUR_API_KEY"
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.reply.io/api-reference/user-account/get-current-user.md",
                    "https://docs.reply.io/api-reference/introduction",
                    "https://docs.reply.io/api-reference/bundled.yaml"
                ],
                "quote": "No scope required"
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.reply.io/api-reference/webhooks/create-a-webhook-subscription.md",
                    "https://docs.reply.io/api-reference/webhooks/delete-a-webhook-subscription.md",
                    "https://docs.reply.io/webhook-event-payloads.md"
                ],
                "quote": "Requires the webhooks:write scope"
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.reply.io/mcp/connect.md",
                    "https://mcp.reply.io/.well-known/oauth-protected-resource/",
                    "https://oauth.reply.io/.well-known/oauth-authorization-server"
                ],
                "quote": "OAuth grants access to the **full tool catalog**"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.reply_owner_key_receipt",
                "detail": "An anonymous request returned HTTP 401 with WWW-Authenticate Bearer and an application/problem+json body stating Authentication credentials are missing or invalid. This matches the endpoint's error example. The authentication guide describes an empty body, so denial is determined by status. The successful schema requires userId, username and teamId. The check omits the numeric user ID from the account identity because the schema gives it no safe integer bound. A real owner-key success remains unverified. Team keys can act as the team owner or a selected member. Organization keys require explicit act-as headers. The guided setup uses a personal key. The vendor OpenAPI contains broader reads and mutations. The named action projects only the fixed current-user read."
            },
            {
                "surface": "events",
                "needs": "events.reply_webhook_delivery_proof",
                "detail": "The v3 API documents subscription creation and deletion with webhooks:write. Creation takes an event type, URL, and optional scope and payload settings. A vendor signature, authorized lifecycle, and trusted delivery identity remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.reply_secure_discovery_and_scoped_tools",
                "detail": "Anonymous initialization at https://mcp.reply.io/ returned HTTP 401 with an http resource_metadata address. The independently fetched HTTPS resource metadata pointed to https://oauth.reply.io, whose metadata advertises client ID metadata documents, dynamic registration and S256. Reply documents allow-listed dynamic registration and full tool access under OAuth. It recommends the separate scoped personal Bearer key flow for limited access. A secure advertised discovery chain and access to only metadata tools with an owner key remain unverified."
            }
        ]
    }
};
