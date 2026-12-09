declare const _default: {
    readonly format: 1;
    readonly id: "salesloft";
    readonly name: "Salesloft";
    readonly reference: {
        readonly domain: "salesloft.com";
        readonly categories: readonly ["crm"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Salesloft customer API key";
                readonly permissions: "Acts as the user who issued the key, within the selected key scopes and that user's permissions. The current-user operation requires no specific scope. Salesloft requires at least one scope to create a key. The team:read scope can also read team data.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Salesloft API key";
                    readonly secret: true;
                    readonly help: "For an existing Salesloft customer account, create a key under Your Applications, then API Keys. If the form requires a scope for this check, select only team:read.";
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Salesloft MCP";
                readonly permissions: "Uses the permissions of the signed-in Salesloft user and the scopes approved for the MCP client. The issuer advertises read scopes and ai_feedback:write.";
                readonly discover: "https://mcp.salesloft.com/sse";
                readonly registration: "dynamic";
                readonly client: {
                    readonly setup: readonly ["Use a Salesloft team with an Agent package and have a team admin enable the MCP server.", "Sign in with your Salesloft user and review the requested permissions."];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.salesloft.com/docs/api/me-index/";
                readonly base_url: "https://api.salesloft.com/v2";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /me";
                    readonly response_fields: readonly ["data.id"];
                };
            };
            readonly mcp: {
                readonly url: "https://mcp.salesloft.com/sse";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }];
            };
        };
        readonly sources: {
            readonly key: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.salesloft.com/docs/platform/api-basics/api-key-authentication/", "https://developers.salesloft.com/docs/platform/api-basics/scopes/"];
                readonly quote: "Authorization: Bearer YOUR_API_KEY";
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.salesloft.com/docs/api/me-index/", "https://developers.salesloft.com/docs/platform/api-basics/request-response-format/"];
                readonly quote: "The key that all returned data lives under is called data";
            };
            readonly oauth: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.salesloft.com/docs/platform/api-basics/oauth-authentication/", "https://developers.salesloft.com/docs/api/salesloft-platform/"];
                readonly quote: "https://accounts.salesloft.com/oauth/token";
            };
            readonly regions: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.salesloft.com/legal/salesloft-security-measures-description", "https://developers.salesloft.com/docs/api/me-index/"];
                readonly quote: "depending on the applicable service configuration and customer selection";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://help.salesloft.com/s/article/Salesloft-MCP-Server", "https://help.salesloft.com/s/article/Connect-Salesloft-MCP-Server-in-ChatGPT?language=en_US", "https://mcp.salesloft.com/.well-known/oauth-protected-resource/sse", "https://accounts.salesloft.com/.well-known/oauth-authorization-server/sse"];
                readonly quote: "https://accounts.salesloft.com/oauth/client/register";
            };
            readonly webhook_signature: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.salesloft.com/docs/platform/webhooks/delivery-headers/"];
                readonly quote: "The HMAC hex digest of the response body.";
            };
            readonly webhook_lifecycle: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.salesloft.com/docs/platform/webhooks/introduction/", "https://developers.salesloft.com/docs/platform/webhooks/event-types/", "https://developers.salesloft.com/docs/api/webhook-subscriptions-create/", "https://developers.salesloft.com/docs/api/webhook-subscriptions-update/", "https://developers.salesloft.com/docs/api/webhook-subscriptions-destroy/"];
                readonly quote: "A failing webhook is retried three additional times, spaced 15 seconds apart";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.salesloft_current_user_owner_receipt";
            readonly detail: "GET https://api.salesloft.com/v2/me returned 401 without a bearer credential. Its generated 200 example shows id, guid, name and email for the issuing user. The response-format guide documents the data envelope. The fixture puts the published object inside that envelope and the check returns credential status only. A scoped customer key and the exact successful wire response remain unverified. A current, importable OpenAPI document remains unqualified.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.salesloft_partner_client_exchange";
            readonly detail: "Partners use an OAuth authorization-code app registered with its callback, client ID and client secret. Salesloft documents https://accounts.salesloft.com/oauth/authorize and https://accounts.salesloft.com/oauth/token. The token and refresh requests put the client ID and secret in the request body. The guide shows JSON examples and also mentions form encoding in Postman troubleshooting. The sample access token lifetime is 7200 seconds, and a refresh revokes previous refresh tokens. Partner approval, exact wire encoding, successful consent and replacement-token handling remain unverified.";
        }, {
            readonly surface: "settings";
            readonly needs: "settings.salesloft_regional_owner_receipts";
            readonly detail: "Salesloft documents US and EU hosting based on configuration and customer selection. The cited REST reference publishes api.salesloft.com. Separate regional REST, OAuth and delivery routing remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.salesloft_generic_client_consent_and_tools";
            readonly detail: "The vendor documents the SSE address and dynamic registration for its ChatGPT custom connector. Anonymous discovery returned the protected resource and its accounts.salesloft.com/sse issuer, which advertises dynamic registration, S256 and a revocation endpoint. A registered client, redirect acceptance, enabled-team consent, current_user tool access and revocation remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.salesloft_callback_token_and_delivery";
            readonly detail: "The team subscription API uses an OAuth token or API key with scopes and permissions for the selected event. POST /v2/webhook_subscriptions creates a subscription, PUT on its ID controls enabled state, and DELETE removes it. Deliveries use x-salesloft-signature for a hex HMAC-SHA1 over the body keyed by callback_token. The x-salesloft-event header is outside that signature. The create reference also says callback_token appears in deliveries. Keep webhook setup pending until an owner receipt establishes secret-safe payload handling, event routing and retry identity. Registration, signed delivery and removal remain unverified.";
        }];
    };
};
export default _default;
