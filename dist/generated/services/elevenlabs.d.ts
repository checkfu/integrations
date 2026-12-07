declare const _default: {
    readonly format: 1;
    readonly id: "elevenlabs";
    readonly name: "ElevenLabs";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "elevenlabs.io";
        readonly categories: readonly ["communications"];
        readonly settings: readonly [{
            readonly id: "voice_id";
            readonly label: "Existing ElevenLabs voice ID";
            readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
            readonly help: "In My Voices, open the menu for the voice whose settings you want to read and select Copy voice ID.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "ElevenLabs API key with Voices read access";
                readonly permissions: "Limit the key to Voices read (voices_read). The check reads a page of personal voice metadata and the action fetches one voice's settings. Neither requests audio or starts a generation.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "A Full Seat can open Developers > API Keys and create a restricted key. Workspace admins on multi-seat plans can create a service-account key. Use the intended workspace and grant Voices read access only.";
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "ElevenLabs webhook signing secret";
                readonly permissions: "Used only to verify raw post-call deliveries.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook signing secret";
                    readonly secret: true;
                    readonly help: "Copy the shared secret that ElevenLabs generates when you create the HMAC workspace webhook.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.elevenlabs.io";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "xi-api-key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v2/voices?voice_type=personal&page_size=1&include_total_count=false";
                    readonly expect: {
                        readonly has_more: readonly [true, false];
                    };
                    readonly response_fields: readonly ["voices"];
                };
                readonly actions: readonly [{
                    readonly name: "get_voice_settings";
                    readonly request: "GET /v1/voices/{voice_id}/settings";
                    readonly summary: "Read one existing voice's stability, similarity boost, speaker boost, style, speed and clone-strength settings when present. Returns settings metadata only.";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly by_hand: true;
                readonly requires: "An ElevenAgents HTTPS workspace webhook using HMAC authentication and permission to configure post-call transcript delivery.";
                readonly setup: readonly ["Create a workspace webhook that uses HMAC authentication and point it at {events_url}.", "Copy the generated signing secret. Use per-agent post-call transcription overrides when delivery should cover only selected agents. The workspace default applies to all agents.", "Return HTTP 200 for a successful delivery. The payload can contain conversation transcripts, analysis, and personal data."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "ElevenLabs-Signature";
                    readonly header_format: "t={timestamp},v0={signature}";
                    readonly signed_content: "{timestamp}.{body}";
                    readonly timestamp: {
                        readonly unit: "s";
                        readonly tolerance_seconds: 1800;
                    };
                };
                readonly deliveries_repeat: true;
                readonly event_type: "{body.type}";
                readonly event_account: "{body.data.agent_id}";
                readonly types: readonly [{
                    readonly type: "post_call_transcription";
                    readonly summary: "A completed call transcript and its analysis are ready.";
                }];
                readonly examples: readonly [{
                    readonly name: "Official ElevenLabs SDK post-call golden vector";
                    readonly source: "https://raw.githubusercontent.com/elevenlabs/elevenlabs-dotnet/8922db32d2a0f8192dcb80d87be0132f49012e25/src/ElevenLabs.Test/Unit/WebhookVerifierTest.cs";
                    readonly at: "2100-01-01T00:00:00Z";
                    readonly secret: "wsec_0123456789abcdef0123456789abcdef";
                    readonly headers: {
                        readonly "ElevenLabs-Signature": "t=4102444800,v0=01fc9faf23a5c155fbab279c4e0acb2ae059a567b14c10a19bd9f99c88315e99";
                    };
                    readonly body: "{\"type\":\"post_call_transcription\",\"event_timestamp\":1234567890,\"data\":{\"agent_id\":\"abc123\"}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "post_call_transcription";
                        readonly id: null;
                        readonly account: "abc123";
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://elevenlabs.io/docs/api-reference/authentication.md", "https://elevenlabs.io/docs/overview/administration/workspaces/api-keys.md", "https://elevenlabs.io/docs/api-reference/service-accounts/api-keys/create.md", "https://elevenlabs.io/docs/help-center/technical/how-do-i-authorize-myself-using-an-api-key"];
                readonly quote: "xi-api-key: ELEVENLABS_API_KEY";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://elevenlabs.io/docs/api-reference/voices/search.md", "https://elevenlabs.io/docs/api-reference/voices/settings/get.md", "https://elevenlabs.io/docs/help-center/technical/how-do-i-find-the-voice-id-of-my-voices-via-the-website-and-api", "https://api.elevenlabs.io/openapi.json"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://elevenlabs.io/docs/eleven-api/resources/mcp-server.md", "https://elevenlabs.io/docs/eleven-agents/operate/hosted-mcp.md", "https://api.elevenlabs.io/.well-known/oauth-protected-resource", "https://api.us.elevenlabs.io/.well-known/oauth-authorization-server"];
                readonly quote: "https://api.us.elevenlabs.io/v1/oauth/token";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://elevenlabs.io/docs/eleven-agents/workflows/post-call-webhooks.md", "https://elevenlabs.io/docs/eleven-agents/customization/opentelemetry-traces.md", "https://raw.githubusercontent.com/elevenlabs/elevenlabs-dotnet/8922db32d2a0f8192dcb80d87be0132f49012e25/src/ElevenLabs.Test/Unit/WebhookVerifierTest.cs"];
                readonly quote: "ElevenLabs-Signature: t={unix},v0={hmac}";
            };
            readonly webhook_registration: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://elevenlabs.io/docs/api-reference/webhooks/create.md", "https://elevenlabs.io/docs/api-reference/webhooks/delete.md", "https://elevenlabs.io/docs/eleven-agents/customization/opentelemetry-traces.md"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.elevenlabs_voice_grant_and_region";
            readonly detail: "Anonymous requests to the personal voice list and one voice's settings returned HTTP 401. Default voice settings can be read anonymously and cannot validate a key. The bounded reads use the standard production API. Isolated residency deployments and owner-key qualification remain unverified.";
        }, {
            readonly surface: "api";
            readonly needs: "api.elevenlabs_bounded_openapi_projection";
            readonly detail: "The full vendor OpenAPI includes generation and data-changing operations. The named action returns only configuration for the selected voice.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.elevenlabs_workspace_consent";
            readonly detail: "The general hosted endpoint is https://api.elevenlabs.io/v1/mcp. Its 401 challenge names matching protected-resource metadata and the US issuer, which advertises S256 and client ID metadata documents. OAuth requires choosing a workspace and approving requested permissions. Full-server tools can modify agents and spend workspace credits on generations. Isolated residency endpoints, client consent and authenticated tools remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.elevenlabs_post_call_registration_and_delivery";
            readonly detail: "The vendor SDK golden vector qualifies the transcription signature offline. The catalog bounds past and future timestamp skew to 30 minutes. The vendor SDK sample checks old timestamps. Audio, failure and OpenTelemetry payloads remain unqualified. Attaching post-call delivery requires separate configuration after webhook creation. Authenticated attachment, owner-delivered callbacks and vendor retry behavior remain untested.";
        }];
    };
};
export default _default;
