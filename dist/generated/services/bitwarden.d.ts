declare const _default: {
    readonly format: 1;
    readonly id: "bitwarden";
    readonly name: "Bitwarden";
    readonly reference: {
        readonly domain: "bitwarden.com";
        readonly categories: readonly ["authentication"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "discovery";
                readonly url: "https://bitwarden.com/help/api/";
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://bitwarden.com/help/public-api/", "https://bitwarden.com/help/personal-api-key/"];
                readonly quote: "Your organization API key enables full access to your organization.";
            };
            readonly oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://bitwarden.com/help/public-api/"];
                readonly quote: "https://identity.bitwarden.com/connect/token";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://bitwarden.com/help/api/", "https://bitwarden.com/help/bitwarden-apis/", "https://bitwarden.com/help/vault-management-api/", "https://contributing.bitwarden.com/getting-started/server/public-api/"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://github.com/bitwarden/mcp-server"];
                readonly quote: "This MCP server is designed exclusively for local use and must never be hosted publicly or exposed over a network.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://bitwarden.com/help/event-logs/", "https://bitwarden.com/help/non-native-siem/", "https://bitwarden.com/help/public-api/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "sign-in";
            readonly needs: "oauth.bitwarden_organization_secret_custody";
            readonly detail: "The Teams and Enterprise Public API uses an owner-issued organization client ID and secret. Exchange them with form-encoded grant_type=client_credentials and scope=api.organization at https://identity.bitwarden.com/connect/token for the US region or https://identity.bitwarden.eu/connect/token for the EU region. The bearer expires after 3600 seconds. Self-hosting derives /identity/connect/token and /api from the same configured server. Region binding, secret rotation, and a restricted response boundary for the organization-wide credential remain unqualified.";
        }, {
            readonly surface: "api";
            readonly needs: "api.bitwarden_organization_read_projection";
            readonly detail: "Cloud Public API requests use https://api.bitwarden.com/public/ or https://api.bitwarden.eu/public/ with the matching regional bearer. Anonymous GET of /public/collections returned 401 in both regions. The official Cloud Swagger UI embeds an OpenAPI 3.0.4 document with both regions and administrative writes, and the collection response can expose group permissions. A safe credential receipt, named action, and curated OpenAPI import remain unqualified. Vault item access is a separate local CLI service using bw serve, with personal login and vault-unlock custody.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.bitwarden_local_only";
            readonly detail: "Bitwarden publishes a local stdio MCP server for organization administration and vault access, including sensitive vault reads and writes. The vendor explicitly prohibits network exposure. No remote setup is offered by this definition.";
        }, {
            readonly surface: "events";
            readonly needs: "events.bitwarden_sensitive_event_poll";
            readonly detail: "Bitwarden documents reading organization events at GET /public/events with an opaque continuationToken. Entries can contain actor and member identifiers and IP addresses. A bounded polling and response-custody contract, plus any direct signed callback and provisioning lifecycle, remain unqualified.";
        }];
    };
};
export default _default;
