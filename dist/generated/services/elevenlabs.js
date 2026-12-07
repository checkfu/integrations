export default {
    "format": 1,
    "id": "elevenlabs",
    "name": "ElevenLabs",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "elevenlabs.io",
        "categories": [
            "communications"
        ],
        "settings": [
            {
                "id": "voice_id",
                "label": "Existing ElevenLabs voice ID",
                "pattern": "^[A-Za-z0-9_-]{1,128}$",
                "help": "In My Voices, open the menu for the voice whose settings you want to read and select Copy voice ID."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "ElevenLabs API key with Voices read access",
                "permissions": "Limit the key to Voices read (voices_read). The check reads a page of personal voice metadata and the action fetches one voice's settings. Neither requests audio or starts a generation.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "A Full Seat can open Developers > API Keys and create a restricted key. Workspace admins on multi-seat plans can create a service-account key. Use the intended workspace and grant Voices read access only."
                    }
                ]
            },
            "signing_secret": {
                "type": "secret",
                "label": "ElevenLabs webhook signing secret",
                "permissions": "Used only to verify raw post-call deliveries.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook signing secret",
                        "secret": true,
                        "help": "Copy the shared secret that ElevenLabs generates when you create the HMAC workspace webhook."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.elevenlabs.io",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "xi-api-key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v2/voices?voice_type=personal&page_size=1&include_total_count=false",
                    "expect": {
                        "has_more": [
                            true,
                            false
                        ]
                    },
                    "response_fields": [
                        "voices"
                    ]
                },
                "actions": [
                    {
                        "name": "get_voice_settings",
                        "request": "GET /v1/voices/{voice_id}/settings",
                        "summary": "Read one existing voice's stability, similarity boost, speaker boost, style, speed and clone-strength settings when present. Returns settings metadata only."
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "by_hand": true,
                "requires": "An ElevenAgents HTTPS workspace webhook using HMAC authentication and permission to configure post-call transcript delivery.",
                "setup": [
                    "Create a workspace webhook that uses HMAC authentication and point it at {events_url}.",
                    "Copy the generated signing secret. Use per-agent post-call transcription overrides when delivery should cover only selected agents. The workspace default applies to all agents.",
                    "Return HTTP 200 for a successful delivery. The payload can contain conversation transcripts, analysis, and personal data."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "ElevenLabs-Signature",
                    "header_format": "t={timestamp},v0={signature}",
                    "signed_content": "{timestamp}.{body}",
                    "timestamp": {
                        "unit": "s",
                        "tolerance_seconds": 1800
                    }
                },
                "deliveries_repeat": true,
                "event_type": "{body.type}",
                "event_account": "{body.data.agent_id}",
                "types": [
                    {
                        "type": "post_call_transcription",
                        "summary": "A completed call transcript and its analysis are ready."
                    }
                ],
                "examples": [
                    {
                        "name": "Official ElevenLabs SDK post-call golden vector",
                        "source": "https://raw.githubusercontent.com/elevenlabs/elevenlabs-dotnet/8922db32d2a0f8192dcb80d87be0132f49012e25/src/ElevenLabs.Test/Unit/WebhookVerifierTest.cs",
                        "at": "2100-01-01T00:00:00Z",
                        "secret": "wsec_0123456789abcdef0123456789abcdef",
                        "headers": {
                            "ElevenLabs-Signature": "t=4102444800,v0=01fc9faf23a5c155fbab279c4e0acb2ae059a567b14c10a19bd9f99c88315e99"
                        },
                        "body": "{\"type\":\"post_call_transcription\",\"event_timestamp\":1234567890,\"data\":{\"agent_id\":\"abc123\"}}",
                        "expected": {
                            "proof": "signature",
                            "event": "post_call_transcription",
                            "id": null,
                            "account": "abc123"
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://elevenlabs.io/docs/api-reference/authentication.md",
                    "https://elevenlabs.io/docs/overview/administration/workspaces/api-keys.md",
                    "https://elevenlabs.io/docs/api-reference/service-accounts/api-keys/create.md",
                    "https://elevenlabs.io/docs/help-center/technical/how-do-i-authorize-myself-using-an-api-key"
                ],
                "quote": "xi-api-key: ELEVENLABS_API_KEY"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://elevenlabs.io/docs/api-reference/voices/search.md",
                    "https://elevenlabs.io/docs/api-reference/voices/settings/get.md",
                    "https://elevenlabs.io/docs/help-center/technical/how-do-i-find-the-voice-id-of-my-voices-via-the-website-and-api",
                    "https://api.elevenlabs.io/openapi.json"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://elevenlabs.io/docs/eleven-api/resources/mcp-server.md",
                    "https://elevenlabs.io/docs/eleven-agents/operate/hosted-mcp.md",
                    "https://api.elevenlabs.io/.well-known/oauth-protected-resource",
                    "https://api.us.elevenlabs.io/.well-known/oauth-authorization-server"
                ],
                "quote": "https://api.us.elevenlabs.io/v1/oauth/token"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://elevenlabs.io/docs/eleven-agents/workflows/post-call-webhooks.md",
                    "https://elevenlabs.io/docs/eleven-agents/customization/opentelemetry-traces.md",
                    "https://raw.githubusercontent.com/elevenlabs/elevenlabs-dotnet/8922db32d2a0f8192dcb80d87be0132f49012e25/src/ElevenLabs.Test/Unit/WebhookVerifierTest.cs"
                ],
                "quote": "ElevenLabs-Signature: t={unix},v0={hmac}"
            },
            "webhook_registration": {
                "read": "2026-12-07",
                "from": [
                    "https://elevenlabs.io/docs/api-reference/webhooks/create.md",
                    "https://elevenlabs.io/docs/api-reference/webhooks/delete.md",
                    "https://elevenlabs.io/docs/eleven-agents/customization/opentelemetry-traces.md"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.elevenlabs_voice_grant_and_region",
                "detail": "Anonymous requests to the personal voice list and one voice's settings returned HTTP 401. Default voice settings can be read anonymously and cannot validate a key. The bounded reads use the standard production API. Isolated residency deployments and owner-key qualification remain unverified."
            },
            {
                "surface": "api",
                "needs": "api.elevenlabs_bounded_openapi_projection",
                "detail": "The full vendor OpenAPI includes generation and data-changing operations. The named action returns only configuration for the selected voice."
            },
            {
                "surface": "mcp",
                "needs": "mcp.elevenlabs_workspace_consent",
                "detail": "The general hosted endpoint is https://api.elevenlabs.io/v1/mcp. Its 401 challenge names matching protected-resource metadata and the US issuer, which advertises S256 and client ID metadata documents. OAuth requires choosing a workspace and approving requested permissions. Full-server tools can modify agents and spend workspace credits on generations. Isolated residency endpoints, client consent and authenticated tools remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.elevenlabs_post_call_registration_and_delivery",
                "detail": "The vendor SDK golden vector qualifies the transcription signature offline. The catalog bounds past and future timestamp skew to 30 minutes. The vendor SDK sample checks old timestamps. Audio, failure and OpenTelemetry payloads remain unqualified. Attaching post-call delivery requires separate configuration after webhook creation. Authenticated attachment, owner-delivered callbacks and vendor retry behavior remain untested."
            }
        ]
    }
};
