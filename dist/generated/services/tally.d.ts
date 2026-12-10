declare const _default: {
    readonly format: 1;
    readonly id: "tally";
    readonly name: "Tally";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "tally.so";
        readonly categories: readonly ["forms"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://api.tally.so/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }, {
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://developers.tally.so/api-reference/openapi.json";
                readonly document_operations: readonly ["get_users_me"];
                readonly base_url: "https://api.tally.so";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /users/me";
                    readonly account: "{fullName}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly setup: readonly ["Publish the form, open its Integrations tab, and choose Connect for Webhooks.", "Endpoint URL: {events_url}", "Turn on the signing secret option and enter the signing secret, then save."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "Tally-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly examples: readonly [{
                    readonly name: "Tally form response signed with the published Node example";
                    readonly source: "https://tally.so/help/webhooks";
                    readonly at: "2026-12-07T00:00:00Z";
                    readonly secret: "fixture-tally-secret";
                    readonly headers: {
                        readonly "Tally-Signature": "h5B7ifR3bsk2tiaq1N1AHpX/9Y2qQ4FzXtqc0f39CBw=";
                    };
                    readonly body: "{\"eventId\":\"a4cb511e-d513-4fa5-baee-b815d718dfd1\",\"eventType\":\"FORM_RESPONSE\",\"createdAt\":\"2026-12-07T00:00:00.000Z\",\"data\":{\"responseId\":\"fixture-response\",\"formId\":\"fixture-form\",\"fields\":[]}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "FORM_RESPONSE";
                        readonly id: "a4cb511e-d513-4fa5-baee-b815d718dfd1";
                        readonly account: null;
                    };
                }];
                readonly event_type: "{body.eventType}";
                readonly event_id: "{body.eventId}";
                readonly occurred_at: {
                    readonly value: "{body.createdAt}";
                    readonly unit: "iso";
                };
                readonly subscribe: {
                    readonly credential: "api_key";
                    readonly request: "POST /webhooks";
                    readonly inputs: readonly [{
                        readonly id: "form_id";
                        readonly label: "Form ID";
                        readonly help: "The ID of the form to send responses from.";
                    }];
                    readonly body: {
                        readonly formId: "{form_id}";
                        readonly url: "{events_url}";
                        readonly eventTypes: "{types}";
                        readonly signingSecret: "{secret}";
                    };
                    readonly secret: {
                        readonly generate: true;
                    };
                    readonly id: "{id}";
                    readonly unsubscribe: "DELETE /webhooks/{subscription_id}";
                    readonly response_callback_url: "url";
                    readonly response_events: "eventTypes";
                    readonly response_example: {
                        readonly source: "https://developers.tally.so/api-reference/endpoint/webhooks/post.md";
                        readonly request_url: "https://example.com/hooks/tally";
                        readonly request_events: readonly ["FORM_RESPONSE"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.tally.so/webhooks";
                            readonly inputs: {
                                readonly form_id: "abc123";
                            };
                            readonly secret: "fixture-signing-secret";
                            readonly body: {
                                readonly formId: "abc123";
                                readonly url: "https://example.com/hooks/tally";
                                readonly eventTypes: readonly ["FORM_RESPONSE"];
                                readonly signingSecret: "fixture-signing-secret";
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.tally.so/webhooks/fixture-hook";
                        };
                        readonly body: {
                            readonly id: "fixture-hook";
                            readonly url: "https://example.com/hooks/tally";
                            readonly eventTypes: readonly ["FORM_RESPONSE"];
                            readonly isEnabled: true;
                            readonly createdAt: "2026-12-07T00:00:00.000Z";
                        };
                    };
                };
                readonly types: readonly [{
                    readonly type: "FORM_RESPONSE";
                    readonly summary: "A new form submission.";
                }];
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Tally";
                readonly permissions: "What the signed-in person can see and do in Tally through the MCP server. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://api.tally.so/mcp";
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "API key";
                readonly permissions: "Everything the key's owner can do in Tally. A key is created in the context of the owner's own user.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly placeholder: "tly-...";
                    readonly help: "Create one in Tally under Settings, then API keys (tally.so/settings/api-keys). It is shown once.";
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Webhook signing secret";
                readonly permissions: "Proves an event came from Tally. Grants no access to Tally.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly help: "Any long random text. Enter the same value as the signing secret of the webhook in Tally.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://tally.so/help/press-kit", "https://tally.so/llms.txt", "https://developers.tally.so/api-reference/introduction.md"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.tally.so/api-reference/mcp.md"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.tally.so/api-reference/introduction.md", "https://developers.tally.so/api-reference/api-keys.md", "https://developers.tally.so/api-reference/endpoint/users/me/get.md", "https://developers.tally.so/api-reference/openapi.json"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.tally.so/api-reference/api-keys.md", "https://tally.so/help/webhooks"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://tally.so/help/webhooks", "https://developers.tally.so/api-reference/endpoint/webhooks/post.md", "https://developers.tally.so/api-reference/endpoint/webhooks/delete.md"];
            };
        };
    };
};
export default _default;
