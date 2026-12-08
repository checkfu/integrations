declare const _default: {
    readonly format: 1;
    readonly id: "gusto";
    readonly name: "Gusto";
    readonly reference: {
        readonly domain: "gusto.com";
        readonly categories: readonly ["hr"];
        readonly settings: readonly [{
            readonly id: "deployment";
            readonly label: "Gusto API deployment";
            readonly default: "production";
            readonly choices: readonly [{
                readonly value: "production";
                readonly label: "Production";
                readonly hosts: {
                    readonly api: "api.gusto.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "demo";
                readonly label: "Demo";
                readonly hosts: {
                    readonly api: "api.gusto-demo.com";
                };
                readonly surfaces: readonly ["api"];
            }];
        }];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Gusto Embedded OAuth access token";
                readonly permissions: "Token introspection returns the scope and optional bound resource and resource owner. Scope enforcement differs between demo and production.";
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
                readonly base_url: "https://{deployment.api}";
                readonly headers: {
                    readonly "X-Gusto-API-Version": "2026-06-15";
                };
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/token_info";
                    readonly response_fields: readonly ["scope"];
                };
                readonly actions: readonly [{
                    readonly name: "inspect_access_token";
                    readonly request: "GET /v1/token_info";
                    readonly summary: "Inspect the token's scopes, associated resource and any resource owner.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.gusto.com/embedded-payroll/reference/get-v1-token-info", "https://docs.gusto.com/embedded-payroll/docs/api-fundamentals"];
                readonly quote: "X-Gusto-API-Version";
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.gusto.com/embedded-payroll/docs/authentication-and-authorization"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.gusto.com/embedded-payroll/docs/webhooks"];
                readonly quote: "X-Gusto-Signature";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.gusto_owner_token";
            readonly detail: "Verify demo and production introspection with authorized applications and their own tokens.";
        }, {
            readonly surface: "events";
            readonly needs: "events.gusto_confirmation_and_signature";
            readonly detail: "Registration returns a verification token through a callback and requires an explicit verification operation. Confirm the signature encoding and vendor delivery before enabling it.";
        }];
    };
};
export default _default;
