export default {
    "format": 1,
    "id": "cursor",
    "name": "Cursor",
    "reference": {
        "domain": "cursor.com",
        "categories": [
            "productivity"
        ],
        "credentials": {
            "cloud_agents_api_key": {
                "type": "secret",
                "label": "Cursor Cloud Agents API key",
                "permissions": "Use a personal or Enterprise service-account key that can access the Cloud Agents API. Authority follows the key's owner and granted permissions and can include metered Cloud Agent runs. The catalog reads metadata about the presented key.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Create a user key in Grok Build's API Keys dashboard or use a Cloud Agents key from an Enterprise service account."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.cursor.com/v1",
                "url": "https://docs.grok.com/build/agents-window/cloud-agent/api/endpoints#api-key-info",
                "accepts": [
                    {
                        "credential": "cloud_agents_api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /me",
                    "response_fields": [
                        "apiKeyName",
                        "createdAt"
                    ]
                },
                "actions": [
                    {
                        "name": "get_api_key_info",
                        "request": "GET /me",
                        "summary": "Read the current Cloud Agents key's display name and creation time, with user ID, email, and names when returned for a user-scoped key."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.grok.com/build/agents-window/security/api-keys",
                    "https://docs.grok.com/build/agents-window/api",
                    "https://docs.grok.com/build/agents-window/account/enterprise/service-accounts"
                ],
                "quote": "Authorization: Bearer YOUR_API_KEY"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.grok.com/build/agents-window/cloud-agent/api/endpoints#api-key-info",
                    "https://cursor.com/docs-static/cloud-agents-openapi.yaml",
                    "https://docs.grok.com/build/agents-window/cloud-agent"
                ],
                "quote": "Retrieve information about the API key being used for authentication."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.grok.com/build/agents-window/mcp",
                    "https://docs.grok.com/developers/docs-mcp"
                ]
            },
            "oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.grok.com/build/agents-window/security/oauth-applications"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.grok.com/build/agents-window/cloud-agent/api/webhooks",
                    "https://docs.grok.com/build/agents-window/cloud-agent/api/endpoints"
                ],
                "quote": "Always use the raw request body (before any parsing) when computing the signature."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.cursor_owner_key_and_openapi_projection",
                "detail": "Cursor's documentation now uses the Grok Build name and publishes the Cloud Agents v1 beta API at api.cursor.com. The key metadata request returned 401 anonymously. A successful owner-key check remains unverified. The upstream OpenAPI includes workload creation and changes. Cloud Agent execution requires an eligible plan and uses plan usage. Partner OAuth apps require team-admin registration and S256 PKCE. The published OAuth scopes omit Run Cloud Agents."
            },
            {
                "surface": "mcp",
                "needs": "mcp.cursor_cloud_agents_endpoint",
                "detail": "Grok Build connects to external MCP servers and publishes a separate documentation server. A hosted Cursor Cloud Agents management MCP endpoint remains unverified."
            },
            {
                "surface": "events",
                "needs": "events.cursor_legacy_agent_delivery",
                "detail": "The v1 Cloud Agents reference lists callbacks as upcoming. The legacy v0 API accepts a webhook when creating an agent and delivers ERROR or FINISHED status changes. X-Webhook-Signature carries a sha256= prefixed hex HMAC-SHA256 of the raw body. The delivery ID header is outside that signed body. Owner-authorized webhook setup and delivery remain unverified."
            }
        ]
    }
};
