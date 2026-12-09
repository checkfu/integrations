declare const _default: {
    readonly format: 1;
    readonly id: "signnow";
    readonly name: "SignNow";
    readonly reference: {
        readonly domain: "signnow.com";
        readonly categories: readonly ["documents", "e-signature"];
        readonly credentials: {
            readonly user_token: {
                readonly type: "secret";
                readonly label: "SignNow OAuth access token";
                readonly permissions: "Acts as the SignNow user who granted access. The credential check retains the user ID from the documented identity response.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "User access token";
                    readonly secret: true;
                    readonly help: "Obtain an OAuth access token using the SignNow authorization flow for your application. Use a fresh token when it expires.";
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to SignNow MCP";
                readonly permissions: "The hosted tools act within the authorized SignNow account and include reading documents and sending invites. Review the consent before connecting.";
                readonly discover: "https://mcp-server.signnow.com/mcp";
                readonly registration: "client_id_document";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.signnow.com/docs/user/operations/get-user-info.md";
                readonly base_url: "https://api.signnow.com";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "user_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "user_token";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.signnow.com/user";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly id: "fixture-user";
                                readonly emails: readonly ["fixture@example.test"];
                            };
                            readonly account: "fixture-user";
                        };
                        readonly denied_status: 400;
                    }];
                    readonly request: "GET /user";
                    readonly response_fields: readonly ["id"];
                    readonly account: "{id}";
                };
            };
            readonly mcp: {
                readonly url: "https://mcp-server.signnow.com/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }];
            };
        };
        readonly sources: {
            readonly key: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.signnow.com/docs/authentication.md"];
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.signnow.com/docs/user/operations/get-user-info.md", "https://github.com/signnow/SignNowPHPSDK/blob/master/src/SignNow/Api/User/Request/UserGet.php"];
                readonly quote: "Details of the user account.";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.signnow.com/docs/mcp-hosted-setup.md", "https://docs.signnow.com/docs/mcp-tools.md", "https://mcp-server.signnow.com/.well-known/oauth-protected-resource/mcp", "https://mcp-server.signnow.com/.well-known/oauth-authorization-server"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.signnow.com/docs/guides-webhooks.md", "https://docs.signnow.com/docs/guides-handling-signnow-event-callbacks.md"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.signnow_owner_identity";
            readonly detail: "Verify the protected identity response with an owner-authorized token. A refresh or interactive consent flow is separate from this token check.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.signnow_owner_consent";
            readonly detail: "Anonymous initialize returned an OAuth challenge. The exact resource and issuer advertised client ID metadata documents and S256. Test consent, a scoped read, and revocation with an owner account.";
        }, {
            readonly surface: "events";
            readonly needs: "events.signnow_signed_delivery_and_cleanup";
            readonly detail: "Verify the current subscribed event, signature or authenticated retrieval, a stable delivery identity, and revocation with an owned tenant.";
        }];
    };
};
export default _default;
