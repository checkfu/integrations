export default {
    "format": 1,
    "id": "fathom",
    "name": "Fathom",
    "surfaces": {
        "webhook": {
            "setup": "import",
            "secretPrefixes": [
                "whsec_"
            ]
        }
    },
    "reference": {
        "domain": "fathom.video",
        "categories": [
            "productivity",
            "video-conferencing"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Fathom API key",
                "permissions": "The key acts as its creator. It can access their recordings and meetings shared with them or their team, subject to Fathom's viewing permissions. The named action reads one recording summary.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Generate an API key in the API Access section of Fathom User Settings."
                    }
                ]
            },
            "mcp_login": {
                "type": "oauth_discovered",
                "label": "Sign in to Fathom MCP",
                "discover": "https://api.fathom.ai/mcp",
                "registration": "dynamic",
                "permissions": "OAuth uses the signed-in user's viewing permissions. Available tools can read meeting summaries, full transcripts, and action items. The hosted server is available on all Fathom plans for work-email accounts. The semantic meeting search tools require Teams in Fathom."
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Fathom webhook signing secret",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "help": "Copy the webhook signing secret including its whsec_ prefix from Fathom."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.fathom.ai/api-reference/recordings/get-summary.md",
                "base_url": "https://api.fathom.ai/external/v1",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-Api-Key",
                            "value": "{key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /meeting_types",
                    "response_fields": [
                        "items",
                        "limit"
                    ]
                },
                "actions": [
                    {
                        "name": "get_recording_summary",
                        "request": "GET /recordings/{recording_id}/summary",
                        "summary": "Read the summary for one recording by numeric ID in the response.",
                        "response_media_type": "application/json",
                        "input": {
                            "recording_id": {
                                "type": "integer",
                                "required": true,
                                "description": "Numeric ID of a recording the Fathom user can view."
                            }
                        }
                    }
                ]
            },
            "mcp": {
                "url": "https://api.fathom.ai/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_login"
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
                "setup": [
                    "Set the webhook URL in Fathom User Settings to {events_url}.",
                    "Choose which recordings trigger deliveries and which meeting data they include. Include only the fields needed by this workflow.",
                    "Copy the signing secret including its whsec_ prefix."
                ],
                "verify": {
                    "type": "standard_webhooks",
                    "tolerance_seconds": 300
                },
                "event_id": "{header.webhook-id}",
                "field_formats": {
                    "id": "opaque_id"
                },
                "deliveries_repeat": true,
                "examples": [
                    {
                        "name": "Meeting-content shape signed with the documented Svix transport",
                        "source": "https://developers.fathom.ai/api-reference/webhook-payloads/new-meeting-content-ready",
                        "at": "2026-01-27T15:30:00.000Z",
                        "secret": "whsec_BwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwc=",
                        "headers": {
                            "webhook-id": "msg_fathom_fixture",
                            "webhook-timestamp": "1769527800",
                            "webhook-signature": "v1,AFMabgAkMYO7jMjKvYau3LyDxCa01jmT9XT2B1nVPl4="
                        },
                        "body": "{\"title\":\"Fixture review\",\"meeting_title\":null,\"meeting_type\":null,\"recording_id\":123456789,\"url\":\"https://fathom.video/fixture\",\"share_url\":\"https://fathom.video/share/fixture\",\"created_at\":\"2026-01-27T14:31:00Z\",\"scheduled_start_time\":\"2026-01-27T14:00:00Z\",\"scheduled_end_time\":\"2026-01-27T14:30:00Z\",\"recording_start_time\":\"2026-01-27T14:00:12Z\",\"recording_end_time\":\"2026-01-27T14:30:00Z\",\"calendar_invitees_domains_type\":\"only_internal\",\"shared_with\":\"no_teams\",\"transcript_language\":\"en\",\"calendar_invitees\":[],\"recorded_by\":{\"name\":\"Fixture User\",\"email\":\"author@example.test\",\"email_domain\":\"example.test\",\"team\":null},\"default_summary\":{\"template_name\":\"general\",\"markdown_formatted\":\"Fixture summary\"}}",
                        "expected": {
                            "proof": "signature",
                            "event": null,
                            "id": "msg_fathom_fixture",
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
                    "https://developers.fathom.ai/quickstart.md",
                    "https://www.fathom.ai/features/api"
                ],
                "quote": "API keys are scoped to the user who creates them."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.fathom.ai/api-reference/meetings/list-meeting-types.md",
                    "https://developers.fathom.ai/api-reference/recordings/get-summary.md",
                    "https://developers.fathom.ai/api-reference/openapi.yaml"
                ],
                "quote": "Include your API key in the `X-Api-Key` header of every request."
            },
            "rest_oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.fathom.ai/oauth.md",
                    "https://developers.fathom.ai/sdks/oauth.md"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://www.fathom.ai/features/mcp-server",
                    "https://www.fathom.ai/ai-meeting-assistant",
                    "https://developers.fathom.ai/mcp-docs/index.md",
                    "https://developers.fathom.ai/mcp-docs/claude.md",
                    "https://developers.fathom.ai/mcp-docs/tools.md",
                    "https://api.fathom.ai/.well-known/oauth-protected-resource/mcp",
                    "https://api.fathom.ai/.well-known/oauth-authorization-server"
                ],
                "quote": "https://api.fathom.ai/mcp/oauth/token"
            },
            "webhook_signature": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.fathom.ai/webhooks.md",
                    "https://developers.fathom.ai/sdks/typescript-installation.md",
                    "https://registry.npmjs.org/fathom-typescript/0.0.43"
                ],
                "quote": "`${id}.${timestamp}.${body}`"
            },
            "webhook_algorithm": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.fathom.ai/webhooks.md"
                ],
                "quote": "Use the decoded secret to HMAC the signed content with SHA-256, then Base64-encode the result"
            },
            "webhook_registration": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.fathom.ai/webhooks.md",
                    "https://developers.fathom.ai/api-reference/webhook-payloads/new-meeting-content-ready",
                    "https://developers.fathom.ai/api-reference/webhooks/create-a-webhook.md",
                    "https://developers.fathom.ai/api-reference/webhooks/delete-a-webhook.md",
                    "https://help.fathom.video/en/articles/10625473"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.fathom_owner_credential_check",
                "detail": "The authenticated meeting-types collection returns no user or organization identity. An anonymous request returned 401. A live key check and the separately registered public REST OAuth app flow remain unverified."
            },
            {
                "surface": "api",
                "needs": "api.fathom_scoped_openapi",
                "detail": "The vendor OpenAPI document includes writes. It also exposes destination_url on the summary GET, which requests asynchronous delivery. The catalog projects only the direct summary read and offers no destination input."
            },
            {
                "surface": "mcp",
                "needs": "mcp.fathom_owner_consent",
                "detail": "Anonymous initialization returned a bearer challenge. Resource and issuer metadata matched the hosted endpoint and advertised scope mcp, dynamic client registration, and S256. On Claude team or organization plans, the owner enables the connector. Client registration, consent, and an authenticated tool call remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.fathom_live_registration_and_delivery",
                "detail": "The official TypeScript SDK verifies deliveries through Svix. The documented payload shape is verified offline using the shared Svix-compatible transport. The meeting payload has no signed event type. POST /webhooks requires a recording scope and at least one selected meeting data field. DELETE /webhooks/{id} removes a webhook. Automated registration and real delivery remain unverified."
            }
        ]
    }
};
