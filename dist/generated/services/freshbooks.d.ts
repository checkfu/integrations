declare const _default: {
    readonly format: 1;
    readonly id: "freshbooks";
    readonly name: "FreshBooks";
    readonly reference: {
        readonly domain: "freshbooks.com";
        readonly categories: readonly ["accounting"];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "FreshBooks OAuth access token";
                readonly permissions: "Authorize an OAuth application with user:profile:read to call the identity endpoint. The access token is issued by FreshBooks after browser consent.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "OAuth access token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://www.freshbooks.com/api/identity_model";
                readonly base_url: "https://api.freshbooks.com";
                readonly headers: {
                    readonly "Api-Version": "alpha";
                    readonly Accept: "application/json";
                    readonly "Content-Type": "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /auth/api/v1/users/me";
                    readonly account: "{response.id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_profile";
                    readonly request: "GET /auth/api/v1/users/me";
                    readonly summary: "Read the signed-in user's identity, profile, and business memberships.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.freshbooks.com/api/identity_model", "https://www.freshbooks.com/api/start/"];
                readonly quote: "user:profile:read";
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.freshbooks.com/api/authentication"];
                readonly quote: "https://api.freshbooks.com/auth/oauth/token";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.freshbooks.com/api/webhooks"];
                readonly quote: "X-FreshBooks-Hmac-SHA256";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.freshbooks.com/press/releases/freshbooks-anthropicmcpconnector", "https://support.freshbooks.com/hc/en-us/articles/49963536840077-How-does-the-FreshBooks-plugin-for-ChatGPT-work"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.freshbooks_owner_oauth";
            readonly detail: "Qualify consent and refresh with a registered app and a test owner. FreshBooks rotates its refresh token on exchange.";
        }, {
            readonly surface: "events";
            readonly needs: "events.freshbooks_verification_and_canonical_form";
            readonly detail: "FreshBooks POSTs the verifier and callback ID after registration. The receiver PUTs the verifier back and retains it as the signing key. Verification signs JSON serialized from URL-encoded fields with string values. Confirm the exact field order, serialization, and replay identity against a delivery.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.freshbooks_generic_client_setup";
            readonly detail: "The vendor documents client-specific plugins. A public endpoint and generic registration instructions need verification.";
        }];
    };
};
export default _default;
