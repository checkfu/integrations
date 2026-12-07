export default {
    "format": 1,
    "id": "bubble",
    "name": "Bubble",
    "reference": {
        "domain": "bubble.io",
        "categories": [
            "website-builder",
            "databases"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Live Bubble app hostname",
                "placeholder": "myapp.bubbleapps.io",
                "help": "Enter the hostname of your deployed Bubble app or its registered custom domain. Enable the Data API in Settings and deploy the configuration to Live.",
                "host": {
                    "owner_named": true
                }
            },
            {
                "id": "typename",
                "label": "Private Data API type",
                "placeholder": "rentalunit",
                "help": "Enter the enabled type as it appears in the API URL, in lowercase with spaces removed. The check needs a non-sensitive record readable with this token and hidden from unauthenticated clients."
            }
        ],
        "credentials": {
            "user_token": {
                "type": "secret",
                "label": "Bubble app user token",
                "permissions": "Uses the app user's permissions under its privacy rules. Give a dedicated user search and read access for the selected type.",
                "fields": [
                    {
                        "id": "token",
                        "label": "User bearer token",
                        "secret": true,
                        "help": "In the Bubble app, use an API workflow with Log the User in and copy the token returned for the dedicated user."
                    }
                ]
            },
            "api_token": {
                "type": "secret",
                "label": "Bubble administrator API token",
                "permissions": "Grants administrator access to API-enabled data types, bypasses privacy rules, and can trigger exposed API workflows.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Administrator API token",
                        "secret": true,
                        "help": "Generate a new API token from Settings, API in the intended Bubble app."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{host}/api/1.1/obj",
                "accepts": [
                    {
                        "credential": "user_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    },
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /{typename}?limit=1",
                    "expect": {
                        "response.count": 1
                    },
                    "response_fields": [
                        "response.results.0._id"
                    ]
                },
                "actions": [
                    {
                        "name": "list_things",
                        "request": "GET /{typename}?limit=5",
                        "summary": "List up to five records of the configured Bubble data type."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://manual.bubble.io/core-resources/api/the-bubble-api/the-data-api/authentication",
                    "https://manual.bubble.io/help-guides/integrations/api/the-bubble-api/authentication/as-a-user",
                    "https://manual.bubble.io/help-guides/integrations/api/the-bubble-api/authentication/how-to-authenticate"
                ],
                "quote": "Authorization: Bearer <token>"
            },
            "api_token_permissions": {
                "read": "2026-12-07",
                "from": [
                    "https://manual.bubble.io/core-resources/api/the-bubble-api/the-data-api/authentication"
                ],
                "quote": "Using an API Token gives a client full administrator access to your database."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://manual.bubble.io/core-resources/api/the-bubble-api/the-data-api/data-api-endpoints",
                    "https://manual.bubble.io/help-guides/integrations/api/the-bubble-api/the-data-api/data-api-requests",
                    "https://manual.bubble.io/help-guides/integrations/api/the-bubble-api/the-data-api/data-api-privacy-rules"
                ]
            },
            "openapi": {
                "read": "2026-12-07",
                "from": [
                    "https://manual.bubble.io/help-guides/integrations/api/the-bubble-api#swagger-specification",
                    "https://securitybook.bubbleapps.io/api/1.1/meta/swagger.json"
                ],
                "quote": "\"in\": \"query\""
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://manual.bubble.io/help-guides/integrations/api/the-bubble-api/the-workflow-api/api-workflows",
                    "https://manual.bubble.io/core-resources/api/the-bubble-api/the-workflow-api"
                ],
                "quote": "Admin only allows any user authenticating with an Admin level API key to run the workflow."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://manual.bubble.io/help-guides/ai/bubble-mcp",
                    "https://mcp.bubble.io/.well-known/oauth-protected-resource",
                    "https://bubble.io/.well-known/oauth-authorization-server"
                ],
                "quote": "Bubble's MCP server uses CIMD (Client ID Metadata Documents)"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.development_branch_path",
                "detail": "Development adds /version-test or a custom branch identifier to the app URL. The credential check and action target Live."
            },
            {
                "surface": "api",
                "needs": "api.deployment_swagger_import",
                "detail": "Bubble can expose per-deployment Swagger 2.0 at /api/1.1/meta/swagger.json. Import needs the tenant and deployment, review of app-defined workflows that can mutate on GET, and bearer authentication in place of the sample query-string API token."
            },
            {
                "surface": "api",
                "needs": "api.app_defined_workflows",
                "detail": "The Workflow API runs app-defined GET or POST workflows under /api/1.1/wf. Input, authorization and effects depend on the selected workflow."
            },
            {
                "surface": "events",
                "needs": "events.vendor_delivery_proof",
                "detail": "Bubble API workflows receive webhooks from external systems. An official Bubble-emitted delivery format with authentication evidence remains unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.resource_metadata_scope",
                "detail": "The official beta server at https://mcp.bubble.io/mcp uses browser OAuth with Client ID Metadata Documents. Its anonymous challenge advertises protected-resource metadata for the bare origin, while the catalog probe requires an exact resource URL match."
            }
        ]
    }
};
