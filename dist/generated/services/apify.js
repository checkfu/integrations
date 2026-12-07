export default {
    "format": 1,
    "id": "apify",
    "name": "Apify",
    "reference": {
        "domain": "apify.com",
        "categories": [
            "infrastructure"
        ],
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Apify personal API token",
                "permissions": "Use a scoped token for the account and Actors you need. The API check and action read the token's account and owned Actor metadata without starting a run.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true,
                        "help": "In Apify Console, open Settings > API & Integrations. Under Personal API tokens, create a token with the permissions you intend to grant and copy its value."
                    }
                ]
            },
            "mcp_login": {
                "type": "oauth_discovered",
                "label": "Sign in to Apify MCP",
                "discover": "https://mcp.apify.com",
                "registration": "client_id_document",
                "permissions": "Sign in with an Apify account and approve access in the browser. The advertised OAuth scopes include full_api_access. Hosted tools can run Actors, and runs can incur platform usage or Actor charges depending on the Actor's pricing. Each Actor declares its own required permissions."
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.apify.com/v2",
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
                    "request": "GET /users/me",
                    "account": "{data.id}",
                    "response_fields": [
                        "data.username"
                    ]
                },
                "actions": [
                    {
                        "name": "list_one_owned_actor",
                        "request": "GET /actors?my=1&limit=1",
                        "summary": "Read metadata for at most one Actor owned by the token's account."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.apify.com",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "mcp_login"
                    },
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.apify.com/api/v2",
                    "https://docs.apify.com/integrations/api"
                ],
                "quote": "Authorization: Bearer your_token"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.apify.com/api/v2/users-me-get",
                    "https://docs.apify.com/api/v2/actors-get",
                    "https://docs.apify.com/api/openapi.json"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.apify.com/mcp",
                    "https://docs.apify.com/agents/resources",
                    "https://mcp.apify.com/.well-known/oauth-protected-resource",
                    "https://console-backend.apify.com/.well-known/oauth-authorization-server"
                ],
                "quote": "This flow authorizes the server without putting your API token in the client configuration."
            },
            "actor_costs": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.apify.com/actors/store",
                    "https://docs.apify.com/actors/running/permissions"
                ],
                "quote": "Always check the pricing before you run the Actor."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.apify.com/integrations/webhooks/actions",
                    "https://docs.apify.com/api/v2/webhooks-post",
                    "https://docs.apify.com/api/v2/webhook-put",
                    "https://docs.apify.com/api/v2/webhook-delete"
                ],
                "quote": "For security reasons, include a secret token in the webhook URL"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.apify_bounded_spec_projection",
                "detail": "The full vendor OpenAPI includes writes and exceeds the host compiled tool limit. The selected list operation leaves ownership and pagination as user inputs. The named read fixes both filters."
            },
            {
                "surface": "mcp",
                "needs": "mcp.apify_authentication_and_actor_grants",
                "detail": "The root challenge does not name the resource metadata URL. The standard well-known path returns metadata for this resource, and the authorization server supports client ID metadata documents. The issuer also advertises dynamic registration. Browser consent, API token use, and an authenticated tool call are pending account verification."
            },
            {
                "surface": "events",
                "needs": "events.apify_callback_proof",
                "detail": "The Developer API documents POST /webhooks and PUT or DELETE /webhooks/{webhookId}. Apify recommends a secret token in the callback URL and permits a custom Authorization header template. The documentation supplies no authenticated delivery fixture or body signature. X-Apify-Webhook-Dispatch-Id identifies a dispatch but carries no delivery proof."
            }
        ]
    }
};
