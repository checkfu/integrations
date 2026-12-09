declare const _default: {
    readonly format: 1;
    readonly id: "lemonsqueezy";
    readonly name: "Lemon Squeezy";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "lemonsqueezy.com";
        readonly categories: readonly ["payments"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.lemonsqueezy.com";
                readonly headers: {
                    readonly Accept: "application/vnd.api+json";
                    readonly "Content-Type": "application/vnd.api+json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/users/me";
                    readonly account: "{data.attributes.name}";
                };
                readonly actions: readonly [{
                    readonly name: "get_user";
                    readonly request: "GET /v1/users/me";
                    readonly summary: "Get the user the API key belongs to.";
                }, {
                    readonly name: "list_stores";
                    readonly request: "GET /v1/stores";
                    readonly summary: "List the stores of the account.";
                }, {
                    readonly name: "list_orders";
                    readonly request: "GET /v1/orders";
                    readonly summary: "List orders; optional filter[store_id], filter[user_email] and filter[order_number].";
                }, {
                    readonly name: "list_subscriptions";
                    readonly request: "GET /v1/subscriptions";
                    readonly summary: "List subscriptions; optional filters store_id, order_id, order_item_id, product_id, variant_id, user_email and status, written filter[product_id] and so on.";
                }, {
                    readonly name: "list_webhooks";
                    readonly request: "GET /v1/webhooks";
                    readonly summary: "List webhooks; optional filter[store_id].";
                }, {
                    readonly name: "create_webhook";
                    readonly request: "POST /v1/webhooks";
                    readonly summary: "Create a webhook from a JSON:API body of type webhooks with attributes url, events and secret (all required) and optional test_mode, and a store relationship.";
                    readonly input: {
                        readonly data: {
                            readonly type: "object";
                            readonly required: true;
                            readonly description: "The JSON:API resource object: type (webhooks), attributes (url, events and secret required; optional test_mode, true to create the webhook in test mode) and relationships (store, as data with type stores and the store id).";
                        };
                    };
                }, {
                    readonly name: "delete_webhook";
                    readonly request: "DELETE /v1/webhooks/{id}";
                    readonly summary: "Delete a webhook; answers 204 No Content.";
                    readonly input: {};
                }];
            };
            readonly events: {
                readonly examples: readonly [{
                    readonly name: "Signed event name takes precedence over an unsigned header";
                    readonly source: "https://docs.lemonsqueezy.com/help/webhooks/signing-requests";
                    readonly at: "2026-12-09T00:00:00Z";
                    readonly secret: "fixture-lemon-squeezy";
                    readonly headers: {
                        readonly "x-signature": "aad588e52604fb1302c9834574788ec8a8212f4f5a0a940887a4d7310e52a9ca";
                        readonly "x-event-name": "order_refunded";
                    };
                    readonly body: "{\"meta\":{\"event_name\":\"order_created\"},\"data\":{\"type\":\"orders\",\"id\":\"1\"}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "order_created";
                        readonly id: null;
                        readonly account: null;
                    };
                }];
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly setup: readonly ["In the Lemon Squeezy dashboard open Settings, then Webhooks, and add a webhook (or create one through the API).", "Set the callback URL to {events_url}.", "Choose a signing secret of 6 to 40 characters, paste the same value into the box below, and pick the events to send."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{body.meta.event_name}";
                readonly subscribe: {
                    readonly credential: "api_key";
                    readonly request: "POST /v1/webhooks";
                    readonly api_headers: readonly ["Accept", "Content-Type"];
                    readonly require_events: true;
                    readonly inputs: readonly [{
                        readonly id: "store_id";
                        readonly label: "Store ID";
                        readonly help: "The ID of the store the webhook belongs to, as listed by GET /v1/stores.";
                    }];
                    readonly body: {
                        readonly data: {
                            readonly type: "webhooks";
                            readonly attributes: {
                                readonly url: "{events_url}";
                                readonly events: "{types}";
                                readonly secret: "{secret}";
                            };
                            readonly relationships: {
                                readonly store: {
                                    readonly data: {
                                        readonly type: "stores";
                                        readonly id: "{store_id}";
                                    };
                                };
                            };
                        };
                    };
                    readonly secret: {
                        readonly generate: {
                            readonly max_length: 40;
                        };
                    };
                    readonly id: "{data.id}";
                    readonly unsubscribe: "DELETE /v1/webhooks/{subscription_id}";
                    readonly expect: {
                        readonly "data.type": "webhooks";
                    };
                    readonly response_callback_url: "data.attributes.url";
                    readonly response_events: "data.attributes.events";
                    readonly response_example: {
                        readonly source: "https://docs.lemonsqueezy.com/api/webhooks/create-webhook";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["order_created"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.lemonsqueezy.com/v1/webhooks";
                            readonly inputs: {
                                readonly store_id: "1";
                            };
                            readonly secret: "fixture-signing-secret";
                            readonly headers: {
                                readonly Accept: "application/vnd.api+json";
                                readonly "Content-Type": "application/vnd.api+json";
                            };
                            readonly body: {
                                readonly data: {
                                    readonly type: "webhooks";
                                    readonly attributes: {
                                        readonly url: "https://example.com/webhooks";
                                        readonly events: readonly ["order_created"];
                                        readonly secret: "fixture-signing-secret";
                                    };
                                    readonly relationships: {
                                        readonly store: {
                                            readonly data: {
                                                readonly type: "stores";
                                                readonly id: "1";
                                            };
                                        };
                                    };
                                };
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.lemonsqueezy.com/v1/webhooks/1";
                        };
                        readonly body: {
                            readonly data: {
                                readonly id: "1";
                                readonly type: "webhooks";
                                readonly attributes: {
                                    readonly store_id: 1;
                                    readonly url: "https://example.com/webhooks";
                                    readonly events: readonly ["order_created"];
                                };
                            };
                        };
                    };
                };
                readonly types: readonly [{
                    readonly type: "order_created";
                    readonly summary: "Occurs when a new order is successfully placed.";
                }, {
                    readonly type: "order_refunded";
                    readonly summary: "Occurs when a full or partial refund is made on an order.";
                }, {
                    readonly type: "customer_updated";
                    readonly summary: "Occurs when a customer's data is changed or updated.";
                }, {
                    readonly type: "subscription_created";
                    readonly summary: "Occurs when a new subscription is successfully created; an order_created event always accompanies it.";
                }, {
                    readonly type: "subscription_updated";
                    readonly summary: "Occurs when a subscription's data is changed or updated; it works as a catch-all for the latest subscription data.";
                }, {
                    readonly type: "subscription_cancelled";
                    readonly summary: "Occurs when a subscription is cancelled manually by the customer or store owner; it stays in a grace period until the next billing date and can be resumed before then.";
                }, {
                    readonly type: "subscription_resumed";
                    readonly summary: "Occurs when a subscription is resumed after being previously cancelled.";
                }, {
                    readonly type: "subscription_expired";
                    readonly summary: "Occurs when a subscription has ended after being previously cancelled, and when dunning ends for a past-due subscription.";
                }, {
                    readonly type: "subscription_paused";
                    readonly summary: "Occurs when a subscription's payment collection is paused.";
                }, {
                    readonly type: "subscription_unpaused";
                    readonly summary: "Occurs when a subscription's payment collection is resumed after being previously paused.";
                }, {
                    readonly type: "subscription_payment_success";
                    readonly summary: "Occurs when a subscription payment is successful.";
                }, {
                    readonly type: "subscription_payment_failed";
                    readonly summary: "Occurs when a subscription renewal payment fails.";
                }, {
                    readonly type: "subscription_payment_recovered";
                    readonly summary: "Occurs when a subscription has a successful payment after a failed payment; a subscription_payment_success event always accompanies it.";
                }, {
                    readonly type: "subscription_payment_refunded";
                    readonly summary: "Occurs when a subscription payment is refunded.";
                }, {
                    readonly type: "license_key_created";
                    readonly summary: "Occurs when a license key is created from a new order; an order_created event always accompanies it.";
                }, {
                    readonly type: "license_key_updated";
                    readonly summary: "Occurs when a license key is updated.";
                }, {
                    readonly type: "affiliate_activated";
                    readonly summary: "Occurs when an affiliate is activated.";
                }];
            };
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Lemon Squeezy API key";
                readonly permissions: "Reads and changes the data of the Lemon Squeezy account that created the key (stores, products, orders, subscriptions, customers, webhooks and more), in live or test mode according to where the key was made.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create it in the Lemon Squeezy dashboard under the API settings. A key is made in either live mode or test mode and is valid for a year.";
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Webhook signing secret";
                readonly permissions: "Proves an event came from a webhook you set up. Grants no access to Lemon Squeezy.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly help: "You choose it when you create the webhook. Lemon Squeezy allows any string, normally random, of 6 to 40 characters, and never returns it; paste the same value here.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.lemonsqueezy.com", "https://www.lemonsqueezy.com/terms", "https://docs.lemonsqueezy.com/", "https://docs.lemonsqueezy.com/api", "https://www.lemonsqueezy.com/help", "https://docs.lemonsqueezy.com/api/getting-started/changelog"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.lemonsqueezy.com/api/getting-started/requests", "https://docs.lemonsqueezy.com/help/webhooks/signing-requests"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.lemonsqueezy.com/api/getting-started/requests", "https://docs.lemonsqueezy.com/api/users/retrieve-user", "https://docs.lemonsqueezy.com/api/stores/list-all-stores", "https://docs.lemonsqueezy.com/api/orders/list-all-orders", "https://docs.lemonsqueezy.com/api/subscriptions/list-all-subscriptions", "https://docs.lemonsqueezy.com/api/webhooks/list-all-webhooks", "https://docs.lemonsqueezy.com/api/webhooks/create-webhook", "https://docs.lemonsqueezy.com/api/webhooks/delete-webhook"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.lemonsqueezy.com/help/webhooks", "https://docs.lemonsqueezy.com/help/webhooks/signing-requests", "https://docs.lemonsqueezy.com/help/webhooks/webhook-requests", "https://docs.lemonsqueezy.com/help/webhooks/event-types", "https://docs.lemonsqueezy.com/api/webhooks/create-webhook", "https://docs.lemonsqueezy.com/api/webhooks/delete-webhook"];
            };
        };
    };
};
export default _default;
