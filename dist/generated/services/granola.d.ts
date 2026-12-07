declare const _default: {
    readonly format: 1;
    readonly id: "granola";
    readonly name: "Granola";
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
            readonly needs: "events.granola_signed_delivery_and_registration";
            readonly detail: "Granola signs note.access_granted, note.edited, and note.generated with Standard Webhooks and publishes the verifier and an example JSON body. The example has event_id and note_id with no workspace identifier. A matching signed delivery and timestamp policy remain to be qualified. The documented create route POST /v1/webhook-endpoints returns the signing_secret once, and DELETE /v1/webhook-endpoints/{webhook_endpoint_id} removes the endpoint. Keys restricted to selected spaces can manage endpoints created with that exact key. Live registration and removal remain unverified.";
        }];
    };
};
export default _default;
