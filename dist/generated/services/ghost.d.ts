declare const _default: {
    readonly format: 1;
    readonly id: "ghost";
    readonly name: "Ghost";
    readonly reference: {
        readonly domain: "ghost.org";
        readonly categories: readonly ["cms", "website-builder"];
        readonly credentials: {
            readonly content_key: {
                readonly type: "secret";
                readonly label: "Ghost Content API key";
                readonly permissions: "Reads published content. Ghost treats the key as public for public sites; private-mode sites should protect it.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Content API key";
                    readonly secret: true;
                    readonly help: "Copy the Content API key and API URL from a custom integration in Ghost Admin.";
                }];
            };
            readonly admin_key: {
                readonly type: "secret";
                readonly label: "Ghost Admin API signing key";
                readonly permissions: "Access depends on the integration or staff role that owns the key.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Admin API key";
                    readonly secret: true;
                    readonly help: "Copy the Admin API key from the integration settings. It is used to sign short-lived API tokens.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.ghost.org/content-api";
            };
        };
        readonly sources: {
            readonly content_authentication: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.ghost.org/content-api", "https://ghost.org/integrations/custom-integrations"];
                readonly quote: "Content API keys are provided via a query parameter in the URL.";
            };
            readonly admin_authentication: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.ghost.org/admin-api"];
                readonly quote: "Max 5 minutes after 'now'";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.ghost.org/webhooks", "https://raw.githubusercontent.com/TryGhost/Ghost/main/ghost/core/server/api/endpoints/webhooks.js", "https://raw.githubusercontent.com/TryGhost/Ghost/main/ghost/core/server/services/webhooks/webhook-trigger.js"];
                readonly quote: "createHmac('sha256', secret).update";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://ghost.org/integrations/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.ghost_key_transport";
            readonly detail: "The Content API accepts a query key at the publication's admin domain. The Admin API uses an HS256 token signed with the Admin API key and valid for at most five minutes. The named API transport remains unqualified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.ghost_body_timestamp_suffix";
            readonly detail: "Ghost's webhook sender signs the body followed by a timestamp and puts both the hexadecimal HMAC and timestamp in X-Ghost-Signature. A vendor signed fixture and support for that signing order remain pending.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.ghost_first_party_endpoint";
            readonly detail: "A documented first-party hosted MCP endpoint for the Ghost Admin API remains unverified.";
        }];
    };
};
export default _default;
