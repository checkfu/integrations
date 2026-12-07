declare const _default: {
    readonly format: 1;
    readonly id: "linkedin";
    readonly name: "LinkedIn";
    readonly reference: {
        readonly domain: "linkedin.com";
        readonly categories: readonly ["social"];
        readonly credentials: {
            readonly member_oidc: {
                readonly type: "oauth";
                readonly label: "Sign in with LinkedIn";
                readonly authorization_url: "https://www.linkedin.com/oauth/v2/authorization";
                readonly token_url: "https://www.linkedin.com/oauth/v2/accessToken";
                readonly client_auth: "client_secret_post";
                readonly scopes: readonly ["openid", "profile"];
                readonly permissions: "Read the signed-in member's basic profile.";
                readonly client: {
                    readonly setup: readonly ["In the Developer Portal, request the Sign In with LinkedIn using OpenID Connect product.", "Register this HTTPS callback URL: {redirect_url}"];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.linkedin.com";
                readonly accepts: readonly [{
                    readonly credential: "member_oidc";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v2/userinfo";
                    readonly account: "{sub}";
                };
                readonly actions: readonly [{
                    readonly name: "get_userinfo";
                    readonly request: "GET /v2/userinfo";
                    readonly summary: "Read the signed-in member's basic profile.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/linkedin/shared/authentication/authorization-code-flow"];
                readonly quote: "POST https://www.linkedin.com/oauth/v2/accessToken";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/linkedin/consumer/integrations/self-serve/sign-in-with-linkedin-v2"];
                readonly quote: "Authorization: Bearer <access token>";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/linkedin/shared/api-guide/webhook-validation"];
                readonly quote: "Combine the literal string `hmacsha256=` with the raw JSON POST body to build the string-to-sign.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.handshake_computed_response";
            readonly detail: "Approved applications must answer recurring GET challenges using their app secret.";
        }];
    };
};
export default _default;
