export default {
    "format": 1,
    "id": "bird",
    "name": "Bird (MessageBird)",
    "reference": {
        "domain": "bird.com",
        "categories": [
            "communications"
        ],
        "settings": [
            {
                "id": "workspace_id",
                "label": "Bird Engagement workspace ID",
                "pattern": "^[A-Za-z0-9_-]{1,128}$",
                "help": "Enter the workspace ID from the Engagement Platform at app.bird.com."
            }
        ],
        "credentials": {
            "workspace_key": {
                "type": "secret",
                "label": "Bird Engagement workspace access key",
                "permissions": "In the selected workspace, grant only the Developer permissions needed to view the channel list.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Workspace access key",
                        "secret": true,
                        "help": "In app.bird.com, open Workspace > Team > Access keys and create a scoped workspace access key."
                    }
                ]
            },
            "mcp_login": {
                "type": "oauth_discovered",
                "label": "Sign in to Bird MCP",
                "discover": "https://mcp.bird.com",
                "registration": "dynamic",
                "permissions": "The hosted MCP server requests a separate Bird OAuth grant limited by the signed-in user's permissions and the scopes they approve."
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.bird.com",
                "accepts": [
                    {
                        "credential": "workspace_key",
                        "send": {
                            "header": "Authorization",
                            "value": "AccessKey {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /workspaces/{workspace_id}/channels?limit=1",
                    "response_fields": [
                        "results"
                    ]
                },
                "actions": [
                    {
                        "name": "list_one_channel",
                        "request": "GET /workspaces/{workspace_id}/channels?limit=1",
                        "summary": "Read at most one configured channel from the selected Engagement workspace."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.bird.com",
                "registration": "dynamic",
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
                    "https://bird.com/docs/engagement-platform/api/api-access/api-authorization"
                ],
                "quote": "Authorization: AccessKey <access-key>"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://bird.com/docs/engagement-platform/api/channels-api",
                    "https://bird.com/docs/engagement-platform/api/channels-api/api-reference/channels-management"
                ]
            },
            "api_namespaces": {
                "read": "2026-12-07",
                "from": [
                    "https://bird.com/docs/knowledge-base/account/coming-from-messagebird",
                    "https://developers.messagebird.com/api/"
                ],
                "quote": "A MessageBird access key works with the MessageBird API at rest.messagebird.com."
            },
            "regional_credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://bird.com/docs/guides/authentication"
                ],
                "quote": "Workspace API keys authenticate requests to the Bird API as bearer tokens."
            },
            "regional_openapi": {
                "read": "2026-12-07",
                "from": [
                    "https://bird.com/openapi.json"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://bird.com/docs/ai/mcp-server",
                    "https://mcp.bird.com/.well-known/oauth-protected-resource",
                    "https://platform.bird.com/.well-known/oauth-authorization-server"
                ],
                "quote": "Both hosted endpoints use Streamable HTTP and the same Bird OAuth sign-in"
            },
            "engagement_events": {
                "read": "2026-12-07",
                "from": [
                    "https://bird.com/docs/engagement-platform/api/notifications-api/api-reference/webhook-subscriptions/create-a-webhook-subscription",
                    "https://bird.com/docs/engagement-platform/api/notifications-api/api-reference/webhook-subscriptions/verifying-a-webhook-subscription"
                ],
                "quote": "Create a SHA256 hash checksum of the request body as a binary result"
            },
            "regional_events": {
                "read": "2026-12-07",
                "from": [
                    "https://bird.com/docs/guides/webhooks",
                    "https://bird.com/explained/platform/how-do-i-verify-a-webhook-signature"
                ],
                "quote": "Bird signs the event identifier, delivery-attempt timestamp and raw request body joined with periods."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.bird_platform_namespaces",
                "detail": "Legacy Connectivity uses its own MessageBird access key at rest.messagebird.com. The regional Bird API uses bk_ Bearer keys at us1.platform.bird.com or eu1.platform.bird.com. Bird's published OpenAPI targets that regional API and includes writes. This definition exposes the bounded Engagement read at api.bird.com."
            },
            {
                "surface": "api",
                "needs": "api.bird_bound_action_projection",
                "detail": "The Engagement channel action uses the configured workspace and a fixed one-result limit. The direct named action preserves those bounds. The product OpenAPI projection cannot carry both constraints."
            },
            {
                "surface": "mcp",
                "needs": "mcp.bird_workspace_consent",
                "detail": "Public OAuth discovery advertises dynamic registration. Workspace consent and an authorized read tool call require a Bird account."
            },
            {
                "surface": "events",
                "needs": "events.bird_engagement_checksum",
                "detail": "Engagement documents POST /workspaces/{workspaceId}/webhook-subscriptions with a signingKey. Delivery verification needs the exact receiver URL and binary SHA256 body digest alongside the messagebird-request-timestamp header, joined by newlines before HMAC-SHA256. The current verifier does not support this input."
            },
            {
                "surface": "events",
                "needs": "events.bird_regional_signed_delivery",
                "detail": "The regional Bird API documents POST /v1/webhooks with webhooks:write and Standard Webhooks delivery signatures. It needs a Bird-signed delivery fixture and setup check for that separate credential namespace."
            }
        ]
    }
};
