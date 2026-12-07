declare const _default: {
    readonly format: 1;
    readonly id: "ably";
    readonly name: "Ably";
    readonly reference: {
        readonly domain: "ably.com";
        readonly categories: readonly ["infrastructure", "communications"];
        readonly credentials: {
            readonly control_token: {
                readonly type: "secret";
                readonly label: "Ably Control API access token";
                readonly permissions: "Create a dedicated Control API token with the narrowest available capabilities. This check reads the token's account identity. The response also contains token capability metadata and its associated user email. Pub/Sub access keys are a separate credential.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Control API access token";
                    readonly secret: true;
                    readonly help: "Create a Control API access token for the intended account from the Ably dashboard.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://control.ably.net/v1";
                readonly url: "https://ably.com/docs/platform/account/control-api";
                readonly accepts: readonly [{
                    readonly credential: "control_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /me";
                    readonly account: "{account.id}";
                    readonly response_fields: readonly ["account.id", "token.id"];
                };
            };
            readonly cli: readonly [{
                readonly name: "Ably CLI";
                readonly command: "ably";
            }];
        };
        readonly sources: {
            readonly control_api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://ably.com/docs/platform/account/control-api", "https://ably.com/docs/open-specs/control-v1.yaml"];
                readonly quote: "https://control.ably.net/v1/me";
            };
            readonly cli: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://ably.com/docs/platform/tools/cli", "https://ably.com/docs/cli/login"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://ably.com/docs/platform/integrations/webhooks", "https://ably.com/docs/platform/integrations/webhooks/generic"];
                readonly quote: "Start with the raw bytes of the webhook request body";
            };
            readonly pubsub: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://ably.com/docs/api/rest-api"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.ably_owner_control_token_receipt";
            readonly detail: "GET /me returned 401 without a token. The OpenAPI response documents the authenticated account ID. An owner-issued token remains unverified. Only the credential check is offered. The broader spec includes reading keys and rules with sensitive configuration and has no qualified import.";
        }, {
            readonly surface: "events";
            readonly needs: "events.ably_signed_envelope_and_lifecycle";
            readonly detail: "Ably documents signing the raw body with the secret part of the configured app key. The key header and unenveloped metadata headers are outside that proof. A complete vendor-signed envelope and a bounded create/remove rule journey remain unqualified.";
        }];
    };
};
export default _default;
