declare const _default: {
    readonly format: 1;
    readonly id: "cloudflare";
    readonly name: "Cloudflare";
    readonly reference: {
        readonly domain: "cloudflare.com";
        readonly categories: readonly ["infrastructure"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.cloudflare.com/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }, {
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.cloudflare.com";
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /client/v4/user/tokens/verify";
                };
                readonly actions: readonly [{
                    readonly name: "verify_token";
                    readonly request: "GET /client/v4/user/tokens/verify";
                    readonly summary: "Fetch the current status of the token sent in the Authorization header; a valid token answers with a result holding its id and status active.";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly requires: "Access to the account's notifications, where a webhook destination is created.";
                readonly setup: readonly ["In the Cloudflare dashboard, go to Alerts, then Destinations.", "Select Create in the Webhooks card.", "Enter a name, and this URL: {events_url}", "Enter a secret (Cloudflare recommends always using one for generic webhooks), and enter the same text in the box below.", "Select Save and Test.", "Attach the destination to a notification policy so that it is used."];
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "token";
                    readonly header: "cf-webhook-auth";
                };
                readonly event_type: "{body.alert_type}";
                readonly occurred_at: {
                    readonly value: "{body.ts}";
                    readonly unit: "s";
                };
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Cloudflare";
                readonly permissions: "Cloudflare says connecting to its API MCP server redirects you to Cloudflare, where you choose the permissions granted to your agent. The agent can then act on your Cloudflare account within those permissions. This sign-in works on the MCP server only.";
                readonly discover: "https://mcp.cloudflare.com";
            };
            readonly api_token: {
                readonly type: "secret";
                readonly label: "API token";
                readonly permissions: "Set by the permissions chosen when the token is created. Cloudflare supports both user tokens and account tokens on its API MCP server. The token acts only within those permissions.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly placeholder: "cfut_...";
                    readonly help: "Create a Cloudflare API token with the permissions you need (Cloudflare dashboard, API tokens). It is sent as a bearer token. The connection check calls the user token verification request, so use a user token.";
                }];
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Webhook secret";
                readonly permissions: "Proves a notification came from Cloudflare. Grants no access to Cloudflare.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook secret";
                    readonly secret: true;
                    readonly help: "The secret you typed in the optional secret box when you created the webhook destination. Cloudflare sends it back in the cf-webhook-auth header of every request.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.cloudflare.com/index.md", "https://www.cloudflare.com/press/press-kit/", "https://www.cloudflare.com/trademark/", "https://www.cloudflare.com/plans.md", "https://www.cloudflarestatus.com/index.md"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.cloudflare.com/fundamentals/api/get-started/create-token/", "https://developers.cloudflare.com/notifications/get-started/configure-webhooks/"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.cloudflare.com/fundamentals/api/get-started/create-token/"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.cloudflare.com/notifications/get-started/configure-webhooks/", "https://developers.cloudflare.com/notifications/reference/webhook-payload-schema/"];
            };
        };
    };
};
export default _default;
