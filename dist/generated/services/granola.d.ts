declare const _default: {
    readonly format: 1;
    readonly id: "granola";
    readonly name: "Granola";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
            readonly secretPrefixes: readonly ["whsec_"];
        };
    };
    readonly reference: {
        readonly domain: "granola.ai";
        readonly categories: readonly ["documents", "productivity"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Granola API key";
                readonly permissions: "Use a Business or Enterprise key limited to the intended note scope. A workspace admin can limit a workspace key to a selected space where API access is enabled. A personal key follows its personal or public note scopes. Leave optional note deletion disabled.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create a key in Granola under Settings, Connectors, and API keys or Workspace API keys. For the access check, select a scope with at least one visible folder. Granola's Notes by ID scope is intended for direct note lookups.";
                }];
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Granola webhook signing secret";
                readonly permissions: "Authenticates webhook deliveries and grants no API access.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook signing secret";
                    readonly secret: true;
                    readonly help: "Copy the signing secret, including the whsec_ prefix, when creating the webhook.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://public-api.granola.ai/v1";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /folders?page_size=1";
                    readonly expect: {
                        readonly "folders.0.object": "folder";
                        readonly hasMore: readonly [true, false];
                    };
                    readonly response_fields: readonly ["folders.0.id"];
                };
                readonly actions: readonly [{
                    readonly name: "list_one_folder";
                    readonly request: "GET /folders?page_size=1";
                    readonly summary: "Read the first visible folder's ID, name, and hierarchy metadata without retrieving any notes or transcripts.";
                }];
            };
            readonly events: {
                readonly by_hand: true;
                readonly deliveries_repeat: true;
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly requires: "A Business or Enterprise workspace and the intended webhook note scope.";
                readonly setup: readonly ["In Granola, open Settings, then Connectors and Webhooks. Choose the notes and events to receive.", "Paste the receiver URL: {events_url}", "Copy the endpoint's signing secret when Granola displays it."];
                readonly verify: {
                    readonly type: "standard_webhooks";
                    readonly tolerance_seconds: 300;
                };
                readonly event_type: "{body.event_type}";
                readonly event_id: "{body.event_id}";
                readonly occurred_at: {
                    readonly value: "{body.occurred_at}";
                    readonly unit: "iso";
                };
                readonly require_equal: readonly [readonly ["{header.webhook-id}", "{body.event_id}"]];
                readonly field_formats: {
                    readonly id: "opaque_id";
                };
                readonly examples: readonly [{
                    readonly name: "Granola note example signed with the documented Standard Webhooks library";
                    readonly source: "https://docs.granola.ai/webhooks.md";
                    readonly at: "2026-01-27T15:30:00.000Z";
                    readonly secret: "whsec_BwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwc=";
                    readonly headers: {
                        readonly "webhook-id": "8f1c2a4e-6b3d-4e8f-9a2b-1c5d7e9f0a3b";
                        readonly "webhook-timestamp": "1769527800";
                        readonly "webhook-signature": "v1,lRy/r5CMjI6xvaA1/h6HeGo9nuBX+Gy4FB0TV1BUw2g=";
                    };
                    readonly body: "{\"event_id\":\"8f1c2a4e-6b3d-4e8f-9a2b-1c5d7e9f0a3b\",\"event_type\":\"note.generated\",\"note_id\":\"not_1d3tmYTlCICgjy\",\"occurred_at\":\"2026-01-27T15:30:00Z\"}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "note.generated";
                        readonly id: "8f1c2a4e-6b3d-4e8f-9a2b-1c5d7e9f0a3b";
                        readonly account: null;
                    };
                }];
                readonly types: readonly [{
                    readonly type: "note.generated";
                    readonly summary: "A note's first AI summary is generated.";
                }, {
                    readonly type: "note.edited";
                    readonly summary: "A note's summary is edited or regenerated.";
                }, {
                    readonly type: "note.access_granted";
                    readonly summary: "A note is shared with the recipient or one of their folders.";
                }];
                readonly subscribe: {
                    readonly credential: "api_key";
                    readonly request: "POST /webhook-endpoints";
                    readonly require_events: true;
                    readonly inputs: readonly [{
                        readonly id: "scope";
                        readonly label: "Granola note scope";
                        readonly pattern: "^(?:personal|public|workspace)$";
                        readonly help: "Enter personal or public for a personal API key, or workspace for a workspace key.";
                    }];
                    readonly body: {
                        readonly url: "{events_url}";
                        readonly scopes: readonly ["{scope}"];
                        readonly events: "{types}";
                    };
                    readonly secret: {
                        readonly from_response: "{signing_secret}";
                    };
                    readonly id: "{id}";
                    readonly expect: {
                        readonly object: "webhook_endpoint";
                        readonly enabled: true;
                    };
                    readonly unsubscribe: "DELETE /webhook-endpoints/{subscription_id}";
                    readonly response_example: {
                        readonly source: "https://docs.granola.ai/webhooks.md";
                        readonly request_url: "https://example.com/granola-webhooks";
                        readonly request_events: readonly ["note.generated"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://public-api.granola.ai/v1/webhook-endpoints";
                            readonly inputs: {
                                readonly scope: "workspace";
                            };
                            readonly body: {
                                readonly url: "https://example.com/granola-webhooks";
                                readonly scopes: readonly ["workspace"];
                                readonly events: readonly ["note.generated"];
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://public-api.granola.ai/v1/webhook-endpoints/whe_2mKr8fQxLp7Ta3";
                        };
                        readonly body: {
                            readonly id: "whe_2mKr8fQxLp7Ta3";
                            readonly object: "webhook_endpoint";
                            readonly enabled: true;
                            readonly signing_secret: "whsec_BwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwc=";
                        };
                    };
                };
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.granola.ai/introduction.md", "https://docs.granola.ai/help-center/sharing/integrations/granola-api.md"];
                readonly quote: "Every endpoint lives under `https://public-api.granola.ai/v1` and authenticates with an API key passed as a Bearer token.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.granola.ai/api-reference/list-folders.md", "https://docs.granola.ai/api-reference/openapi.json"];
                readonly quote: "Lists the folders the API key can read, ordered by name.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.granola.ai/help-center/sharing/integrations/mcp.md", "https://mcp.granola.ai/.well-known/oauth-protected-resource", "https://mcp-auth.granola.ai/.well-known/oauth-authorization-server"];
                readonly quote: "Each connection signs in as an individual Granola user.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.granola.ai/webhooks.md", "https://docs.granola.ai/api-reference/create-webhook-endpoint.md", "https://docs.granola.ai/api-reference/delete-webhook-endpoint.md"];
                readonly quote: "The signature is an HMAC-SHA256 of `{webhook-id}.{webhook-timestamp}.{body}`, keyed with your signing secret (base64-decoded, after the `whsec_` prefix).";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.granola_owner_credential_check";
            readonly detail: "The anonymous folder request returns 401 MISSING_API_KEY. The positive check requires at least one visible folder and yields no user or workspace identity. Empty or restricted scopes may have no visible folder, and an owner-issued key remains untested.";
        }, {
            readonly surface: "api";
            readonly needs: "api.granola_document_projection";
            readonly detail: "Granola publishes OpenAPI 3.1 for the production API, including note and webhook writes. The named action exposes only the bounded folder metadata read.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.granola_authorized_tool_scope";
            readonly detail: "Anonymous Streamable HTTP initialization at https://mcp.granola.ai/mcp returns 401 with protected-resource metadata. Its issuer advertises dynamic client registration and S256. Browser OAuth follows the individual user's active workspace, with a separate Enterprise-managed authorization option. Paid access can include transcripts, note edits, and workspace changes. Enterprise admins can restrict note access and turn off write permissions. Real consent and an authorized read under those restrictions remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.granola_owner_registration_and_delivery";
            readonly detail: "The documented delivery example is tested offline with the Standard Webhooks reference signer. Registration selects one note scope and does not add a folder filter. Keys restricted to selected spaces can manage endpoints created with that exact key. Owner registration, delivery and removal remain unverified.";
        }];
    };
};
export default _default;
