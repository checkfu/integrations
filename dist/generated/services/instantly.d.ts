declare const _default: {
    readonly format: 1;
    readonly id: "instantly";
    readonly name: "Instantly";
    readonly reference: {
        readonly domain: "instantly.ai";
        readonly categories: readonly ["email", "sales"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Instantly API v2 key with Workspace read access";
                readonly permissions: "Use a v2 key limited to workspaces:read in the intended workspace. Instantly includes API access with paid Outbound and Bundle plans. Free trials lack API access.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Instantly API v2 key";
                    readonly secret: true;
                    readonly help: "Open Settings, then Integrations, then API Keys. Create a v2 key with workspaces:read and copy it when displayed.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.instantly.ai";
                readonly url: "https://developer.instantly.ai/api-reference/workspace/get-workspace.md";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/v2/workspaces/current";
                    readonly account: "{id}";
                    readonly response_fields: readonly ["id", "name"];
                };
                readonly actions: readonly [{
                    readonly name: "get_current_workspace";
                    readonly request: "GET /api/v2/workspaces/current";
                    readonly summary: "Read the current workspace's ID, name, owner ID, timestamps, plan IDs, branding, and workspace settings when present.";
                    readonly response_media_type: "application/json";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.instantly.ai/quickstart.md", "https://developer.instantly.ai/getting-started/authorization.md", "https://help.instantly.ai/en/articles/10432807-api-v2"];
                readonly quote: "Authorization: Bearer YOUR_API_KEY";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.instantly.ai/api-reference/workspace/get-workspace.md", "https://api.instantly.ai/openapi/api_v2.json", "https://developer.instantly.ai/getting-started/rate-limit.md"];
                readonly quote: "It will return the workspace based on the API key sent in the headers.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.instantly.ai/mcp/authentication.md", "https://developer.instantly.ai/mcp/tools.md", "https://mcp.instantly.ai/.well-known/oauth-protected-resource", "https://api.instantly.ai/.well-known/oauth-authorization-server"];
                readonly quote: "https://api.instantly.ai/oauth/token";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.instantly.ai/en/articles/6261906-webhooks", "https://developer.instantly.ai/guides/webhook-events.md", "https://developer.instantly.ai/api-reference/webhook/create-webhook.md", "https://developer.instantly.ai/api-reference/webhook/delete-webhook.md"];
                readonly quote: "Add headers(optional)";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.instantly_owner_workspace_receipt";
            readonly detail: "Anonymous workspace read returned 401. The key determines the workspace and the successful response identifies it with id. The operation reads existing metadata and shares the workspace API rate limit. An owner-issued key and a successful receipt remain unverified. The full V2 specification includes email sending, lead enrollment, other mutations, and enrichment.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.instantly_workspace_consent_and_narrow_tool_grant";
            readonly detail: "The hosted OAuth URL https://mcp.instantly.ai returned 401 on anonymous initialization. Resource metadata matches that URL, and issuer https://api.instantly.ai advertises S256 and dynamic client registration. An Owner, Admin, or Editor can approve for a selected workspace. On /mcp, Instantly also documents API v2 keys in an Authorization header and a URL-path fallback. This server exposes the V2 API tool set, including workspace writes, email sending, and enrichment. Client registration, authorized tool discovery, and a workspace-metadata-only grant remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.instantly_vendor_delivery_proof";
            readonly detail: "Instantly documents JSON campaign callbacks on Hyper Growth or higher Outbound plans and Scale or higher Bundle plans. The API and dashboard allow user-configured HTTP headers. These headers do not authenticate the raw body. The payload can contain contact details and email or reply content. A vendor signature scheme, a signed fixture, and scoped registration and removal remain unverified.";
        }];
    };
};
export default _default;
