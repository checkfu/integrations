export default {
    "format": 1,
    "id": "discourse",
    "name": "Discourse",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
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
            "webhook_secret": {
                "type": "secret",
                "label": "Discourse webhook secret",
                "permissions": "Proves the bytes came from a sender that knows the shared webhook secret.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "help": "Set a shared secret on the webhook in the forum administration panel and copy it to the receiver."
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
            },
            "events": {
                "by_hand": true,
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "requires": "Forum administrator access to webhook settings and an endpoint that can receive HTTPS deliveries.",
                "setup": [
                    "Open the forum administration webhooks page and add this receiver URL: {events_url}",
                    "Choose JSON and the specific events and categories you need. The system user may expose staff-only content in a payload.",
                    "Configure a signing secret and send a test to confirm delivery."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-Discourse-Event-Signature",
                    "header_format": "sha256={signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{header.X-Discourse-Event}",
                "event_id": "{header.X-Discourse-Event-Id}",
                "deliveries_repeat": true,
                "examples": [
                    {
                        "name": "Discourse Ruby sender with a synthetic post",
                        "source": "https://raw.githubusercontent.com/discourse/discourse/32ca07f25ff7f6453f3e9153ecb0810fc5b31fee/app/jobs/regular/emit_web_hook_event.rb",
                        "at": "2026-12-07T00:00:00Z",
                        "secret": "fixture-discourse-signing-secret",
                        "headers": {
                            "Content-Type": "application/json",
                            "X-Discourse-Event": "post_created",
                            "X-Discourse-Event-Id": "42",
                            "X-Discourse-Event-Signature": "sha256=3ded97c2906d1d518e6772ef82b386ff6533afc92c2704feea0302c519e69cbc"
                        },
                        "body": "{\"post\":{\"id\":17,\"topic_id\":4,\"cooked\":\"<p>Café from a fixture</p>\"}}",
                        "expected": {
                            "proof": "signature",
                            "event": null,
                            "id": null,
                            "account": null
                        }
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
                    "https://meta.discourse.org/t/configure-webhooks-that-trigger-on-discourse-events-to-integrate-with-external-services/49045",
                    "https://raw.githubusercontent.com/discourse/discourse/32ca07f25ff7f6453f3e9153ecb0810fc5b31fee/app/jobs/regular/emit_web_hook_event.rb"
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
                "needs": "events.discourse_live_delivery_routing",
                "detail": "The pinned first-party Ruby sender signs the raw body only. The event name and delivery ID are unsigned claims. No signed delivery time or unique replay identifier is available, so guided event routing and managed deduplication remain unavailable. Owner forum delivery and automated registration remain unverified."
            }
        ]
    }
};
