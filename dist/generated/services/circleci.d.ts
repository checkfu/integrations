declare const _default: {
    readonly format: 1;
    readonly id: "circleci";
    readonly name: "CircleCI";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "circleci.com";
        readonly categories: readonly ["ci-cd"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.circleci.com/v1/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://circleci.com/docs/api/v2/openapi.json";
                readonly document_operations: readonly ["getCurrentUser"];
                readonly base_url: "https://circleci.com";
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Circle-Token";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/v2/me";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly requires: "Organization admin permissions in CircleCI, which are required to add, update or delete a webhook. A project can have up to 5 webhooks.";
                readonly setup: readonly ["In CircleCI open the project, then Project Settings, then Webhooks, and select Add Webhook.", "Enter a name and this as the receiver URL: {events_url}", "Choose certificate validation and select at least one event.", "Type a secret token and copy the same value into the box below. CircleCI treats the token as optional, but without it nothing is signed."];
                readonly subscribe: {
                    readonly credential: "api_token";
                    readonly request: "POST /api/v2/webhook";
                    readonly inputs: readonly [{
                        readonly id: "project_id";
                        readonly label: "Project ID";
                    }, {
                        readonly id: "name";
                        readonly label: "Webhook name";
                    }];
                    readonly body: {
                        readonly name: "{name}";
                        readonly events: "{types}";
                        readonly url: "{events_url}";
                        readonly "verify-tls": true;
                        readonly "signing-secret": "{secret}";
                        readonly scope: {
                            readonly id: "{project_id}";
                            readonly type: "project";
                        };
                    };
                    readonly secret: {
                        readonly generate: true;
                    };
                    readonly id: "{id}";
                    readonly unsubscribe: "DELETE /api/v2/webhook/{subscription_id}";
                    readonly response_callback_url: "url";
                    readonly response_events: "events";
                    readonly response_example: {
                        readonly source: "https://circleci.com/docs/api/v2/#tag/Webhook/operation/createWebhook";
                        readonly request_url: "https://example.com/hooks/circleci";
                        readonly request_events: readonly ["workflow-completed"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://circleci.com/api/v2/webhook";
                            readonly inputs: {
                                readonly project_id: "39723015-b399-4601-9ff6-bd1bfbed8fa8";
                                readonly name: "my-webhook";
                            };
                            readonly secret: "fixture-signing-secret";
                            readonly body: {
                                readonly name: "my-webhook";
                                readonly events: readonly ["workflow-completed"];
                                readonly url: "https://example.com/hooks/circleci";
                                readonly "verify-tls": true;
                                readonly "signing-secret": "fixture-signing-secret";
                                readonly scope: {
                                    readonly id: "39723015-b399-4601-9ff6-bd1bfbed8fa8";
                                    readonly type: "project";
                                };
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://circleci.com/api/v2/webhook/8d75ff3a-2b45-4d6e-9f1b-3c1e6f2a7b90";
                        };
                        readonly body: {
                            readonly id: "8d75ff3a-2b45-4d6e-9f1b-3c1e6f2a7b90";
                            readonly name: "my-webhook";
                            readonly url: "https://example.com/hooks/circleci";
                            readonly verify_tls: true;
                            readonly signing_secret: "********";
                            readonly events: readonly ["workflow-completed"];
                            readonly scope: {
                                readonly id: "39723015-b399-4601-9ff6-bd1bfbed8fa8";
                                readonly type: "project";
                            };
                        };
                    };
                };
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "circleci-signature";
                    readonly header_format: "v1={signature}";
                    readonly header_separator: ",";
                    readonly signed_content: "{body}";
                };
                readonly examples: readonly [{
                    readonly name: "CircleCI workflow event signed with the published Python example";
                    readonly source: "https://circleci.com/docs/guides/integration/outbound-webhooks/#verify-webhook-signatures";
                    readonly at: "2026-12-07T00:00:00Z";
                    readonly secret: "secret";
                    readonly headers: {
                        readonly "circleci-signature": "v0=deprecated, v1=6b5efcd4dbb0a973bfe3f641354cc4a95a08b59aa8ec9741d7b68019ee0b72e0";
                    };
                    readonly body: "{\"id\":\"fixture-workflow-event\",\"type\":\"workflow-completed\",\"happened_at\":\"2026-12-07T00:00:00.000Z\"}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "workflow-completed";
                        readonly id: "fixture-workflow-event";
                        readonly account: null;
                    };
                }];
                readonly event_type: "{body.type}";
                readonly event_id: "{body.id}";
                readonly occurred_at: {
                    readonly value: "{body.happened_at}";
                    readonly unit: "iso";
                };
                readonly types: readonly [{
                    readonly type: "workflow-completed";
                    readonly summary: "A workflow has reached a terminal state.";
                }, {
                    readonly type: "job-completed";
                    readonly summary: "A job has reached a terminal state.";
                }];
            };
        };
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Personal API token";
                readonly permissions: "Everything its owner can do in CircleCI: tokens created manually in the web app grant full read and write permissions. Works on the API and on the hosted MCP server.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal API token";
                    readonly secret: true;
                    readonly help: "In the CircleCI application open User settings, then Personal API Tokens, and select Create New Token. Copy it at once, it cannot be shown again.";
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Webhook secret token";
                readonly permissions: "Proves a delivery came from CircleCI. Grants no access to CircleCI.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Secret token";
                    readonly secret: true;
                    readonly help: "The secret token you typed when adding the webhook in the project's settings. It is optional there, but needed here to check signatures.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://circleci.com/docs/guides/toolkit/managing-api-tokens/", "https://circleci.com/docs/guides/integration/outbound-webhooks/", "https://circleci.com/changelog/hosted-mcp-server-now-available/", "https://mcp.circleci.com/.well-known/oauth-protected-resource"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://circleci.com/changelog/hosted-mcp-server-now-available/", "https://mcp.circleci.com/.well-known/oauth-protected-resource", "https://circleci.com/docs/guides/toolkit/connecting-to-the-circleci-mcp-server/"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://circleci.com/docs/api/v2/", "https://circleci.com/docs/api/v2/openapi.json"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://circleci.com/docs/guides/integration/outbound-webhooks/", "https://circleci.com/docs/reference/outbound-webhooks-reference/", "https://circleci.com/docs/api/v2/openapi.json"];
            };
        };
    };
};
export default _default;
