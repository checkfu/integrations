declare const _default: {
    readonly format: 1;
    readonly id: "netlify";
    readonly name: "Netlify";
    readonly reference: {
        readonly domain: "netlify.com";
        readonly categories: readonly ["hosting"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.netlify.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://open-api.netlify.com/swagger.json";
                readonly document_base_url: "https://api.netlify.com/api/v1";
                readonly document_operations: readonly ["getCurrentUser"];
                readonly base_url: "https://api.netlify.com";
                readonly accepts: readonly [{
                    readonly credential: "token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/v1/sites";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signature_secret";
                }];
                readonly requires: "A Netlify organization on the Enterprise plan, and a personal access token of an Organization Owner.";
                readonly setup: readonly ["Choose a signature secret and enter it in the box below.", "For each event, send POST https://api.netlify.com/api/v1/organizations/ORGANIZATION_ID/hooks with the Owner's personal access token and the body {\"event\": \"site_created\", \"data\": {\"url\": \"{events_url}\", \"signature_secret\": \"SECRET\"}}, and again with site_published.", "If deliveries keep failing Netlify disables the webhook; re-enable it with POST https://api.netlify.com/api/v1/organizations/hooks/HOOK_ID/enable."];
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "jws";
                    readonly header: "X-Webhook-Signature";
                    readonly algorithm: "HS256";
                    readonly issuer: "netlify";
                    readonly claims: {
                        readonly sha256: "{body_sha256}";
                    };
                };
                readonly event_type: "{header.X-Netlify-Event}";
                readonly types: readonly [{
                    readonly type: "site_created";
                    readonly summary: "A project was created in a team of the organization; the body is the project, with published_deploy null.";
                }, {
                    readonly type: "site_published";
                    readonly summary: "A production deploy became the published version of a project; the body is the deploy.";
                }];
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Netlify";
                readonly permissions: "What the signed-in person can see and do in Netlify through the MCP server. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.netlify.com/mcp";
            };
            readonly token: {
                readonly type: "secret";
                readonly label: "Personal access token";
                readonly permissions: "Lets the holder act as the person who created the token on every Netlify team and project they can reach, including creating and deleting webhooks. Netlify's own page shows organization webhooks being created with a personal access token of an Organization Owner.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                }];
            };
            readonly signature_secret: {
                readonly type: "secret";
                readonly label: "Organization webhook signature secret";
                readonly permissions: "Proves an organization webhook request came from Netlify. Grants no access to Netlify.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signature secret";
                    readonly secret: true;
                    readonly help: "The signature_secret you sent when you created the organization webhook.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.netlify.com/index.md", "https://www.netlify.com/about/#press"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.netlify.com/build/build-with-ai/agent-setup-guides/agent-setup-overview/#mcp-server-support", "https://mcp.netlify.com/.well-known/oauth-protected-resource"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.netlify.com/manage/accounts-and-billing/organization-webhooks"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://open-api.netlify.com/swagger.json"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.netlify.com/deploy/deploy-notifications.md", "https://docs.netlify.com/manage/accounts-and-billing/organization-webhooks"];
            };
        };
    };
};
export default _default;
