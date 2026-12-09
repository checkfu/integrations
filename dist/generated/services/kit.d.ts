declare const _default: {
    readonly format: 1;
    readonly id: "kit";
    readonly name: "Kit";
    readonly reference: {
        readonly domain: "kit.com";
        readonly categories: readonly ["email", "marketing"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Kit V4 API key";
                readonly permissions: "Grants access to your own Kit account for personal automation or testing. Kit requires app OAuth for public integrations.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "V4 API key";
                    readonly secret: true;
                    readonly help: "Open Developer Settings in Kit, add a key under V4 Keys, and copy it when shown.";
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Kit";
                readonly permissions: "Reads and changes account data within the signed-in Kit user's permissions. Kit documents tool execution on Creator and Pro plans.";
                readonly discover: "https://app.kit.com/mcp";
                readonly registration: "dynamic";
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Kit webhook endpoint signing secret";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Endpoint signing secret";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.kit.com";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-Kit-Api-Key";
                        readonly value: "{key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v4/account";
                    readonly account: "{account.id}";
                };
                readonly actions: readonly [{
                    readonly name: "list_tags";
                    readonly request: "GET /v4/tags?per_page=5";
                    readonly summary: "List up to five tags in the connected Kit account.";
                }];
            };
            readonly mcp: {
                readonly url: "https://app.kit.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-Kit-Signature";
                    readonly header_format: "t={timestamp},v1={signature}";
                    readonly signed_content: "{timestamp}.{body}";
                    readonly timestamp: {
                        readonly unit: "s";
                        readonly tolerance_seconds: 300;
                    };
                };
                readonly batch: "body.events";
                readonly event_type: "{event.type}";
                readonly event_id: "{event.id}";
                readonly occurred_at: {
                    readonly value: "{event.created}";
                    readonly unit: "iso";
                };
                readonly types: readonly [{
                    readonly type: "subscriber.created";
                    readonly summary: "A subscriber was added to the account.";
                }, {
                    readonly type: "subscriber.activated";
                    readonly summary: "A subscriber became active.";
                }, {
                    readonly type: "tag.created";
                    readonly summary: "A tag was created in the account.";
                }];
                readonly subscribe: {
                    readonly credential: "api_key";
                    readonly request: "POST /v4/webhook_endpoints";
                    readonly body: {
                        readonly url: "{events_url}";
                        readonly events: "{types}";
                    };
                    readonly secret: {
                        readonly from_response: "{webhook_endpoint.secret}";
                    };
                    readonly id: "{webhook_endpoint.id}";
                    readonly unsubscribe: "DELETE /v4/webhook_endpoints/{subscription_id}";
                    readonly response_callback_url: "webhook_endpoint.url";
                    readonly response_events: "webhook_endpoint.events";
                    readonly expect: {
                        readonly "webhook_endpoint.status": "active";
                    };
                    readonly response_example: {
                        readonly source: "https://developers.kit.com/api-reference/webhooks/create-a-webhook-endpoint";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["subscriber.created"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.kit.com/v4/webhook_endpoints";
                            readonly body: {
                                readonly url: "https://example.com/webhooks";
                                readonly events: readonly ["subscriber.created"];
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.kit.com/v4/webhook_endpoints/5";
                        };
                        readonly body: {
                            readonly webhook_endpoint: {
                                readonly id: 5;
                                readonly url: "https://example.com/webhooks";
                                readonly events: readonly ["subscriber.created"];
                                readonly status: "active";
                                readonly secret: "whsec_ZXhhbXBsZS1zaWduaW5nLWtleQ==";
                            };
                        };
                    };
                };
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.kit.com/api-reference/authentication", "https://help.kit.com/en/articles/9902901-kit-api-overview"];
                readonly quote: "Send an API key only in the X-Kit-Api-Key header.";
            };
            readonly rest_oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.kit.com/api-reference/oauth-refresh-token-flow"];
                readonly quote: "https://api.kit.com/v4/oauth/token";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.kit.com/api-reference/accounts/get-current-account", "https://developers.kit.com/api-reference/tags/list-tags", "https://developers.kit.com/api-reference/v4.json"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.kit.com/mcp/kit-mcp", "https://help.kit.com/en/articles/14827557-how-to-connect-the-ai-connectors-to-your-ai-tools", "https://app.kit.com/.well-known/oauth-protected-resource/mcp", "https://api.kit.com/.well-known/oauth-authorization-server"];
                readonly quote: "https://app.kit.com/oauth/token";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.kit.com/webhooks/overview", "https://developers.kit.com/webhooks/delivery-format", "https://developers.kit.com/webhooks/event-types", "https://developers.kit.com/webhooks/verifying-signatures"];
                readonly quote: "Kit sends an X-Kit-Signature header with a timestamp and one or more signatures";
            };
            readonly webhook_signature: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.kit.com/webhooks/verifying-signatures"];
                readonly quote: "HMAC-SHA256 of the string \"{t}.{raw_body}\"";
            };
            readonly webhook_lifecycle: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.kit.com/webhooks/getting-started", "https://developers.kit.com/api-reference/webhooks/create-a-webhook-endpoint", "https://developers.kit.com/api-reference/webhooks/delete-a-webhook-endpoint", "https://developers.kit.com/api-reference/webhooks/rotate-a-webhook-endpoint-secret"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.openapi_operation_selection";
            readonly detail: "Kit publishes V4 OpenAPI 3.0.3. The host importer accepts an explicit account and tags selection, but the complete document exceeds its compiled size limit. The catalog provides the bounded REST requests directly.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.json_token_exchange";
            readonly detail: "Kit App Store integrations need app OAuth with a JSON token exchange. The API setup here uses a personal V4 key, and Kit MCP uses separate public OAuth discovery.";
        }, {
            readonly surface: "events";
            readonly needs: "events.vendor_signed_fixture";
            readonly detail: "The signing guide publishes a shortened signature and code examples. Delivery verification and automatic registration await raw delivery bytes with a complete Kit signature and known key. The old /v4/webhooks routes belong to the previous-generation webhook API.";
        }, {
            readonly surface: "events";
            readonly needs: "events.batched_delivery";
            readonly detail: "The endpoint sends an events array with stable per-event IDs and reuses a separate delivery ID on retry. Handling batches and overlapping signing keys during rotation remains to be qualified.";
        }];
    };
};
export default _default;
