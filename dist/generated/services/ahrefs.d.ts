declare const _default: {
    readonly format: 1;
    readonly id: "ahrefs";
    readonly name: "Ahrefs";
    readonly reference: {
        readonly domain: "ahrefs.com";
        readonly categories: readonly ["analytics", "marketing"];
        readonly credentials: {
            readonly workspace_key: {
                readonly type: "secret";
                readonly label: "Ahrefs workspace API v3 key";
                readonly permissions: "Use a workspace key for your own organization's integration. The subscription limits read is free. Other API operations can consume workspace units or change workspace resources. Workspace owners and admins manage keys, expiration, and applicable per-key consumption limits.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API v3 key";
                    readonly secret: true;
                    readonly help: "In Ahrefs Account settings, open API keys and create a workspace API v3 key with an expiration and usage limit.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.ahrefs.com/en/api/reference/subscription-info/get-limits-and-usage";
                readonly base_url: "https://api.ahrefs.com/v3";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "workspace_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /subscription-info/limits-and-usage?output=json";
                    readonly response_fields: readonly ["limits_and_usage.subscription"];
                };
                readonly actions: readonly [{
                    readonly name: "get_limits_and_usage";
                    readonly request: "GET /subscription-info/limits-and-usage";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read the workspace subscription tier, API unit allowances and usage, and the current key's expiration and usage limits. This endpoint consumes no API units.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.ahrefs.com/en/api/docs/api-keys-creation-and-management"];
                readonly quote: "Authorization: Bearer YOUR_API_KEY";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.ahrefs.com/en/api/reference/subscription-info/get-limits-and-usage", "https://docs.ahrefs.com/en/api/docs/introduction", "https://docs.ahrefs.com/en/api/docs/limits-consumption"];
                readonly quote: "Requests to this endpoint are free and do not consume any API units.";
            };
            readonly openapi: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.ahrefs.com/openapi.json"];
            };
            readonly external_apps: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.ahrefs.com/en/ahrefs-connect/docs/how-it-works", "https://docs.ahrefs.com/en/ahrefs-connect/docs/approval-process"];
                readonly quote: "Your app integrates with Ahrefs API via OAuth.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.ahrefs.com/en/mcp/docs/introduction", "https://docs.ahrefs.com/en/mcp/docs/chatgpt-web"];
                readonly quote: "Using the external MCP endpoint via custom scripts, bridges, or standalone HTTP/JSON-RPC clients is unsupported and not permitted.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.ahrefs_workspace_key_and_curated_import";
            readonly detail: "The limits read returned HTTP 403 without a key. An owner-issued workspace key remains unverified. The receipt identifies the subscription tier and limits. It supplies no stable key-owner or workspace ID. Ahrefs publishes a full OpenAPI 3.2 document with metered data calls and workspace writes. The catalog exposes only the free metadata action.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.ahrefs_connect_partner_approval";
            readonly detail: "Ahrefs Connect is the separate reviewed OAuth program for external customer integrations. Production activation for new partners requires Enterprise and vendor approval. The workspace key describes the owner-operated use case.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.ahrefs_approved_client";
            readonly detail: "Ahrefs documents https://api.ahrefs.com/mcp/mcp for supported clients on paid plans from Lite. Its external MCP terms prohibit custom scripts, bridges, and standalone HTTP or JSON-RPC clients. The catalog keeps the server as source evidence. Approved-client authorization and metered tool access remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.ahrefs_authenticated_callback";
            readonly detail: "The API v3 reference covers reporting and management. A vendor-signed callback, delivery example, and registration lifecycle remain unverified.";
        }];
    };
};
export default _default;
