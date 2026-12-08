declare const _default: {
    readonly format: 1;
    readonly id: "fathom";
    readonly name: "Fathom";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
            readonly secretPrefixes: readonly ["whsec_"];
        };
    };
    readonly reference: {
        readonly domain: "fathom.video";
        readonly categories: readonly ["productivity", "video-conferencing"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Fathom API key";
                readonly permissions: "The key acts as its creator. It can access their recordings and meetings shared with them or their team, subject to Fathom's viewing permissions. The named action reads one recording summary.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Generate an API key in the API Access section of Fathom User Settings.";
                }];
            };
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Fathom MCP";
                readonly discover: "https://api.fathom.ai/mcp";
                readonly registration: "dynamic";
                readonly permissions: "OAuth uses the signed-in user's viewing permissions. Available tools can read meeting summaries, full transcripts, and action items. The hosted server is available on all Fathom plans for work-email accounts. The semantic meeting search tools require Teams in Fathom.";
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Fathom webhook signing secret";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly help: "Copy the webhook signing secret including its whsec_ prefix from Fathom.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.fathom.ai/api-reference/recordings/get-summary.md";
                readonly base_url: "https://api.fathom.ai/external/v1";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-Api-Key";
                        readonly value: "{key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /meeting_types";
                    readonly response_fields: readonly ["items", "limit"];
                };
                readonly actions: readonly [{
                    readonly name: "get_recording_summary";
                    readonly request: "GET /recordings/{recording_id}/summary";
                    readonly summary: "Read the summary for one recording by numeric ID in the response.";
                    readonly response_media_type: "application/json";
                    readonly input: {
                        readonly recording_id: {
                            readonly type: "integer";
                            readonly required: true;
                            readonly description: "Numeric ID of a recording the Fathom user can view.";
                        };
                    };
                }];
            };
            readonly mcp: {
                readonly url: "https://api.fathom.ai/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_login";
                }];
            };
            readonly events: {
                readonly by_hand: true;
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly setup: readonly ["Set the webhook URL in Fathom User Settings to {events_url}.", "Choose which recordings trigger deliveries and which meeting data they include. Include only the fields needed by this workflow.", "Copy the signing secret including its whsec_ prefix."];
                readonly verify: {
                    readonly type: "standard_webhooks";
                    readonly tolerance_seconds: 300;
                };
                readonly event_id: "{header.webhook-id}";
                readonly field_formats: {
                    readonly id: "opaque_id";
                };
                readonly deliveries_repeat: true;
                readonly examples: readonly [{
                    readonly name: "Meeting-content shape signed with the documented Svix transport";
                    readonly source: "https://developers.fathom.ai/api-reference/webhook-payloads/new-meeting-content-ready";
                    readonly at: "2026-01-27T15:30:00.000Z";
                    readonly secret: "whsec_BwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwc=";
                    readonly headers: {
                        readonly "webhook-id": "msg_fathom_fixture";
                        readonly "webhook-timestamp": "1769527800";
                        readonly "webhook-signature": "v1,AFMabgAkMYO7jMjKvYau3LyDxCa01jmT9XT2B1nVPl4=";
                    };
                    readonly body: "{\"title\":\"Fixture review\",\"meeting_title\":null,\"meeting_type\":null,\"recording_id\":123456789,\"url\":\"https://fathom.video/fixture\",\"share_url\":\"https://fathom.video/share/fixture\",\"created_at\":\"2026-01-27T14:31:00Z\",\"scheduled_start_time\":\"2026-01-27T14:00:00Z\",\"scheduled_end_time\":\"2026-01-27T14:30:00Z\",\"recording_start_time\":\"2026-01-27T14:00:12Z\",\"recording_end_time\":\"2026-01-27T14:30:00Z\",\"calendar_invitees_domains_type\":\"only_internal\",\"shared_with\":\"no_teams\",\"transcript_language\":\"en\",\"calendar_invitees\":[],\"recorded_by\":{\"name\":\"Fixture User\",\"email\":\"author@example.test\",\"email_domain\":\"example.test\",\"team\":null},\"default_summary\":{\"template_name\":\"general\",\"markdown_formatted\":\"Fixture summary\"}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: null;
                        readonly id: "msg_fathom_fixture";
                        readonly account: null;
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.fathom.ai/quickstart.md", "https://www.fathom.ai/features/api"];
                readonly quote: "API keys are scoped to the user who creates them.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.fathom.ai/api-reference/meetings/list-meeting-types.md", "https://developers.fathom.ai/api-reference/recordings/get-summary.md", "https://developers.fathom.ai/api-reference/openapi.yaml"];
                readonly quote: "Include your API key in the `X-Api-Key` header of every request.";
            };
            readonly rest_oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.fathom.ai/oauth.md", "https://developers.fathom.ai/sdks/oauth.md"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.fathom.ai/features/mcp-server", "https://www.fathom.ai/ai-meeting-assistant", "https://developers.fathom.ai/mcp-docs/index.md", "https://developers.fathom.ai/mcp-docs/claude.md", "https://developers.fathom.ai/mcp-docs/tools.md", "https://api.fathom.ai/.well-known/oauth-protected-resource/mcp", "https://api.fathom.ai/.well-known/oauth-authorization-server"];
                readonly quote: "https://api.fathom.ai/mcp/oauth/token";
            };
            readonly webhook_signature: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.fathom.ai/webhooks.md", "https://developers.fathom.ai/sdks/typescript-installation.md", "https://registry.npmjs.org/fathom-typescript/0.0.43"];
                readonly quote: "`${id}.${timestamp}.${body}`";
            };
            readonly webhook_algorithm: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.fathom.ai/webhooks.md"];
                readonly quote: "Use the decoded secret to HMAC the signed content with SHA-256, then Base64-encode the result";
            };
            readonly webhook_registration: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.fathom.ai/webhooks.md", "https://developers.fathom.ai/api-reference/webhook-payloads/new-meeting-content-ready", "https://developers.fathom.ai/api-reference/webhooks/create-a-webhook.md", "https://developers.fathom.ai/api-reference/webhooks/delete-a-webhook.md", "https://help.fathom.video/en/articles/10625473"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.fathom_owner_credential_check";
            readonly detail: "The authenticated meeting-types collection returns no user or organization identity. An anonymous request returned 401. A live key check and the separately registered public REST OAuth app flow remain unverified.";
        }, {
            readonly surface: "api";
            readonly needs: "api.fathom_scoped_openapi";
            readonly detail: "The vendor OpenAPI document includes writes. It also exposes destination_url on the summary GET, which requests asynchronous delivery. The catalog projects only the direct summary read and offers no destination input.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.fathom_owner_consent";
            readonly detail: "Anonymous initialization returned a bearer challenge. Resource and issuer metadata matched the hosted endpoint and advertised scope mcp, dynamic client registration, and S256. On Claude team or organization plans, the owner enables the connector. Client registration, consent, and an authenticated tool call remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.fathom_live_registration_and_delivery";
            readonly detail: "The official TypeScript SDK verifies deliveries through Svix. The documented payload shape is verified offline using the shared Svix-compatible transport. The meeting payload has no signed event type. POST /webhooks requires a recording scope and at least one selected meeting data field. DELETE /webhooks/{id} removes a webhook. Automated registration and real delivery remain unverified.";
        }];
    };
};
export default _default;
