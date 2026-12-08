declare const _default: {
    readonly format: 1;
    readonly id: "checkout-com";
    readonly name: "Checkout.com";
    readonly reference: {
        readonly domain: "checkout.com";
        readonly categories: readonly ["payments"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Checkout.com merchant API hostname";
            readonly placeholder: "abcdefgh.api.sandbox.checkout.com";
            readonly pattern: "^[a-z0-9]{8}\\.api(?:\\.sandbox)?\\.checkout\\.com$";
            readonly host: {
                readonly suffixes: readonly ["api.checkout.com", "api.sandbox.checkout.com"];
            };
            readonly help: "Copy the unique API hostname from Developer overview for the same merchant and environment as the secret key. Enter the hostname without a scheme, port, or path.";
        }];
        readonly credentials: {
            readonly secret_api_key: {
                readonly type: "secret";
                readonly label: "Checkout.com secret API key";
                readonly permissions: "Use a dedicated server-side key for the selected merchant and environment, with only the permissions available for the Workflows event-type catalog. Keep the key in host custody. A Workflows key can authorize operations beyond this catalog's metadata read.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Secret API key";
                    readonly secret: true;
                    readonly help: "Create or retrieve the secret key for the selected environment in the Checkout.com Dashboard.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{host}";
                readonly url: "https://api-reference.checkout.com/tag/workflows";
                readonly accepts: readonly [{
                    readonly credential: "secret_api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /workflows/event-types";
                    readonly response_fields: readonly ["0.id", "0.display_name", "0.events"];
                };
                readonly actions: readonly [{
                    readonly name: "list_workflow_event_types";
                    readonly request: "GET /workflows/event-types";
                    readonly summary: "Read the catalog of workflow event sources and event types, including their identifiers, names, and descriptions.";
                    readonly response_media_type: "application/json";
                }];
            };
        };
        readonly sources: {
            readonly hosts: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.checkout.com/hc/en-us/articles/31223173227794-What-is-the-API-s-base-URL", "https://support.checkout.com/hc/en-us/articles/31223852975762-Migrate-to-unique-API-base-URLs"];
                readonly quote: "Your production and sandbox environments have different client_id values.";
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://api-reference.checkout.com/description/authentication", "https://api-reference.checkout.com/v1/swagger.json", "https://support.checkout.com/hc/en-us/articles/14327325708562-Access-API-secret-and-public-keys"];
                readonly quote: "When specifying your secret key, use the format Bearer {{SecretApiKey}}";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://api-reference.checkout.com/tag/workflows", "https://api-reference.checkout.com/v1/swagger.json", "https://api-reference.checkout.com/tag/payment-methods"];
                readonly quote: "Get a list of sources and their events for building new workflows";
            };
            readonly oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://api-reference.checkout.com/description/authentication", "https://api-reference.checkout.com/v1/swagger.json"];
                readonly quote: "https://{prefix}.access.checkout.com/connect/token";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://github.com/checkout/checkout-mcp", "https://mcp.checkout.com/.well-known/oauth-protected-resource", "https://access.mcp.checkout.com/.well-known/oauth-authorization-server/payment-operations-v2", "https://checkout.mcp.sbox.cko.tech/.well-known/oauth-protected-resource", "https://access.mcp.sandbox.checkout.com/.well-known/oauth-authorization-server/payment-operations-v2"];
                readonly quote: "The agent inherits your permissions and nothing more.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.checkout.com/hc/en-us/articles/29686673313426-Verify-a-webhook-was-sent-by-Checkout-com", "https://support.checkout.com/hc/en-us/articles/29686817111954-Webhook-signature-verification-failures", "https://api-reference.checkout.com/tag/workflows"];
                readonly quote: "Webhooks sent by Checkout.com always include a Cko-Signature header.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.checkout_workflow_catalog_owner_receipt";
            readonly detail: "The vendor's Workflows reference requires authentication and documents a 401, plus a top-level array of event-source metadata on success. Source identifiers are catalog labels and do not identify the merchant. A live positive receipt with an owner-issued key remains pending. The separate payment-methods listing is labeled Beta. The published OpenAPI description covers payment and other writes and uses variable merchant servers; it is evidence only.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.checkout_tenant_specific_token_custody";
            readonly detail: "OAuth client credentials exchange on the merchant's separate access host for the matching environment. The Workflows event-type operation documents flow and flow:workflows for OAuth, and also accepts a secret API key. A managed tenant-specific token exchange and permission check remain unqualified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.checkout_dashboard_scope_and_consent";
            readonly detail: "The official production and sandbox servers require Dashboard OAuth and offer payment operations, including operations that can move money, subject to the user's permissions. Both anonymous initialize requests returned 401 without a WWW-Authenticate challenge. Each standard protected-resource document names its matching payment-operations-v2 issuer. Both issuers advertise S256, client metadata documents, dynamic registration, and mcp_full_access. Catalog registration, consent, and a qualified read-restricted tool set remain pending.";
        }, {
            readonly surface: "events";
            readonly needs: "events.checkout_signed_fixture_and_registration";
            readonly detail: "Workflows webhook actions document HMACSHA256 with a configured signing key and Cko-Signature. Checkout.com warns that modifying the raw request body breaks verification. A vendor-signed example with its exact bytes, encoding, and signing key is needed before activation. The credentials for registration and the create, delivery, and removal lifecycle remain unqualified.";
        }];
    };
};
export default _default;
