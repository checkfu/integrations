declare const _default: {
    readonly format: 1;
    readonly id: "ghost";
    readonly name: "Ghost";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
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
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Ghost webhook secret";
                readonly permissions: "Authenticates the webhook sender and grants no Ghost API permissions.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook secret";
                    readonly secret: true;
                    readonly help: "Enter the nonempty secret configured for this webhook in the Ghost custom integration.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.ghost.org/content-api";
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly requires: "Access to the publication's custom integration and its webhook secret.";
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-Ghost-Signature";
                    readonly header_format: "sha256={signature},t={timestamp}";
                    readonly signed_content: "{body}{timestamp}";
                    readonly timestamp: {
                        readonly unit: "ms";
                        readonly tolerance_seconds: "host";
                    };
                };
                readonly event_type: "{body.event}";
                readonly deliveries_repeat: true;
                readonly examples: readonly [{
                    readonly name: "Ghost sender with a synthetic published post";
                    readonly source: "https://raw.githubusercontent.com/TryGhost/Ghost/c5c429f346e77f31488eae1b23bc3a07b9bf1a70/ghost/core/server/services/webhooks/webhook-trigger.js";
                    readonly at: "2026-12-07T00:00:00.000Z";
                    readonly secret: "fixture-ghost-secret";
                    readonly headers: {
                        readonly "X-Ghost-Signature": "sha256=54df2c21be1f0a8e5803174636a60f23b5b78299b42858537d5df2da7bd626ab, t=1796601600000";
                    };
                    readonly body: "{\"event\":\"post.published\",\"post\":{\"current\":{\"id\":\"fixture-post\",\"title\":\"Sample café\"}}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "post.published";
                        readonly id: null;
                        readonly account: null;
                    };
                }];
                readonly types: readonly [{
                    readonly type: "post.published";
                    readonly summary: "A post is published.";
                }];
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
                readonly from: readonly ["https://docs.ghost.org/webhooks", "https://raw.githubusercontent.com/TryGhost/Ghost/main/ghost/core/server/api/endpoints/webhooks.js", "https://raw.githubusercontent.com/TryGhost/Ghost/c5c429f346e77f31488eae1b23bc3a07b9bf1a70/ghost/core/server/services/webhooks/webhook-trigger.js"];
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
            readonly needs: "events.ghost_live_delivery_and_stable_id";
            readonly detail: "The fixture was captured from the pinned webhook sender. The webhook has a signed event name and timestamp, with the freshness tolerance supplied by the receiver. A stable delivery ID, hosted delivery receipt, and registration lifecycle remain unqualified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.ghost_first_party_endpoint";
            readonly detail: "A documented first-party hosted MCP endpoint for the Ghost Admin API remains unverified.";
        }];
    };
};
export default _default;
