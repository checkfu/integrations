declare const _default: {
    readonly format: 1;
    readonly id: "mux";
    readonly name: "Mux";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "mux.com";
        readonly categories: readonly ["video"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.mux.com";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{token_id}";
                            readonly password: "{token_secret}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /system/v1/whoami";
                    readonly account: "{data.organization_name}";
                };
                readonly actions: readonly [{
                    readonly name: "whoami";
                    readonly request: "GET /system/v1/whoami";
                    readonly summary: "Retrieve information about the current access token, including its organization and environment.";
                }, {
                    readonly name: "list_webhooks";
                    readonly request: "GET /system/v1/webhooks";
                    readonly summary: "List the webhooks of the environment.";
                }, {
                    readonly name: "create_webhook";
                    readonly request: "POST /system/v1/webhooks";
                    readonly summary: "Create a webhook with an address. Needs System write permission; the signing_secret is returned only in this answer.";
                    readonly input: {
                        readonly address: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The URL where Mux should send webhook notifications. Must be unique among the environment's webhooks.";
                        };
                    };
                }, {
                    readonly name: "get_webhook";
                    readonly request: "GET /system/v1/webhooks/{WEBHOOK_ID}";
                    readonly summary: "Retrieve a webhook.";
                }, {
                    readonly name: "update_webhook";
                    readonly request: "PATCH /system/v1/webhooks/{WEBHOOK_ID}";
                    readonly summary: "Update a webhook.";
                    readonly input: {
                        readonly address: {
                            readonly type: "string";
                            readonly description: "The URL where Mux should send webhook notifications. Must be unique among the environment's webhooks.";
                        };
                        readonly enabled: {
                            readonly type: "boolean";
                            readonly description: "Whether Mux attempts to deliver notifications to this webhook.";
                        };
                    };
                }, {
                    readonly name: "delete_webhook";
                    readonly request: "DELETE /system/v1/webhooks/{WEBHOOK_ID}";
                    readonly summary: "Delete a webhook.";
                    readonly input: {};
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly requires: "A Mux environment; webhooks are scoped per environment, so one set up in an environment fires only for it.";
                readonly setup: readonly ["In the Mux Dashboard, open Settings, Webhooks (dashboard.mux.com/settings/webhooks), in the environment whose events you want.", "Enter this as the webhook URL: {events_url}", "Copy the webhook's signing secret into the box below."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "Mux-Signature";
                    readonly header_format: "t={timestamp},v1={signature}";
                    readonly signed_content: "{timestamp}.{body}";
                    readonly timestamp: {
                        readonly unit: "s";
                        readonly tolerance_seconds: "host";
                    };
                };
                readonly event_type: "{body.type}";
                readonly event_id: "{body.id}";
                readonly occurred_at: {
                    readonly value: "{body.created_at}";
                    readonly unit: "iso";
                };
                readonly event_account: "{body.environment.id}";
                readonly examples: readonly [{
                    readonly name: "Asset ready event signed by the documented timestamp format";
                    readonly source: "https://www.mux.com/docs/core/verify-webhook-signatures";
                    readonly at: "2026-12-08T03:00:00Z";
                    readonly secret: "fixture-mux-signing-secret";
                    readonly headers: {
                        readonly "Mux-Signature": "t=1796698800,v1=282f499b32c01f689d526e36c7c3d394763b2cb298f46ca2dc17286dd30b89ca";
                    };
                    readonly body: "{\"type\":\"video.asset.ready\",\"id\":\"fixture-mux-event\",\"created_at\":\"2026-12-08T03:00:00Z\",\"object\":{\"type\":\"asset\",\"id\":\"assetFixture\"},\"environment\":{\"name\":\"Fixture environment\",\"id\":\"environmentFixture\"},\"data\":{\"id\":\"assetFixture\",\"status\":\"ready\"}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "video.asset.ready";
                        readonly id: "fixture-mux-event";
                        readonly account: "environmentFixture";
                    };
                }];
                readonly subscribe: {
                    readonly credential: "access_token";
                    readonly request: "POST /system/v1/webhooks";
                    readonly body: {
                        readonly address: "{events_url}";
                    };
                    readonly secret: {
                        readonly from_response: "{data.signing_secret}";
                    };
                    readonly id: "{data.id}";
                    readonly unsubscribe: "DELETE /system/v1/webhooks/{subscription_id}";
                    readonly expect: {
                        readonly "data.enabled": true;
                    };
                    readonly response_callback_url: "data.address";
                    readonly response_example: {
                        readonly source: "https://www.mux.com/docs/api-reference/system/webhooks/create-webhook";
                        readonly request_url: "https://checks.example.com/received";
                        readonly request_events: readonly [];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.mux.com/system/v1/webhooks";
                            readonly body: {
                                readonly address: "https://checks.example.com/received";
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.mux.com/system/v1/webhooks/fixture-mux-hook";
                        };
                        readonly body: {
                            readonly data: {
                                readonly id: "fixture-mux-hook";
                                readonly address: "https://checks.example.com/received";
                                readonly enabled: true;
                                readonly signing_secret: "fixture-signing-secret";
                            };
                        };
                    };
                };
            };
        };
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Mux access token";
                readonly permissions: "Whatever permissions were chosen for the token when it was created, within one environment (Video, Data, System, and read or write on each). Webhooks need System permissions.";
                readonly two_secrets: {
                    readonly fields: readonly ["token_id", "token_secret"];
                    readonly reason: "Mux authenticates API requests with HTTP Basic, the access token ID as the username and the access token secret key as the password.";
                    readonly join: "basic_pair";
                };
                readonly fields: readonly [{
                    readonly id: "token_id";
                    readonly label: "Access token ID";
                    readonly secret: true;
                    readonly help: "Created under Settings, API Access Tokens in the Mux Dashboard, for the environment you want. The secret key is shown only when the token is created.";
                }, {
                    readonly id: "token_secret";
                    readonly label: "Access token secret key";
                    readonly secret: true;
                    readonly help: "Shown once when the access token is created. Creating or deleting a webhook through the API needs a token with System write permission.";
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Webhook signing secret";
                readonly permissions: "Proves an event came from Mux. Grants no access to Mux.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly help: "Shown on the webhook's page in the Mux Dashboard webhook settings. A webhook created through the API returns it once, in the create response. Each webhook has its own.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.mux.com", "https://www.mux.com/llms.txt", "https://www.mux.com/terms"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.mux.com/docs/core/make-api-requests", "https://www.mux.com/docs/core/verify-webhook-signatures", "https://www.mux.com/docs/core/manage-webhooks", "https://www.mux.com/docs/api-reference/system/webhooks/create-webhook", "https://www.mux.com/docs/api-reference/system/webhooks/delete-webhook"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.mux.com/docs/core/make-api-requests", "https://www.mux.com/docs/api-reference/system.txt", "https://www.mux.com/docs/api-reference/system/webhooks/create-webhook", "https://www.mux.com/docs/api-reference/system/utilities/get-whoami"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly quote: "Mux generates signatures using HMAC with SHA-256.";
                readonly from: readonly ["https://www.mux.com/docs/core/verify-webhook-signatures", "https://www.mux.com/docs/core/listen-for-webhooks.md", "https://www.mux.com/docs/core/manage-webhooks", "https://www.mux.com/docs/api-reference/system/webhooks/create-webhook", "https://www.mux.com/docs/api-reference/system/webhooks/delete-webhook", "https://www.mux.com/docs/webhook-reference"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.mux_scoped_delivery";
            readonly detail: "Verify live delivery and retry with an owner environment. Managed setup also needs to match the signed environment with the environment authorized by the registration token.";
        }];
    };
};
export default _default;
