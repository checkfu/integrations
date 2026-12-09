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
                readonly document_base_url: "https://api.withpersona.com/api/v1";
                readonly document_operations: readonly ["retrieve_an_account_type"];
                readonly base_url: "https://api.withpersona.com";
                readonly headers: {
                    readonly "Persona-Version": "2026-09-29";
                    readonly "Key-Inflection": "kebab";
                };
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
                readonly types: readonly [{
                    readonly type: "account.created";
                    readonly summary: "An account is created.";
                }, {
                    readonly type: "verification.created";
                    readonly summary: "A verification is created.";
                }];
                readonly subscribe: {
                    readonly credential: "api_key";
                    readonly api_headers: readonly ["Persona-Version", "Key-Inflection"];
                    readonly request: "POST /api/v1/webhooks";
                    readonly require_events: true;
                    readonly inputs: readonly [{
                        readonly id: "name";
                        readonly label: "Webhook name";
                    }];
                    readonly body: {
                        readonly data: {
                            readonly attributes: {
                                readonly name: "{name}";
                                readonly url: "{events_url}";
                                readonly "enabled-events": "{types}";
                            };
                        };
                    };
                    readonly id: "{data.id}";
                    readonly response_callback_url: "data.attributes.url";
                    readonly response_events: "data.attributes.enabled-events";
                    readonly secret: {
                        readonly from_response: "{data.attributes.secrets.0.value}";
                    };
                    readonly activate: {
                        readonly request: "POST /api/v1/webhooks/{subscription_id}/enable";
                        readonly create_expect: {
                            readonly "data.attributes.status": "disabled";
                        };
                        readonly response_id: "data.id";
                        readonly response_callback_url: "data.attributes.url";
                        readonly expect: {
                            readonly "data.attributes.status": "enabled";
                        };
                    };
                    readonly unsubscribe: "POST /api/v1/webhooks/{subscription_id}/archive";
                    readonly unsubscribe_response_id: "data.id";
                    readonly unsubscribe_expect: {
                        readonly "data.attributes.status": "archived";
                    };
                    readonly response_example: {
                        readonly source: "https://docs.withpersona.com/api-reference/webhooks/create-a-webhook";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["account.created", "verification.created"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.withpersona.com/api/v1/webhooks";
                            readonly headers: {
                                readonly "Persona-Version": "2026-09-29";
                                readonly "Key-Inflection": "kebab";
                            };
                            readonly inputs: {
                                readonly name: "Account and verification events";
                            };
                            readonly body: {
                                readonly data: {
                                    readonly attributes: {
                                        readonly name: "Account and verification events";
                                        readonly url: "https://example.com/webhooks";
                                        readonly "enabled-events": readonly ["account.created", "verification.created"];
                                    };
                                };
                            };
                        };
                        readonly body: {
                            readonly data: {
                                readonly id: "wbh_fixture";
                                readonly type: "webhook";
                                readonly attributes: {
                                    readonly status: "disabled";
                                    readonly url: "https://example.com/webhooks";
                                    readonly "enabled-events": readonly ["account.created", "verification.created"];
                                    readonly secrets: readonly [{
                                        readonly value: "fixture-signing-key";
                                        readonly "expires-at": null;
                                    }];
                                };
                            };
                        };
                        readonly activation: {
                            readonly source: "https://docs.withpersona.com/api-reference/webhooks/enable-a-webhook";
                            readonly request: {
                                readonly method: "POST";
                                readonly url: "https://api.withpersona.com/api/v1/webhooks/wbh_fixture/enable";
                                readonly headers: {
                                    readonly "Persona-Version": "2026-09-29";
                                    readonly "Key-Inflection": "kebab";
                                };
                            };
                            readonly body: {
                                readonly data: {
                                    readonly id: "wbh_fixture";
                                    readonly type: "webhook";
                                    readonly attributes: {
                                        readonly status: "enabled";
                                        readonly url: "https://example.com/webhooks";
                                    };
                                };
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "POST";
                            readonly url: "https://api.withpersona.com/api/v1/webhooks/wbh_fixture/archive";
                            readonly headers: {
                                readonly "Persona-Version": "2026-09-29";
                                readonly "Key-Inflection": "kebab";
                            };
                        };
                        readonly cleanup_response: {
                            readonly source: "https://docs.withpersona.com/api-reference/webhooks/archive-a-webhook";
                            readonly status: 200;
                            readonly body: {
                                readonly data: {
                                    readonly id: "wbh_fixture";
                                    readonly type: "webhook";
                                    readonly attributes: {
                                        readonly status: "archived";
                                    };
                                };
                            };
                        };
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
                readonly read: "2026-12-09";
                readonly from: readonly ["https://raw.githubusercontent.com/persona-id/persona-openapi/main/2026-09-29/openapi-bundled.yaml", "https://docs.withpersona.com/api-reference/api-keys/list-all-api-keys", "https://docs.withpersona.com/2026-09-29/api-reference/account-types/retrieve-an-account-type"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.withpersona.com/webhooks", "https://docs.withpersona.com/webhooks-best-practices", "https://docs.withpersona.com/events", "https://docs.withpersona.com/api-reference/webhooks/create-a-webhook", "https://docs.withpersona.com/api-reference/webhooks/create-a-webhook.md", "https://docs.withpersona.com/api-reference/webhooks/enable-a-webhook.md", "https://docs.withpersona.com/api-reference/webhooks/archive-a-webhook.md"];
            };
        };
    };
};
export default _default;
