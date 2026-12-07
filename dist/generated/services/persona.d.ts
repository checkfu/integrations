declare const _default: {
    readonly format: 1;
    readonly id: "persona";
    readonly name: "Persona";
    readonly reference: {
        readonly domain: "withpersona.com";
        readonly categories: readonly ["identity-verification"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://docs.withpersona.com/_mcp/server";
                readonly registration: "client_id_document";
                readonly accepts: readonly [];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/persona-id/persona-openapi/main/2026-09-29/openapi-bundled.yaml";
                readonly base_url: "https://api.withpersona.com";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/v1/api-keys";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly setup: readonly ["In the Persona Dashboard, open Integration, Webhooks (withpersona.com/dashboard/webhooks), and create a webhook.", "Enter this as the URL: {events_url}, choose the events to send, and enable the webhook.", "Copy the webhook's secret into the box below."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "Persona-Signature";
                    readonly header_format: "t={timestamp},v1={signature}";
                    readonly header_sets: " ";
                    readonly signed_content: "{timestamp}.{body}";
                    readonly timestamp: {
                        readonly unit: "s";
                        readonly tolerance_seconds: "host";
                    };
                };
                readonly event_type: "{body.data.attributes.name}";
                readonly event_id: "{body.data.id}";
                readonly subscribe: {
                    readonly credential: "api_key";
                    readonly secret: {
                        readonly from_response: "{data.attributes.secrets.0.value}";
                    };
                };
            };
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Persona API key";
                readonly permissions: "The permissions the key was given when it was created; the API reference lists a 403 response for a request the key may not make. Creating a webhook, reading verifications and other resources are all subject to them.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "In the Persona Dashboard, create an API key and copy it. Persona's authentication page says the key is sent as an HTTP Bearer token.";
                }];
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Webhook secret";
                readonly permissions: "Proves a webhook request came from Persona. Grants no access to the account.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook secret";
                    readonly secret: true;
                    readonly help: "Found in the Webhooks section of the Persona Dashboard, on the webhook you created.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://withpersona.com/", "https://docs.withpersona.com/getting-started.md", "https://docs.withpersona.com/api-introduction", "https://withpersona.com/legal/terms-of-use"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.withpersona.com/authentication"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.withpersona.com/_mcp/server"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://raw.githubusercontent.com/persona-id/persona-openapi/main/2026-09-29/openapi-bundled.yaml", "https://docs.withpersona.com/api-reference/api-keys/list-all-api-keys"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.withpersona.com/webhooks", "https://docs.withpersona.com/webhooks-best-practices", "https://docs.withpersona.com/events", "https://docs.withpersona.com/api-reference/webhooks/create-a-webhook", "https://docs.withpersona.com/api-reference/webhooks/create-a-webhook.md", "https://docs.withpersona.com/api-reference/webhooks/enable-a-webhook.md", "https://docs.withpersona.com/api-reference/webhooks/archive-a-webhook.md"];
            };
        };
    };
};
export default _default;
