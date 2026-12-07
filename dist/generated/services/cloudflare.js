export default {
    "format": 1,
    "id": "cloudflare",
    "name": "Cloudflare",
    "reference": {
        "domain": "cloudflare.com",
        "categories": [
            "infrastructure"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.cloudflare.com/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "sign_in"
                    },
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            },
            "api": {
                "type": "actions",
                "base_url": "https://api.cloudflare.com",
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /client/v4/user/tokens/verify"
                },
                "actions": [
                    {
                        "name": "verify_token",
                        "request": "GET /client/v4/user/tokens/verify",
                        "summary": "Fetch the current status of the token sent in the Authorization header; a valid token answers with a result holding its id and status active."
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "requires": "Access to the account's notifications, where a webhook destination is created.",
                "setup": [
                    "In the Cloudflare dashboard, go to Alerts, then Destinations.",
                    "Select Create in the Webhooks card.",
                    "Enter a name, and this URL: {events_url}",
                    "Enter a secret (Cloudflare recommends always using one for generic webhooks), and enter the same text in the box below.",
                    "Select Save and Test.",
                    "Attach the destination to a notification policy so that it is used."
                ],
                "by_hand": true,
                "verify": {
                    "type": "token",
                    "header": "cf-webhook-auth"
                },
                "event_type": "{body.alert_type}",
                "occurred_at": {
                    "value": "{body.ts}",
                    "unit": "s"
                }
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Cloudflare",
                "permissions": "Cloudflare says connecting to its API MCP server redirects you to Cloudflare, where you choose the permissions granted to your agent. The agent can then act on your Cloudflare account within those permissions. This sign-in works on the MCP server only.",
                "discover": "https://mcp.cloudflare.com"
            },
            "api_token": {
                "type": "secret",
                "label": "API token",
                "permissions": "Set by the permissions chosen when the token is created. Cloudflare supports both user tokens and account tokens on its API MCP server. The token acts only within those permissions.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true,
                        "placeholder": "cfut_...",
                        "help": "Create a Cloudflare API token with the permissions you need (Cloudflare dashboard, API tokens). It is sent as a bearer token. The connection check calls the user token verification request, so use a user token."
                    }
                ]
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Webhook secret",
                "permissions": "Proves a notification came from Cloudflare. Grants no access to Cloudflare.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook secret",
                        "secret": true,
                        "help": "The secret you typed in the optional secret box when you created the webhook destination. Cloudflare sends it back in the cf-webhook-auth header of every request."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.cloudflare.com/index.md",
                    "https://www.cloudflare.com/press/press-kit/",
                    "https://www.cloudflare.com/trademark/",
                    "https://www.cloudflare.com/plans.md",
                    "https://www.cloudflarestatus.com/index.md"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.cloudflare.com/fundamentals/api/get-started/create-token/",
                    "https://developers.cloudflare.com/notifications/get-started/configure-webhooks/"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.cloudflare.com/fundamentals/api/get-started/create-token/"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.cloudflare.com/notifications/get-started/configure-webhooks/",
                    "https://developers.cloudflare.com/notifications/reference/webhook-payload-schema/"
                ]
            }
        }
    }
};
