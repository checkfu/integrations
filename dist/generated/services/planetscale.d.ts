declare const _default: {
    readonly format: 1;
    readonly id: "planetscale";
    readonly name: "PlanetScale";
    readonly reference: {
        readonly domain: "planetscale.com";
        readonly categories: readonly ["databases", "infrastructure"];
        readonly credentials: {
            readonly insights_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to PlanetScale Insights";
                readonly discover: "https://mcp.pscale.dev/mcp/planetscale-insights-only";
                readonly registration: "dynamic";
                readonly permissions: "Sign in to PlanetScale and grant access only to the organizations, databases, and branches needed for Insights or schema recommendations. A member can grant only what their role allows. Insights can reveal database metadata and query patterns.";
            };
        };
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.pscale.dev/mcp/planetscale-insights-only";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "insights_sign_in";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://planetscale.com/docs/openapi.yaml", "https://planetscale.com/docs/api/service-tokens"];
                readonly quote: "Older service tokens only work in this form.";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://planetscale.com/docs/mcp-server", "https://planetscale.com/blog/introducing-planetscale-mcp-server", "https://mcp.pscale.dev/.well-known/oauth-protected-resource/mcp/planetscale-insights-only", "https://mcp.pscale.dev/.well-known/oauth-protected-resource/mcp/planetscale", "https://api.planetscale.com/.well-known/oauth-authorization-server"];
                readonly quote: "This server excludes query execution, billing, and feedback tools";
            };
            readonly mcp_service_tokens: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://planetscale.com/docs/mcp/service-token"];
                readonly quote: "The hosted MCP server accepts the token secret as a Bearer token.";
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://planetscale.com/docs/api/webhooks", "https://planetscale.com/changelog/webhook-api-endpoints"];
                readonly quote: "This header is a SHA-256 HMAC hex digest of the request body, using your webhook secret as the key.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.planetscale_bounded_owner_receipt";
            readonly detail: "The OpenAPI describes a narrower read, GET /v1/organizations/{organization}/postgres-versions, that needs read_organization and returns version availability, including default and preview flags. An anonymous request using a synthetic organization returned a generic 404. The public regions endpoint returned 200 without credentials. A positive receipt for the narrower organization read remains pending. The organization record includes billing email and budget. The broader OpenAPI includes writes and is reference evidence only.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.planetscale_insights_consent_and_tool_receipt";
            readonly detail: "Anonymous initialize on both vendor URLs returned 401 with their respective exact protected-resource URLs. Both resource documents point to the PlanetScale API issuer. Its authorization metadata advertises S256, dynamic registration, and secret-based client authentication. Only the Insights-only URL is configured. The vendor excludes query execution, billing, feedback, and management of Insights Agent runs from that URL. Client registration, owner consent, and tool access remain pending. The documented headless service-token option needs a separate positive receipt.";
        }, {
            readonly surface: "events";
            readonly needs: "events.planetscale_signed_fixture_and_registration";
            readonly detail: "PlanetScale documents X-PlanetScale-Signature over the exact body string with an HMAC-SHA256 hex digest. Follow the exact-body instruction when validating a delivery. Some sample snippets reserialize the body. API management is database-scoped and involves read_database and write_database for a service token. A full vendor-signed fixture and a create, receive, and remove lifecycle with signing-key custody remain pending.";
        }];
    };
};
export default _default;
