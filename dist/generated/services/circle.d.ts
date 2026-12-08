declare const _default: {
    readonly format: 1;
    readonly id: "circle";
    readonly name: "Circle";
    readonly reference: {
        readonly domain: "circle.so";
        readonly categories: readonly ["social"];
        readonly credentials: {
            readonly admin_v2_token: {
                readonly type: "secret";
                readonly label: "Circle Admin API v2 token";
                readonly permissions: "Use a dedicated Admin v2 token for the intended community. Current Business and higher plans include Admin API access. The token works while its creator remains an administrator and can authorize other administrative reads and writes in that community. API requests count toward plan limits and can incur overage charges.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Admin v2 token";
                    readonly secret: true;
                    readonly help: "In the community's Settings, open Developers, then Tokens. Create an Admin v2 token and paste it without the Bearer prefix.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://api.circle.so/apis/admin-api/quick-start";
                readonly base_url: "https://app.circle.so/api/admin/v2";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "admin_v2_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /community";
                    readonly account: "{id}";
                    readonly response_fields: readonly ["id", "name", "slug"];
                };
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://api.circle.so/apis/admin-api", "https://api.circle.so/apis/admin-api/quick-start", "https://help.circle.so/p/sso-and-integrations/api/create-an-api-token-in-your-community"];
                readonly quote: "Authorization: Bearer <API_Token>";
            };
            readonly community: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://api-headless.circle.so/api/admin/v2/swagger.yaml"];
                readonly quote: "Gets the community the API token belongs to";
            };
            readonly limits: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://circle.so/pricing", "https://help.circle.so/p/sso-and-integrations/api/understanding-and-managing-your-api-billing"];
                readonly quote: "overage charges will automatically apply for the excess usage";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.circle.so/p/workflows/workflow-setup/configure-automation-workflows-to-send-webhooks"];
                readonly quote: "The Webhook action is only available to communities on the Scale and Circle Plus plans.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://circle.so/mcp", "https://app.circle.so/.well-known/oauth-protected-resource/api/mcp", "https://app.circle.so/.well-known/oauth-authorization-server", "https://api.circle.so/llms.txt"];
                readonly quote: "Only admins can connect and authorize it.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.circle_owner_admin_v2_receipt";
            readonly detail: "GET /api/admin/v2/community returned HTTP 401 with API token not found anonymously. The production quick-start sends Bearer, while the published Swagger describes Token authentication and gives the production hostname a local-development label. An owner-authorized Bearer receipt remains unverified. The fixed check returns only the documented community ID and has no tenant input. Circle's response can also include signup and privacy settings, internal space IDs, custom copy and URLs, and the reply-to email. The full response and broader Swagger operations stay outside the callable catalog.";
        }, {
            readonly surface: "events";
            readonly needs: "events.circle_workflow_delivery_verification";
            readonly detail: "An owner can configure Send to webhook as a Circle workflow action on an eligible plan. A vendor-signed delivery, a verification contract, and receiver-managed subscription and removal remain unqualified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.circle_admin_consent_and_tool_scope";
            readonly detail: "The official product endpoint https://app.circle.so/api/mcp returned 401 anonymously. Resource metadata binds it to Circle's issuer, which advertises read and write scopes, dynamic registration, and S256. Business and higher plans can connect, and a community administrator authorizes full admin-level access. Client registration, owner consent and permission-bounded tool access remain unverified. The separate developer documentation MCP lists search, page retrieval and feedback submission.";
        }];
    };
};
export default _default;
