declare const _default: {
    readonly format: 1;
    readonly id: "paddle";
    readonly name: "Paddle";
    readonly surfaces: {
        readonly webhook: {
            readonly protocol: "paddle-hmac";
            readonly setup: "import";
            readonly secretPrefixes: readonly ["pdl_ntfset_"];
        };
    };
    readonly reference: {
        readonly domain: "paddle.com";
        readonly categories: readonly ["payments"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.paddle.com/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/PaddleHQ/paddle-openapi/main/v1/openapi.yaml";
                readonly document_operations: readonly ["get_api_root"];
                readonly base_url: "https://api.paddle.com";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /";
                    readonly account: "{data.caller.account.name}";
                };
                readonly refused: readonly [{
                    readonly status: 403;
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly requires: "Access to Paddle > Events > Notifications for the account that sends the events.";
                readonly setup: readonly ["In Paddle, go to Events > Notifications and click New destination.", "Enter a description, choose the notification type webhook endpoint (URL), and set the API version and usage type.", "Enter this as the URL: {events_url}", "Choose the events you want to receive; only the events you check are sent.", "Click Save destination.", "Paddle's page documents the destination's secret key only in the API response that creates it (endpoint_secret_key, beginning pdl_ntfset_). Copy it into the box below."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "Paddle-Signature";
                    readonly header_format: "ts={timestamp};h1={signature}";
                    readonly header_separator: ";";
                    readonly signed_content: "{timestamp}:{body}";
                    readonly timestamp: {
                        readonly unit: "s";
                        readonly tolerance_seconds: 5;
                    };
                };
                readonly event_type: "{body.event_type}";
                readonly event_id: "{body.event_id}";
                readonly field_formats: {
                    readonly id: "opaque_id";
                };
                readonly occurred_at: {
                    readonly value: "{body.occurred_at}";
                    readonly unit: "iso";
                };
                readonly subscribe: {
                    readonly credential: "api_key";
                    readonly request: "POST /notification-settings";
                    readonly body: {
                        readonly description: "Agent events";
                        readonly type: "url";
                        readonly destination: "{events_url}";
                        readonly subscribed_events: "{types}";
                    };
                    readonly secret: {
                        readonly from_response: "{data.endpoint_secret_key}";
                    };
                    readonly id: "{data.id}";
                    readonly unsubscribe: "DELETE /notification-settings/{subscription_id}";
                    readonly expect: {
                        readonly "data.active": true;
                        readonly "data.type": "url";
                    };
                    readonly event_types: readonly ["address.created", "address.imported", "address.updated", "adjustment.created", "adjustment.updated", "api_key_exposure.created", "api_key.created", "api_key.expired", "api_key.expiring", "api_key.revoked", "api_key.updated", "business.created", "business.imported", "business.updated", "client_token.created", "client_token.revoked", "client_token.updated", "customer.created", "customer.imported", "customer.updated", "discount_group.created", "discount_group.updated", "discount.created", "discount.imported", "discount.updated", "payment_method.deleted", "payment_method.saved", "payout.created", "payout.paid", "price.created", "price.imported", "price.updated", "product.created", "product.imported", "product.updated", "report.created", "report.updated", "subscription.activated", "subscription.canceled", "subscription.created", "subscription.imported", "subscription.past_due", "subscription.paused", "subscription.resumed", "subscription.trialing", "subscription.updated", "transaction.billed", "transaction.canceled", "transaction.completed", "transaction.created", "transaction.paid", "transaction.past_due", "transaction.payment_failed", "transaction.ready", "transaction.revised", "transaction.updated"];
                    readonly response_callback_url: "data.destination";
                    readonly response_events: "data.subscribed_events";
                    readonly response_events_format: {
                        readonly item_field: "name";
                    };
                    readonly response_example: {
                        readonly source: "https://developer.paddle.com/api-reference/notification-settings/create-notification-setting/";
                        readonly request_url: "https://checks.example.com/received";
                        readonly request_events: readonly ["transaction.completed"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.paddle.com/notification-settings";
                            readonly body: {
                                readonly description: "Agent events";
                                readonly type: "url";
                                readonly destination: "https://checks.example.com/received";
                                readonly subscribed_events: readonly ["transaction.completed"];
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.paddle.com/notification-settings/ntfset_0123456789abcdefghijklmnop";
                        };
                        readonly body: {
                            readonly data: {
                                readonly id: "ntfset_0123456789abcdefghijklmnop";
                                readonly type: "url";
                                readonly destination: "https://checks.example.com/received";
                                readonly active: true;
                                readonly include_sensitive_fields: false;
                                readonly subscribed_events: readonly [{
                                    readonly name: "transaction.completed";
                                    readonly group: "Transaction";
                                    readonly available_versions: readonly [1];
                                }];
                                readonly endpoint_secret_key: "pdl_ntfset_fixture-signing-secret";
                            };
                        };
                    };
                };
                readonly types: readonly [{
                    readonly type: "address.created";
                    readonly summary: "Occurs when an address is created.";
                }, {
                    readonly type: "address.imported";
                    readonly summary: "Occurs when an address is imported.";
                }, {
                    readonly type: "address.updated";
                    readonly summary: "Occurs when an address is updated.";
                }, {
                    readonly type: "adjustment.created";
                    readonly summary: "Occurs when an adjustment is created.";
                }, {
                    readonly type: "adjustment.updated";
                    readonly summary: "Occurs when an adjustment is updated.";
                }, {
                    readonly type: "api_key_exposure.created";
                    readonly summary: "Occurs when an API key has been exposed.";
                }, {
                    readonly type: "api_key_rotation.created";
                    readonly summary: "Occurs when an API key is rotated.";
                }, {
                    readonly type: "api_key_rotation.updated";
                    readonly summary: "Occurs when an API key rotation's status changes.";
                }, {
                    readonly type: "api_key.created";
                    readonly summary: "Occurs when an API key is created.";
                }, {
                    readonly type: "api_key.expired";
                    readonly summary: "Occurs when an API key has expired.";
                }, {
                    readonly type: "api_key.expiring";
                    readonly summary: "Occurs when an API key expires in 7 days.";
                }, {
                    readonly type: "api_key.revoked";
                    readonly summary: "Occurs when an API key has been revoked.";
                }, {
                    readonly type: "api_key.updated";
                    readonly summary: "Occurs when an API key is updated.";
                }, {
                    readonly type: "business.created";
                    readonly summary: "Occurs when a business is created.";
                }, {
                    readonly type: "business.imported";
                    readonly summary: "Occurs when a business is imported.";
                }, {
                    readonly type: "business.updated";
                    readonly summary: "Occurs when a business is updated.";
                }, {
                    readonly type: "client_token.created";
                    readonly summary: "Occurs when a client-side token is created.";
                }, {
                    readonly type: "client_token.revoked";
                    readonly summary: "Occurs when a client-side token is revoked.";
                }, {
                    readonly type: "client_token.updated";
                    readonly summary: "Occurs when a client-side token is updated.";
                }, {
                    readonly type: "customer.created";
                    readonly summary: "Occurs when a customer is created.";
                }, {
                    readonly type: "customer.imported";
                    readonly summary: "Occurs when a customer is imported.";
                }, {
                    readonly type: "customer.updated";
                    readonly summary: "Occurs when a customer is updated.";
                }, {
                    readonly type: "discount_group.created";
                    readonly summary: "Occurs when a discount group is created.";
                }, {
                    readonly type: "discount_group.updated";
                    readonly summary: "Occurs when a discount group is updated.";
                }, {
                    readonly type: "discount.created";
                    readonly summary: "Occurs when a discount is created.";
                }, {
                    readonly type: "discount.imported";
                    readonly summary: "Occurs when a discount is imported.";
                }, {
                    readonly type: "discount.updated";
                    readonly summary: "Occurs when a discount is updated.";
                }, {
                    readonly type: "meter.created";
                    readonly summary: "Occurs when a meter is created.";
                }, {
                    readonly type: "meter.updated";
                    readonly summary: "Occurs when a meter is updated.";
                }, {
                    readonly type: "payment_method.deleted";
                    readonly summary: "Occurs when a payment method is deleted.";
                }, {
                    readonly type: "payment_method.saved";
                    readonly summary: "Occurs when a payment method is saved.";
                }, {
                    readonly type: "payout.created";
                    readonly summary: "Occurs when a payout is initiated by Paddle.";
                }, {
                    readonly type: "payout.paid";
                    readonly summary: "Occurs when a payout is paid.";
                }, {
                    readonly type: "price.created";
                    readonly summary: "Occurs when a price is created.";
                }, {
                    readonly type: "price.imported";
                    readonly summary: "Occurs when a price is imported.";
                }, {
                    readonly type: "price.updated";
                    readonly summary: "Occurs when a price is updated.";
                }, {
                    readonly type: "product.created";
                    readonly summary: "Occurs when a product is created.";
                }, {
                    readonly type: "product.imported";
                    readonly summary: "Occurs when a product is imported.";
                }, {
                    readonly type: "product.updated";
                    readonly summary: "Occurs when a product is updated.";
                }, {
                    readonly type: "report.created";
                    readonly summary: "Occurs when a report is created.";
                }, {
                    readonly type: "report.updated";
                    readonly summary: "Occurs when a report is updated.";
                }, {
                    readonly type: "subscription.activated";
                    readonly summary: "Occurs when a subscription becomes active.";
                }, {
                    readonly type: "subscription.canceled";
                    readonly summary: "Occurs when a subscription is canceled.";
                }, {
                    readonly type: "subscription.created";
                    readonly summary: "Occurs when a subscription is created.";
                }, {
                    readonly type: "subscription.imported";
                    readonly summary: "Occurs when a subscription is imported.";
                }, {
                    readonly type: "subscription.past_due";
                    readonly summary: "Occurs when a subscription has an unpaid transaction. Its `status` changes to `past_due`.";
                }, {
                    readonly type: "subscription.paused";
                    readonly summary: "Occurs when a subscription is paused.";
                }, {
                    readonly type: "subscription.resumed";
                    readonly summary: "Occurs when a subscription is resumed after being paused.";
                }, {
                    readonly type: "subscription.trialing";
                    readonly summary: "Occurs when a subscription enters trial period.";
                }, {
                    readonly type: "subscription.updated";
                    readonly summary: "Occurs when a subscription is updated.";
                }, {
                    readonly type: "transaction.billed";
                    readonly summary: "Occurs when a transaction is billed. Its `status` field changes to `billed` and `billed_at` is populated.";
                }, {
                    readonly type: "transaction.canceled";
                    readonly summary: "Occurs when a transaction is canceled. Its `status` field changes to `canceled`.";
                }, {
                    readonly type: "transaction.completed";
                    readonly summary: "Occurs when a transaction is completed. Its status field changes to `completed`.";
                }, {
                    readonly type: "transaction.created";
                    readonly summary: "Occurs when a transaction is created.";
                }, {
                    readonly type: "transaction.paid";
                    readonly summary: "Occurs when a transaction is paid. Its status field changes to `paid`.";
                }, {
                    readonly type: "transaction.past_due";
                    readonly summary: "Occurs when a transaction becomes past due. Its `status` field changes to `past_due`.";
                }, {
                    readonly type: "transaction.payment_failed";
                    readonly summary: "Occurs when a payment fails for a transaction.";
                }, {
                    readonly type: "transaction.ready";
                    readonly summary: "Occurs when a transaction is ready to be billed. Its `status` field changes to `ready`.";
                }, {
                    readonly type: "transaction.revised";
                    readonly summary: "Occurs when a transaction is revised.";
                }, {
                    readonly type: "transaction.updated";
                    readonly summary: "Occurs when a transaction is updated.";
                }, {
                    readonly type: "usage_balance.depleted";
                    readonly summary: "Occurs when usage draws a customer's usage balance down to 0.";
                }];
            };
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Paddle API key";
                readonly permissions: "Only the permissions chosen when the key was created; a request without the permission it needs is refused with 403. Paddle recommends the minimum the integration needs. A key belongs to either a live or a sandbox account and works only there. Creating a webhook destination needs notification_setting.write.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly placeholder: "pdl_live_apikey_...";
                    readonly help: "In Paddle, open My account > Settings > Authentication, choose the API keys tab and New API key. The key is shown once. A sandbox account has its own keys and its own addresses; this entry covers live.";
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Notification destination secret key";
                readonly permissions: "Proves an event came from Paddle. Grants no access to Paddle.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Secret key";
                    readonly secret: true;
                    readonly placeholder: "pdl_ntfset_...";
                    readonly help: "Paddle makes one secret key for each notification destination and returns it as endpoint_secret_key when the destination is created through the API. Use it exactly as shown; it is not decoded. It does not expire or rotate automatically.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.paddle.com/", "https://www.paddle.com/pricing", "https://www.paddle.com/legal/terms", "https://developer.paddle.com/index.md", "https://developer.paddle.com/api-reference.md", "https://developer.paddle.com/changelog.md", "https://paddlestatus.com"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.paddle.com/sdks/ai/paddle-mcp.md"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.paddle.com/api-reference/about/authentication", "https://developer.paddle.com/api-reference/api-root/get-api-root.md", "https://developer.paddle.com/sdks/specs/openapi.md"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.paddle.com/api-reference/about/authentication", "https://developer.paddle.com/webhooks/about/signature-verification/"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.paddle.com/webhooks/about/signature-verification/", "https://developer.paddle.com/webhooks/about/how-webhooks-work", "https://developer.paddle.com/webhooks/about/notification-destinations.md", "https://developer.paddle.com/webhooks/about/respond-to-webhooks.md", "https://developer.paddle.com/api-reference/notification-settings/create-notification-setting", "https://developer.paddle.com/api-reference/notification-settings/delete-notification-setting.md", "https://developer.paddle.com/llms/webhooks.txt"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.paddle_owner_destination_lifecycle";
            readonly detail: "Verify creation, signed delivery, and removal of an integration-owned destination with an owner-authorized notification_setting.write key. Deletion permanently removes the destination and its delivery logs.";
        }];
    };
};
export default _default;
