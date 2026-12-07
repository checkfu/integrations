export default {
    "format": 1,
    "id": "discourse",
    "name": "Discourse",
    "reference": {
        "domain": "discourse.org",
        "categories": [
            "social",
            "customer-support"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Discourse forum hostname",
                "placeholder": "forum.example.com",
                "help": "Enter the hostname of your forum. Your administrator can enable MCP and control which OAuth clients may connect to that forum.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Discourse API key and username",
                "permissions": "Use a Single User key with Read-only scope. It can send GET requests that the selected user can access, including reads of posts visible to that user.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Ask a forum administrator to create a Single User API key with Read-only scope in the forum administration panel."
                    },
                    {
                        "id": "username",
                        "label": "API username",
                        "help": "Enter the Discourse user authorized for this key."
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Discourse MCP",
                "permissions": "MCP tools operate with the signed-in Discourse user's forum permissions and the forum's enabled MCP policies.",
                "discover": "https://{host}/mcp",
                "registration": "client_id_document",
                "client": {
                    "setup": [
                        "Ask your forum administrator to enable MCP and allow your OAuth client before signing in."
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.discourse.org/",
                "base_url": "https://{host}",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Api-Key",
                            "value": "{token}",
                            "headers": {
                                "Api-Username": "{username}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /session/current.json",
                    "account": "{current_user.id}"
                },
                "actions": [
                    {
                        "name": "get_post",
                        "request": "GET /posts/{id}.json",
                        "summary": "Read one post visible to the configured API user.",
                        "input": {
                            "id": {
                                "type": "integer",
                                "in": "path",
                                "required": true,
                                "description": "The numeric post ID."
                            }
                        }
                    }
                ]
            },
            "mcp": {
                "url": "https://{host}/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://meta.discourse.org/t/create-and-configure-an-api-key/230124",
                    "https://raw.githubusercontent.com/discourse/discourse/main/app/models/api_key_scope.rb",
                    "https://docs.discourse.org/",
                    "https://raw.githubusercontent.com/discourse/discourse_api_docs/main/openapi.yml"
                ]
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.discourse.org/",
                    "https://raw.githubusercontent.com/discourse/discourse_api_docs/main/openapi.yml",
                    "https://raw.githubusercontent.com/discourse/discourse/main/config/routes.rb",
                    "https://raw.githubusercontent.com/discourse/discourse/main/app/controllers/session_controller.rb",
                    "https://raw.githubusercontent.com/discourse/discourse/main/spec/requests/session_controller_spec.rb"
                ],
                "quote": "expect(response.parsed_body.dig(\"current_user\", \"id\")).to eq(user.id)"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://meta.discourse.org/t/connect-your-ai-apps-to-your-community-with-discourse-s-built-in-mcp-server/412755",
                    "https://meta.discourse.org/.well-known/oauth-protected-resource/mcp",
                    "https://meta.discourse.org/.well-known/oauth-authorization-server"
                ],
                "quote": "mcp_oauth_client_id_metadata_policy"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://meta.discourse.org/t/configure-webhooks-that-trigger-on-discourse-events-to-integrate-with-external-services/49045"
                ],
                "quote": "X-Discourse-Event-Signature consists of sha256= and hmac of raw payload"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.discourse_live_read_only_key_and_full_import",
                "detail": "The published OpenAPI YAML and vendor application tests are linked above. Acceptance of the dual-header Single User Read-only key and a complete OpenAPI import remain unqualified in an owner forum."
            },
            {
                "surface": "mcp",
                "needs": "mcp.discourse_owner_forum_consent",
                "detail": "The vendor-operated Meta forum requires OAuth and publishes resource-bound client ID metadata and S256 support. Each forum can restrict clients or disable MCP. Owner forum sign-in and tool access remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.discourse_signed_fixture",
                "detail": "The signature covers the raw payload. Discourse sends an event name and delivery ID in separate headers. A complete vendor-signed specimen to qualify verification remains unverified."
            }
        ]
    }
};
