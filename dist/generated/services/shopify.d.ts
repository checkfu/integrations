declare const _default: {
    readonly format: 1;
    readonly id: "shopify";
    readonly name: "Shopify";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "shopify.com";
        readonly categories: readonly ["commerce"];
        readonly surfaces: {
            readonly api: {
                readonly type: "graphql";
                readonly url: "https://{shop}.myshopify.com/admin/api/2026-10/graphql.json";
                readonly base_url: "https://{shop}.myshopify.com";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "X-Shopify-Access-Token";
                        readonly value: "{token}";
                    };
                }, {
                    readonly credential: "app";
                    readonly send: {
                        readonly header: "X-Shopify-Access-Token";
                        readonly value: "{access_token}";
                    };
                }];
                readonly check: {
                    readonly request: "POST /admin/api/2026-10/graphql.json";
                    readonly body: {
                        readonly query: "{ shop { myshopifyDomain } }";
                    };
                    readonly account: "{data.shop.myshopifyDomain}";
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly settings: {
                            readonly shop: "fixture-shop";
                        };
                        readonly credential_values: {
                            readonly token: "fixture-access-token";
                        };
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://fixture-shop.myshopify.com/admin/api/2026-10/graphql.json";
                            readonly body: {
                                readonly query: "{ shop { myshopifyDomain } }";
                            };
                        };
                        readonly auth_headers: {
                            readonly "X-Shopify-Access-Token": "fixture-access-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly data: {
                                    readonly shop: {
                                        readonly myshopifyDomain: "fixture-shop.myshopify.com";
                                    };
                                };
                            };
                            readonly account: "fixture-shop.myshopify.com";
                        };
                        readonly refused_responses: readonly [{
                            readonly errors: readonly [{
                                readonly message: "Access denied";
                            }];
                        }];
                    }];
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "client_secret";
                }];
                readonly requires: "A Shopify app installed on the store, holding the access scope that each topic you subscribe to requires (Shopify's Webhooks reference lists the scope for every topic). Creating an app in the Dev Dashboard needs a user with app development permissions.";
                readonly setup: readonly ["Open the Dev Dashboard (dev.shopify.com/dashboard), choose Apps, and select the app that is installed on your store. To make one, choose Create app, then Start from Dev Dashboard, name it, create a version whose Scopes cover the topics you want, choose Release, and then Install app on your store.", "Subscribe the app to the webhook topics you want, such as orders/create, with this address as the destination: {events_url}", "Shopify documents two ways to subscribe. With Shopify CLI, add a [[webhooks.subscriptions]] block to the app's shopify.app.toml, with topics set to the list of topics and uri set to the address above, then run shopify app deploy. Or call the GraphQL Admin API mutation webhookSubscriptionCreate with the topic (written like ORDERS_CREATE) and a webhookSubscription whose uri is the address above.", "Use a webhook subscription, not an [[events.subscription]] block. Shopify's newer Events deliveries carry differently named headers and are not accepted here.", "In the Dev Dashboard, open the app's Settings and copy the Client secret under Credentials into the box below."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "X-Shopify-Hmac-Sha256";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{header.X-Shopify-Topic}";
                readonly event_id: "{header.X-Shopify-Webhook-Id}";
                readonly subscribe: {
                    readonly credential: "access_token";
                    readonly request: "POST /admin/api/2026-10/graphql.json";
                    readonly require_events: true;
                    readonly types_as: "single";
                    readonly event_types: readonly ["orders/create", "products/update"];
                    readonly body: {
                        readonly query: "mutation RegisterWebhook($topic: WebhookSubscriptionTopic!, $input: WebhookSubscriptionInput!) { webhookSubscriptionCreate(topic: $topic, webhookSubscription: $input) { webhookSubscription { id topic uri } userErrors { message } } }";
                        readonly variables: {
                            readonly topic: "{types}";
                            readonly input: {
                                readonly uri: "{events_url}";
                            };
                        };
                    };
                    readonly id: "{data.webhookSubscriptionCreate.webhookSubscription.id}";
                    readonly response_callback_url: "data.webhookSubscriptionCreate.webhookSubscription.uri";
                    readonly response_events: "data.webhookSubscriptionCreate.webhookSubscription.topic";
                    readonly response_events_format: "single";
                    readonly expect: {
                        readonly "data.webhookSubscriptionCreate.userErrors": readonly [];
                    };
                    readonly secret: {
                        readonly held: true;
                    };
                    readonly unsubscribe: "POST /admin/api/2026-10/graphql.json";
                    readonly unsubscribe_body: {
                        readonly query: "mutation RemoveWebhook($id: ID!) { webhookSubscriptionDelete(id: $id) { deletedWebhookSubscriptionId userErrors { message } } }";
                        readonly variables: {
                            readonly id: "{subscription_id}";
                        };
                    };
                    readonly unsubscribe_response_id: "data.webhookSubscriptionDelete.deletedWebhookSubscriptionId";
                    readonly unsubscribe_expect: {
                        readonly "data.webhookSubscriptionDelete.userErrors": readonly [];
                    };
                    readonly response_example: {
                        readonly source: "https://shopify.dev/docs/api/admin-graphql/2026-10/mutations/webhookSubscriptionCreate";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["orders/create"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://fixture-shop.myshopify.com/admin/api/2026-10/graphql.json";
                            readonly settings: {
                                readonly shop: "fixture-shop";
                            };
                            readonly body: {
                                readonly query: "mutation RegisterWebhook($topic: WebhookSubscriptionTopic!, $input: WebhookSubscriptionInput!) { webhookSubscriptionCreate(topic: $topic, webhookSubscription: $input) { webhookSubscription { id topic uri } userErrors { message } } }";
                                readonly variables: {
                                    readonly topic: "ORDERS_CREATE";
                                    readonly input: {
                                        readonly uri: "https://example.com/webhooks";
                                    };
                                };
                            };
                        };
                        readonly body: {
                            readonly data: {
                                readonly webhookSubscriptionCreate: {
                                    readonly webhookSubscription: {
                                        readonly id: "gid://shopify/WebhookSubscription/8589934626";
                                        readonly topic: "ORDERS_CREATE";
                                        readonly uri: "https://example.com/webhooks";
                                    };
                                    readonly userErrors: readonly [];
                                };
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "POST";
                            readonly url: "https://fixture-shop.myshopify.com/admin/api/2026-10/graphql.json";
                            readonly body: {
                                readonly query: "mutation RemoveWebhook($id: ID!) { webhookSubscriptionDelete(id: $id) { deletedWebhookSubscriptionId userErrors { message } } }";
                                readonly variables: {
                                    readonly id: "gid://shopify/WebhookSubscription/8589934626";
                                };
                            };
                        };
                        readonly cleanup_response: {
                            readonly source: "https://shopify.dev/docs/api/admin-graphql/2026-10/mutations/webhookSubscriptionDelete";
                            readonly status: 200;
                            readonly body: {
                                readonly data: {
                                    readonly webhookSubscriptionDelete: {
                                        readonly deletedWebhookSubscriptionId: "gid://shopify/WebhookSubscription/8589934626";
                                        readonly userErrors: readonly [];
                                    };
                                };
                            };
                        };
                    };
                };
                readonly types: readonly [{
                    readonly type: "app/scopes_update";
                    readonly summary: "Occurs whenever the access scopes of any installation are modified. Allows apps to keep track of the granted access scopes of their installations.";
                }, {
                    readonly type: "app/uninstalled";
                    readonly summary: "Occurs whenever a shop has uninstalled the app.";
                }, {
                    readonly type: "app_purchases_one_time/update";
                    readonly summary: "Occurs whenever a one-time app charge is updated.";
                }, {
                    readonly type: "app_subscriptions/approaching_capped_amount";
                    readonly summary: "Occurs when the balance used on an app subscription crosses 90% of the capped amount.";
                }, {
                    readonly type: "app_subscriptions/update";
                    readonly summary: "Occurs whenever an app subscription is updated.";
                }, {
                    readonly type: "audit_events/admin_api_activity";
                    readonly summary: "Triggers for each auditable Admin API request. This topic is limited to one active subscription per Plus store and requires the use of Google Cloud Pub/Sub or AWS EventBridge. Requires the read_audit_events scope.";
                }, {
                    readonly type: "bulk_operations/finish";
                    readonly summary: "Notifies when a Bulk Operation finishes.";
                }, {
                    readonly type: "carts/create";
                    readonly summary: "Occurs when a cart is created in the online store. Other types of carts aren't supported. For example, the webhook doesn't support carts that are created in a custom storefront. Requires the read_orders scope.";
                }, {
                    readonly type: "carts/update";
                    readonly summary: "Occurs when a cart is updated in the online store. Other types of carts aren't supported. For example, the webhook doesn't support carts that are updated in a custom storefront. Requires the read_orders scope.";
                }, {
                    readonly type: "channels/delete";
                    readonly summary: "Occurs whenever a channel is deleted. Requires the read_publications scope.";
                }, {
                    readonly type: "checkouts/create";
                    readonly summary: "Occurs whenever a checkout is created. Starting December 1, 2026 for public apps, and January 1, 2027 for custom apps, abandoned_checkout_url is left out of the payload for apps without access to all four protected customer fields (name, email, phone, and address). The rest of the payload is unchanged. Requires the read_orders scope.";
                }, {
                    readonly type: "checkouts/delete";
                    readonly summary: "Occurs whenever a checkout is deleted. Requires the read_orders scope.";
                }, {
                    readonly type: "checkouts/update";
                    readonly summary: "Occurs whenever a checkout is updated. Starting December 1, 2026 for public apps, and January 1, 2027 for custom apps, abandoned_checkout_url is left out of the payload for apps without access to all four protected customer fields (name, email, phone, and address). The rest of the payload is unchanged. Requires the read_orders scope.";
                }, {
                    readonly type: "collection_listings/add";
                    readonly summary: "Occurs whenever a collection listing is added. Requires the read_product_listings scope.";
                }, {
                    readonly type: "collection_listings/remove";
                    readonly summary: "Occurs whenever a collection listing is removed. Requires the read_product_listings scope.";
                }, {
                    readonly type: "collection_listings/update";
                    readonly summary: "Occurs whenever a collection listing is updated. Requires the read_product_listings scope.";
                }, {
                    readonly type: "collection_publications/create";
                    readonly summary: "Occurs whenever a collection publication listing is created. Requires the read_publications scope.";
                }, {
                    readonly type: "collection_publications/delete";
                    readonly summary: "Occurs whenever a collection publication listing is deleted. Requires the read_publications scope.";
                }, {
                    readonly type: "collection_publications/update";
                    readonly summary: "Occurs whenever a collection publication listing is updated. Requires the read_publications scope.";
                }, {
                    readonly type: "collections/create";
                    readonly summary: "Occurs whenever a collection is created. Requires the read_products scope.";
                }, {
                    readonly type: "collections/delete";
                    readonly summary: "Occurs whenever a collection is deleted. Requires the read_products scope.";
                }, {
                    readonly type: "collections/update";
                    readonly summary: "Occurs whenever a collection is updated, including when a product is manually added or removed from the collection or when the collection rules change. Occurs once if multiple products are manually added or removed from a collection at the same time. Not fired when attribute changes affect whether a product matches a collection's rules. Requires the read_products scope.";
                }, {
                    readonly type: "companies/create";
                    readonly summary: "Occurs whenever a company is created. Requires at least one of the following scopes: read_customers, read_companies.";
                }, {
                    readonly type: "companies/delete";
                    readonly summary: "Occurs whenever a company is deleted. Requires at least one of the following scopes: read_customers, read_companies.";
                }, {
                    readonly type: "companies/update";
                    readonly summary: "Occurs whenever a company is updated. Requires at least one of the following scopes: read_customers, read_companies.";
                }, {
                    readonly type: "company_contact_roles/assign";
                    readonly summary: "Occurs whenever a role is assigned to a contact at a location. Requires at least one of the following scopes: read_customers, read_companies.";
                }, {
                    readonly type: "company_contact_roles/revoke";
                    readonly summary: "Occurs whenever a role is revoked from a contact at a location. Requires at least one of the following scopes: read_customers, read_companies.";
                }, {
                    readonly type: "company_contacts/create";
                    readonly summary: "Occurs whenever a company contact is created. Requires at least one of the following scopes: read_customers, read_companies.";
                }, {
                    readonly type: "company_contacts/delete";
                    readonly summary: "Occurs whenever a company contact is deleted. Requires at least one of the following scopes: read_customers, read_companies.";
                }, {
                    readonly type: "company_contacts/update";
                    readonly summary: "Occurs whenever a company contact is updated. Requires at least one of the following scopes: read_customers, read_companies.";
                }, {
                    readonly type: "company_locations/create";
                    readonly summary: "Occurs whenever a company location is created. Requires at least one of the following scopes: read_customers, read_companies.";
                }, {
                    readonly type: "company_locations/delete";
                    readonly summary: "Occurs whenever a company location is deleted. Requires at least one of the following scopes: read_customers, read_companies.";
                }, {
                    readonly type: "company_locations/update";
                    readonly summary: "Occurs whenever a company location is updated. Requires at least one of the following scopes: read_customers, read_companies.";
                }, {
                    readonly type: "customer.joined_segment";
                    readonly summary: "Triggers when a customer joins a segment. Requires the read_customers scope.";
                }, {
                    readonly type: "customer.left_segment";
                    readonly summary: "Triggers when a customer leaves a segment. Requires the read_customers scope.";
                }, {
                    readonly type: "customer.tags_added";
                    readonly summary: "Triggers when tags are added to a customer. Requires the read_customers scope.";
                }, {
                    readonly type: "customer.tags_removed";
                    readonly summary: "Triggers when tags are removed from a customer. Requires the read_customers scope.";
                }, {
                    readonly type: "customer_account_settings/update";
                    readonly summary: "Triggers when merchants change customer account setting.";
                }, {
                    readonly type: "customer_groups/create";
                    readonly summary: "Occurs whenever a customer saved search is created. Requires the read_customers scope.";
                }, {
                    readonly type: "customer_groups/delete";
                    readonly summary: "Occurs whenever a customer saved search is deleted. Requires the read_customers scope.";
                }, {
                    readonly type: "customer_groups/update";
                    readonly summary: "Occurs whenever a customer saved search is updated. Requires the read_customers scope.";
                }, {
                    readonly type: "customer_payment_methods/create";
                    readonly summary: "Occurs whenever a customer payment method is created. Requires the read_customer_payment_methods scope.";
                }, {
                    readonly type: "customer_payment_methods/revoke";
                    readonly summary: "Occurs whenever a customer payment method is revoked. Requires the read_customer_payment_methods scope.";
                }, {
                    readonly type: "customer_payment_methods/update";
                    readonly summary: "Occurs whenever a customer payment method is updated. Requires the read_customer_payment_methods scope.";
                }, {
                    readonly type: "customers/create";
                    readonly summary: "Occurs whenever a customer is created. Requires the read_customers scope.";
                }, {
                    readonly type: "customers/data_request";
                    readonly summary: "Requests to view stored customer data: sent when a customer asks a store owner for their data, to apps granted access to customer or order data. A mandatory compliance topic, subscribed in the app configuration file or Partner Dashboard.";
                }, {
                    readonly type: "customers/delete";
                    readonly summary: "Occurs whenever a customer is deleted. Requires the read_customers scope.";
                }, {
                    readonly type: "customers/disable";
                    readonly summary: "Occurs whenever a customer account is disabled. Requires the read_customers scope.";
                }, {
                    readonly type: "customers/enable";
                    readonly summary: "Occurs whenever a customer account is enabled, including first sign-ins. Requires the read_customers scope.";
                }, {
                    readonly type: "customers/merge";
                    readonly summary: "Triggers when two customers are merged. Requires the read_customer_merge scope.";
                }, {
                    readonly type: "customers/purchasing_summary";
                    readonly summary: "Occurs when a customer sales history change. Requires the read_customers scope.";
                }, {
                    readonly type: "customers/redact";
                    readonly summary: "Requests to delete customer data: sent 5 days after a store owner asks for a customer's data to be deleted, to apps granted access to customer or order data. A mandatory compliance topic, subscribed in the app configuration file or Partner Dashboard.";
                }, {
                    readonly type: "customers/update";
                    readonly summary: "Occurs whenever a customer is updated. Requires the read_customers scope.";
                }, {
                    readonly type: "customers_email_marketing_consent/update";
                    readonly summary: "Occurs whenever a customer's email marketing consent is updated. Requires the read_customers scope.";
                }, {
                    readonly type: "customers_marketing_consent/update";
                    readonly summary: "Occurs whenever a customer's SMS marketing consent is updated. Requires the read_customers scope.";
                }, {
                    readonly type: "customers_whats_app_marketing_consent/update";
                    readonly summary: "Occurs whenever a customer's WhatsApp marketing consent is updated. Requires the read_customers scope.";
                }, {
                    readonly type: "delivery_promise_settings/update";
                    readonly summary: "Occurs when a promise setting is updated. Requires the read_shipping scope.";
                }, {
                    readonly type: "discounts/create";
                    readonly summary: "Occurs whenever a discount is created. Requires the read_discounts scope.";
                }, {
                    readonly type: "discounts/delete";
                    readonly summary: "Occurs whenever a discount is deleted. Requires the read_discounts scope.";
                }, {
                    readonly type: "discounts/redeemcode_added";
                    readonly summary: "Occurs whenever a redeem code is added to a code discount. Requires the read_discounts scope.";
                }, {
                    readonly type: "discounts/redeemcode_removed";
                    readonly summary: "Occurs whenever a redeem code on a code discount is deleted. Requires the read_discounts scope.";
                }, {
                    readonly type: "discounts/update";
                    readonly summary: "Occurs whenever a discount is updated. Requires the read_discounts scope.";
                }, {
                    readonly type: "disputes/create";
                    readonly summary: "Occurs whenever a dispute is created. Requires the read_shopify_payments_disputes scope.";
                }, {
                    readonly type: "disputes/update";
                    readonly summary: "Occurs whenever a dispute is updated. Requires the read_shopify_payments_disputes scope.";
                }, {
                    readonly type: "domains/create";
                    readonly summary: "Occurs whenever a domain is created.";
                }, {
                    readonly type: "domains/destroy";
                    readonly summary: "Occurs whenever a domain is destroyed.";
                }, {
                    readonly type: "domains/update";
                    readonly summary: "Occurs whenever a domain is updated.";
                }, {
                    readonly type: "draft_orders/create";
                    readonly summary: "Occurs whenever a draft order is created. Requires the read_draft_orders scope.";
                }, {
                    readonly type: "draft_orders/delete";
                    readonly summary: "Occurs whenever a draft order is deleted. Requires the read_draft_orders scope.";
                }, {
                    readonly type: "draft_orders/update";
                    readonly summary: "Occurs whenever a draft order is updated. Requires the read_draft_orders scope.";
                }, {
                    readonly type: "finance_app_staff_member/delete";
                    readonly summary: "Triggers when a staff with access to all or some finance app has been removed. Requires the read_financial_kyc_information scope.";
                }, {
                    readonly type: "finance_app_staff_member/grant";
                    readonly summary: "Triggers when a staff is granted access to all or some finance app. Requires the read_financial_kyc_information scope.";
                }, {
                    readonly type: "finance_app_staff_member/revoke";
                    readonly summary: "Triggers when a staff's access to all or some finance app has been revoked. Requires the read_financial_kyc_information scope.";
                }, {
                    readonly type: "finance_app_staff_member/update";
                    readonly summary: "Triggers when a staff's information has been updated. Requires the read_financial_kyc_information scope.";
                }, {
                    readonly type: "finance_kyc_information/update";
                    readonly summary: "Occurs whenever shop's finance KYC information was updated. Requires the read_financial_kyc_information scope.";
                }, {
                    readonly type: "fulfillment_events/create";
                    readonly summary: "Occurs whenever a fulfillment event is created. Requires the read_fulfillments scope.";
                }, {
                    readonly type: "fulfillment_events/delete";
                    readonly summary: "Occurs whenever a fulfillment event is deleted. Requires the read_fulfillments scope.";
                }, {
                    readonly type: "fulfillment_holds/added";
                    readonly summary: "Occurs each time that a hold is added to a fulfillment order. For cases where multiple holds are applied to a fulfillment order, this webhook will trigger after each hold is applied. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders.";
                }, {
                    readonly type: "fulfillment_holds/released";
                    readonly summary: "Occurs each time that a hold is released from a fulfillment order. For cases where multiple holds are released from a fulfillment order a the same time, this webhook will trigger for each released hold. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders.";
                }, {
                    readonly type: "fulfillment_orders/cancellation_request_accepted";
                    readonly summary: "Occurs when a 3PL accepts a fulfillment cancellation request, received from a merchant. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders.";
                }, {
                    readonly type: "fulfillment_orders/cancellation_request_rejected";
                    readonly summary: "Occurs when a 3PL rejects a fulfillment cancellation request, received from a merchant. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders.";
                }, {
                    readonly type: "fulfillment_orders/cancellation_request_submitted";
                    readonly summary: "Occurs when a merchant requests a fulfillment request to be cancelled after that request was approved by a 3PL. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders.";
                }, {
                    readonly type: "fulfillment_orders/cancelled";
                    readonly summary: "Occurs when a fulfillment order is cancelled. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders.";
                }, {
                    readonly type: "fulfillment_orders/fulfillment_request_accepted";
                    readonly summary: "Occurs when a fulfillment service accepts a request to fulfill a fulfillment order. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders.";
                }, {
                    readonly type: "fulfillment_orders/fulfillment_request_rejected";
                    readonly summary: "Occurs when a 3PL rejects a fulfillment request that was sent by a merchant. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders.";
                }, {
                    readonly type: "fulfillment_orders/fulfillment_request_submitted";
                    readonly summary: "Occurs when a merchant submits a fulfillment request to a 3PL. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders.";
                }, {
                    readonly type: "fulfillment_orders/fulfillment_service_failed_to_complete";
                    readonly summary: "Occurs when a fulfillment service intends to close an in_progress fulfillment order. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders.";
                }, {
                    readonly type: "fulfillment_orders/hold_released";
                    readonly summary: "Occurs when a fulfillment order is released and is no longer on hold. If a fulfillment order has multiple holds then this webhook will only be triggered once when the last hold is released and the status of the fulfillment order is no longer ON_HOLD. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders.";
                }, {
                    readonly type: "fulfillment_orders/line_items_prepared_for_local_delivery";
                    readonly summary: "Occurs whenever a fulfillment order's line items are prepared for local delivery. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders.";
                }, {
                    readonly type: "fulfillment_orders/line_items_prepared_for_pickup";
                    readonly summary: "Triggers when one or more of the line items for a fulfillment order are prepared for pickup. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders.";
                }, {
                    readonly type: "fulfillment_orders/manually_reported_progress_stopped";
                    readonly summary: "Occurs when a fulfillment order that has previously been manually marked as in progress is marked back as open. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders.";
                }, {
                    readonly type: "fulfillment_orders/merged";
                    readonly summary: "Occurs when multiple fulfillment orders are merged into a single fulfillment order. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders.";
                }, {
                    readonly type: "fulfillment_orders/moved";
                    readonly summary: "Occurs whenever the location which is assigned to fulfill one or more fulfillment order line items is changed. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders.";
                }, {
                    readonly type: "fulfillment_orders/order_routing_complete";
                    readonly summary: "Occurs when an order has finished being routed and it's fulfillment orders assigned to a fulfillment service's location. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_buyer_membership_orders, read_marketplace_fulfillment_orders.";
                }, {
                    readonly type: "fulfillment_orders/placed_on_hold";
                    readonly summary: "Occurs when a fulfillment order transitions to the ON_HOLD status For cases where multiple holds are applied to a fulfillment order, this webhook will only trigger once when the first hold is applied and the fulfillment order status changes to ON_HOLD. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders.";
                }, {
                    readonly type: "fulfillment_orders/progress_reported";
                    readonly summary: "Occurs when progress is reported for a fulfillment order. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders.";
                }, {
                    readonly type: "fulfillment_orders/rescheduled";
                    readonly summary: "Triggers when a fulfillment order is rescheduled. Fulfillment orders may be merged if they have the same fulfillAt datetime. If the fulfillment order is merged then the resulting fulfillment order will be indicated in the webhook body. Otherwise it will be the original fulfillment order with an updated fulfill_at datetime. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders.";
                }, {
                    readonly type: "fulfillment_orders/scheduled_fulfillment_order_ready";
                    readonly summary: "Occurs whenever a fulfillment order which was scheduled becomes due. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders.";
                }, {
                    readonly type: "fulfillment_orders/split";
                    readonly summary: "Occurs when a fulfillment order is split into multiple fulfillment orders. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders.";
                }, {
                    readonly type: "fulfillments/create";
                    readonly summary: "Occurs whenever a fulfillment is created. Requires at least one of the following scopes: read_fulfillments, read_marketplace_orders.";
                }, {
                    readonly type: "fulfillments/update";
                    readonly summary: "Occurs whenever a fulfillment is updated. Requires at least one of the following scopes: read_fulfillments, read_marketplace_orders.";
                }, {
                    readonly type: "inventory_items/create";
                    readonly summary: "Occurs whenever an inventory item is created. Requires at least one of the following scopes: read_inventory, read_products.";
                }, {
                    readonly type: "inventory_items/delete";
                    readonly summary: "Occurs whenever an inventory item is deleted. Requires at least one of the following scopes: read_inventory, read_products.";
                }, {
                    readonly type: "inventory_items/update";
                    readonly summary: "Occurs whenever an inventory item is updated. Requires at least one of the following scopes: read_inventory, read_products.";
                }, {
                    readonly type: "inventory_levels/connect";
                    readonly summary: "Occurs whenever an inventory level is connected. Requires the read_inventory scope.";
                }, {
                    readonly type: "inventory_levels/disconnect";
                    readonly summary: "Occurs whenever an inventory level is disconnected. Requires the read_inventory scope.";
                }, {
                    readonly type: "inventory_levels/update";
                    readonly summary: "Occurs whenever an inventory level is updated. Requires the read_inventory scope.";
                }, {
                    readonly type: "inventory_shipments/add_items";
                    readonly summary: "Occurs whenever items are added to a shipment. Requires the read_inventory_shipments scope.";
                }, {
                    readonly type: "inventory_shipments/create";
                    readonly summary: "Triggers when a shipment is created. Requires the read_inventory_shipments scope.";
                }, {
                    readonly type: "inventory_shipments/delete";
                    readonly summary: "Triggers when a shipment is deleted. Requires the read_inventory_shipments scope.";
                }, {
                    readonly type: "inventory_shipments/mark_in_transit";
                    readonly summary: "Triggers when a shipment is marked as in transit. Requires the read_inventory_shipments scope.";
                }, {
                    readonly type: "inventory_shipments/receive_items";
                    readonly summary: "Triggers when items on a shipment are received. Requires the read_inventory_shipments_received_items scope.";
                }, {
                    readonly type: "inventory_shipments/remove_items";
                    readonly summary: "Occurs whenever items are removed from a shipment. Requires the read_inventory_shipments scope.";
                }, {
                    readonly type: "inventory_shipments/update_item_quantities";
                    readonly summary: "Occurs whenever quantities change on a shipment. Requires the read_inventory_shipments scope.";
                }, {
                    readonly type: "inventory_shipments/update_tracking";
                    readonly summary: "Triggers when tracking info on a shipment is updated. Requires the read_inventory_shipments scope.";
                }, {
                    readonly type: "inventory_transfers/add_items";
                    readonly summary: "Occurs any time items are added to a transfer. Requires the read_inventory_transfers scope.";
                }, {
                    readonly type: "inventory_transfers/cancel";
                    readonly summary: "Triggers when a transfer is canceled. Requires the read_inventory_transfers scope.";
                }, {
                    readonly type: "inventory_transfers/complete";
                    readonly summary: "Triggers when a transfer is completed. Requires the read_inventory_transfers scope.";
                }, {
                    readonly type: "inventory_transfers/ready_to_ship";
                    readonly summary: "Triggers when a transfer is marked as ready to ship. Requires the read_inventory_transfers scope.";
                }, {
                    readonly type: "inventory_transfers/remove_items";
                    readonly summary: "Occurs any time items are removed from a transfer. Requires the read_inventory_transfers scope.";
                }, {
                    readonly type: "inventory_transfers/update_item_quantities";
                    readonly summary: "Occurs whenever the quantity of transfer line items changes. Requires the read_inventory_transfers scope.";
                }, {
                    readonly type: "inventory_transfers/updated";
                    readonly summary: "Triggers when a shipment belonging to the transfer is created, edited, or removed. Re-fetch the transfer to get the latest state. Requires the read_inventory_transfers scope.";
                }, {
                    readonly type: "locales/create";
                    readonly summary: "Occurs whenever a shop locale is created. Requires the read_locales scope.";
                }, {
                    readonly type: "locales/destroy";
                    readonly summary: "Occurs whenever a shop locale is destroyed. Requires the read_locales scope.";
                }, {
                    readonly type: "locales/update";
                    readonly summary: "Occurs whenever a shop locale is updated, such as published or unpublished. Requires the read_locales scope.";
                }, {
                    readonly type: "locations/activate";
                    readonly summary: "Occurs whenever a deactivated location is re-activated. Requires the read_locations scope.";
                }, {
                    readonly type: "locations/create";
                    readonly summary: "Occurs whenever a location is created. Requires the read_locations scope.";
                }, {
                    readonly type: "locations/deactivate";
                    readonly summary: "Occurs whenever a location is deactivated. Requires the read_locations scope.";
                }, {
                    readonly type: "locations/delete";
                    readonly summary: "Occurs whenever a location is deleted. Requires the read_locations scope.";
                }, {
                    readonly type: "locations/update";
                    readonly summary: "Occurs whenever a location is updated. Requires the read_locations scope.";
                }, {
                    readonly type: "markets/create";
                    readonly summary: "Occurs when a new market is created. Requires the read_markets scope.";
                }, {
                    readonly type: "markets/delete";
                    readonly summary: "Occurs when a market is deleted. Requires the read_markets scope.";
                }, {
                    readonly type: "markets/update";
                    readonly summary: "Occurs when a market is updated. Requires the read_markets scope.";
                }, {
                    readonly type: "markets_backup_region/update";
                    readonly summary: "Occurs when a backup region is updated. Requires the read_markets scope.";
                }, {
                    readonly type: "metafield_definitions/create";
                    readonly summary: "Occurs when a metafield definition is created. Requires the read_content scope.";
                }, {
                    readonly type: "metafield_definitions/delete";
                    readonly summary: "Occurs when a metafield definition is deleted. Requires the read_content scope.";
                }, {
                    readonly type: "metafield_definitions/update";
                    readonly summary: "Occurs when a metafield definition is updated. Requires the read_content scope.";
                }, {
                    readonly type: "metaobjects/create";
                    readonly summary: "Occurs when a metaobject is created. Requires the read_metaobjects scope.";
                }, {
                    readonly type: "metaobjects/delete";
                    readonly summary: "Occurs when a metaobject is deleted. Requires the read_metaobjects scope.";
                }, {
                    readonly type: "metaobjects/update";
                    readonly summary: "Occurs when a metaobject is updated. Requires the read_metaobjects scope.";
                }, {
                    readonly type: "order_transactions/create";
                    readonly summary: "Occurs when a order transaction is created or when it's status is updated. Only occurs for transactions with a status of success, failure or error. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_buyer_membership_orders.";
                }, {
                    readonly type: "orders/cancelled";
                    readonly summary: "Occurs whenever an order is cancelled. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_buyer_membership_orders.";
                }, {
                    readonly type: "orders/create";
                    readonly subscribe_as: "ORDERS_CREATE";
                    readonly summary: "Occurs whenever an order is created. Requires at least one of the following scopes: read_orders, read_marketplace_orders.";
                }, {
                    readonly type: "orders/delete";
                    readonly summary: "Occurs whenever an order is deleted. Requires the read_orders scope.";
                }, {
                    readonly type: "orders/edited";
                    readonly summary: "Occurs whenever an order is edited. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_buyer_membership_orders.";
                }, {
                    readonly type: "orders/fulfilled";
                    readonly summary: "Occurs whenever an order is fulfilled. Requires at least one of the following scopes: read_orders, read_marketplace_orders.";
                }, {
                    readonly type: "orders/link_requested";
                    readonly summary: "Occurs whenever a customer requests a new order link from the expired order status page. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_buyer_membership_orders.";
                }, {
                    readonly type: "orders/paid";
                    readonly summary: "Occurs whenever an order is paid. Requires at least one of the following scopes: read_orders, read_marketplace_orders.";
                }, {
                    readonly type: "orders/partially_fulfilled";
                    readonly summary: "Occurs whenever an order is partially fulfilled. Requires at least one of the following scopes: read_orders, read_marketplace_orders.";
                }, {
                    readonly type: "orders/risk_assessment_changed";
                    readonly summary: "Triggers when a new risk assessment is available on the order. This can be the first or a subsequent risk assessment. New risk assessments can be provided until the order is marked as fulfilled. Includes the risk level, risk facts, the provider and the order ID. When the provider is Shopify, that field is null. Does not include the risk recommendation for the order. The Shop ID is available in the headers. Requires the read_orders scope.";
                }, {
                    readonly type: "orders/shopify_protect_eligibility_changed";
                    readonly summary: "Occurs whenever Shopify Protect's eligibility for an order is changed. Requires the read_orders scope.";
                }, {
                    readonly type: "orders/updated";
                    readonly summary: "Occurs whenever an order is updated. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_buyer_membership_orders.";
                }, {
                    readonly type: "payment_schedules/due";
                    readonly summary: "Occurs whenever payment schedules are due. Requires the read_payment_terms scope.";
                }, {
                    readonly type: "payment_terms/create";
                    readonly summary: "Occurs whenever payment terms are created. Requires the read_payment_terms scope.";
                }, {
                    readonly type: "payment_terms/delete";
                    readonly summary: "Occurs whenever payment terms are deleted. Requires the read_payment_terms scope.";
                }, {
                    readonly type: "payment_terms/update";
                    readonly summary: "Occurs whenever payment terms are updated. Requires the read_payment_terms scope.";
                }, {
                    readonly type: "product_feeds/create";
                    readonly summary: "Triggers when product feed is created. Requires the read_product_listings scope.";
                }, {
                    readonly type: "product_feeds/full_sync";
                    readonly summary: "Triggers when a full sync for a product feed is performed. Requires the read_product_listings scope.";
                }, {
                    readonly type: "product_feeds/full_sync_finish";
                    readonly summary: "Triggers when a full sync finishes. Requires the read_product_listings scope.";
                }, {
                    readonly type: "product_feeds/incremental_sync";
                    readonly summary: "Occurs whenever a product publication is created, updated or removed for a product feed. Requires the read_product_listings scope.";
                }, {
                    readonly type: "product_feeds/update";
                    readonly summary: "Triggers when product feed is updated. Requires the read_product_listings scope.";
                }, {
                    readonly type: "product_listings/add";
                    readonly summary: "Occurs whenever an active product is listed on a channel. Requires the read_product_listings scope.";
                }, {
                    readonly type: "product_listings/remove";
                    readonly summary: "Occurs whenever a product listing is removed from the channel. Requires the read_product_listings scope.";
                }, {
                    readonly type: "product_listings/update";
                    readonly summary: "Occurs whenever a product publication is updated. Requires the read_product_listings scope.";
                }, {
                    readonly type: "product_publications/create";
                    readonly summary: "Occurs whenever a product publication for an active product is created, or whenever an existing product publication is published on the app that is subscribed to this webhook topic. Note that a webhook is only emitted when there are publishing changes to the app that is subscribed to the topic (ie. no webhook will be emitted if there is a publishing change to the online store and the webhook subscriber of the topic is a third-party app). Requires the read_publications scope.";
                }, {
                    readonly type: "product_publications/delete";
                    readonly summary: "Occurs whenever a product publication for an active product is removed, or whenever an existing product publication is unpublished from the app that is subscribed to this webhook topic. Note that a webhook is only emitted when there are publishing changes to the app that is subscribed to the topic (ie. no webhook will be emitted if there is a publishing change to the online store and the webhook subscriber of the topic is a third-party app). Requires the read_publications scope.";
                }, {
                    readonly type: "product_publications/update";
                    readonly summary: "Occurs whenever a product publication is updated from the app that is subscribed to this webhook topic. Note that a webhook is only emitted when there are publishing changes to the app that is subscribed to the topic (ie. no webhook will be emitted if there is a publishing change to the online store and the webhook subscriber of the topic is a third-party app). Requires the read_publications scope.";
                }, {
                    readonly type: "products/create";
                    readonly summary: "Occurs whenever a product is created. Requires the read_products scope.";
                }, {
                    readonly type: "products/delete";
                    readonly summary: "Occurs whenever a product is deleted. Requires the read_products scope.";
                }, {
                    readonly type: "products/update";
                    readonly subscribe_as: "PRODUCTS_UPDATE";
                    readonly summary: "Occurs whenever a product is updated, ordered, or variants are added, removed or updated. Requires the read_products scope.";
                }, {
                    readonly type: "profiles/create";
                    readonly summary: "Occurs whenever a delivery profile is created. Requires at least one of the following scopes: read_shipping, read_assigned_shipping.";
                }, {
                    readonly type: "profiles/delete";
                    readonly summary: "Occurs whenever a delivery profile is deleted. Requires at least one of the following scopes: read_shipping, read_assigned_shipping.";
                }, {
                    readonly type: "profiles/update";
                    readonly summary: "Occurs whenever a delivery profile is updated. Requires at least one of the following scopes: read_shipping, read_assigned_shipping.";
                }, {
                    readonly type: "refunds/create";
                    readonly summary: "Occurs whenever a new refund is created without errors on an order, independent from the movement of money. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_buyer_membership_orders.";
                }, {
                    readonly type: "requested_order_edit/created";
                    readonly summary: "Occurs when a customer requests an edit on an order. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_buyer_membership_orders.";
                }, {
                    readonly type: "requested_order_edit/declined";
                    readonly summary: "Occurs when a requested order edit on an order is declined. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_buyer_membership_orders.";
                }, {
                    readonly type: "requested_order_edit/resolved";
                    readonly summary: "Occurs when a requested order edit on an order is resolved. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_buyer_membership_orders.";
                }, {
                    readonly type: "returns/approve";
                    readonly summary: "Occurs whenever a return is approved. This means Return.status is OPEN. Requires at least one of the following scopes: read_returns, read_marketplace_returns, read_buyer_membership_orders.";
                }, {
                    readonly type: "returns/cancel";
                    readonly summary: "Occurs whenever a return is canceled. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_returns, read_marketplace_returns, read_buyer_membership_orders.";
                }, {
                    readonly type: "returns/close";
                    readonly summary: "Occurs whenever a return is closed. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_returns, read_marketplace_returns, read_buyer_membership_orders.";
                }, {
                    readonly type: "returns/decline";
                    readonly summary: "Occurs whenever a return is declined. This means Return.status is DECLINED. Requires at least one of the following scopes: read_returns, read_marketplace_returns, read_buyer_membership_orders.";
                }, {
                    readonly type: "returns/process";
                    readonly summary: "Occurs whenever a return is processed. Requires at least one of the following scopes: read_returns, read_marketplace_returns, read_buyer_membership_orders.";
                }, {
                    readonly type: "returns/reopen";
                    readonly summary: "Occurs whenever a closed return is reopened. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_returns, read_marketplace_returns, read_buyer_membership_orders.";
                }, {
                    readonly type: "returns/request";
                    readonly summary: "Occurs whenever a return is requested. This means Return.status is REQUESTED. Requires at least one of the following scopes: read_returns, read_marketplace_returns, read_buyer_membership_orders.";
                }, {
                    readonly type: "returns/update";
                    readonly summary: "Occurs whenever a return is updated. Requires at least one of the following scopes: read_returns, read_marketplace_returns, read_buyer_membership_orders.";
                }, {
                    readonly type: "reverse_deliveries/attach_deliverable";
                    readonly summary: "Occurs whenever a deliverable is attached to a reverse delivery. This occurs when a reverse delivery is created or updated with delivery metadata. Metadata includes the delivery method, label, and tracking information associated with a reverse delivery. Requires at least one of the following scopes: read_returns, read_marketplace_returns.";
                }, {
                    readonly type: "reverse_fulfillment_orders/dispose";
                    readonly summary: "Occurs whenever a disposition is made on a reverse fulfillment order. This includes dispositions made on reverse deliveries that are associated with the reverse fulfillment order. Requires at least one of the following scopes: read_returns, read_marketplace_returns.";
                }, {
                    readonly type: "rollouts/create";
                    readonly summary: "Occurs when a rollout is created, including its initial treatments and attached changes. Requires the read_rollouts scope.";
                }, {
                    readonly type: "rollouts/delete";
                    readonly summary: "Occurs when a rollout is deleted. Archiving a rollout instead produces a rollouts/update notification. Requires the read_rollouts scope.";
                }, {
                    readonly type: "rollouts/resource_change_added";
                    readonly summary: "Occurs when a change is added to a rollout treatment. This does not indicate resource creation or activation. Requires the read_rollouts scope.";
                }, {
                    readonly type: "rollouts/resource_change_removed";
                    readonly summary: "Occurs when a change is removed from a rollout treatment. Other changes can still reference the same resource. Requires the read_rollouts scope.";
                }, {
                    readonly type: "rollouts/resource_change_updated";
                    readonly summary: "Occurs when a change in a rollout treatment targets a different resource. The change ID stays the same. Requires the read_rollouts scope.";
                }, {
                    readonly type: "rollouts/update";
                    readonly summary: "Occurs when a rollout changes lifecycle status or its configuration, treatments, or attached changes are updated. Also occurs when a change to another rollout alters this rollout's effective traffic allocation. That notification can arrive shortly after the other change, and this rollout's updated_at stays the same. Deliveries can be duplicated or arrive out of order, so query the rollout when you need its current state. Requires the read_rollouts scope.";
                }, {
                    readonly type: "scheduled_product_listings/add";
                    readonly summary: "Occurs whenever a product is scheduled to be published. Requires the read_product_listings scope.";
                }, {
                    readonly type: "scheduled_product_listings/remove";
                    readonly summary: "Occurs whenever a product is no longer scheduled to be published. Requires the read_product_listings scope.";
                }, {
                    readonly type: "scheduled_product_listings/update";
                    readonly summary: "Occurs whenever a product's scheduled availability date changes. Requires the read_product_listings scope.";
                }, {
                    readonly type: "segments/create";
                    readonly summary: "Occurs whenever a segment is created. Requires the read_customers scope.";
                }, {
                    readonly type: "segments/delete";
                    readonly summary: "Occurs whenever a segment is deleted. Requires the read_customers scope.";
                }, {
                    readonly type: "segments/update";
                    readonly summary: "Occurs whenever a segment is updated. Requires the read_customers scope.";
                }, {
                    readonly type: "selling_plan_groups/create";
                    readonly summary: "Notifies when a SellingPlanGroup is created. Requires the read_products scope.";
                }, {
                    readonly type: "selling_plan_groups/delete";
                    readonly summary: "Notifies when a SellingPlanGroup is deleted. Requires the read_products scope.";
                }, {
                    readonly type: "selling_plan_groups/update";
                    readonly summary: "Notifies when a SellingPlanGroup is updated. Requires the read_products scope.";
                }, {
                    readonly type: "shipping_addresses/create";
                    readonly summary: "Occurs whenever a shipping address is created. Requires the read_shipping scope.";
                }, {
                    readonly type: "shipping_addresses/update";
                    readonly summary: "Occurs whenever a shipping address is updated. Requires the read_shipping scope.";
                }, {
                    readonly type: "shop/redact";
                    readonly summary: "Requests to delete shop data: sent 48 hours after a store owner uninstalls the app. A mandatory compliance topic, subscribed in the app configuration file or Partner Dashboard.";
                }, {
                    readonly type: "shop/update";
                    readonly summary: "Occurs whenever a shop is updated.";
                }, {
                    readonly type: "subscription_billing_attempts/challenged";
                    readonly summary: "Occurs when the financial institution challenges the subscription billing attempt charge as per 3D Secure. Requires the read_own_subscription_contracts scope.";
                }, {
                    readonly type: "subscription_billing_attempts/failure";
                    readonly summary: "Occurs whenever a subscription billing attempt fails. Requires the read_own_subscription_contracts scope.";
                }, {
                    readonly type: "subscription_billing_attempts/success";
                    readonly summary: "Occurs whenever a subscription billing attempt succeeds. Requires the read_own_subscription_contracts scope.";
                }, {
                    readonly type: "subscription_billing_cycle_edits/create";
                    readonly summary: "Occurs whenever a subscription contract billing cycle is edited. Requires the read_own_subscription_contracts scope.";
                }, {
                    readonly type: "subscription_billing_cycle_edits/delete";
                    readonly summary: "Occurs whenever a subscription contract billing cycle edit is deleted. Requires the read_own_subscription_contracts scope.";
                }, {
                    readonly type: "subscription_billing_cycle_edits/update";
                    readonly summary: "Occurs whenever a subscription contract billing cycle edit is updated. Requires the read_own_subscription_contracts scope.";
                }, {
                    readonly type: "subscription_billing_cycles/skip";
                    readonly summary: "Occurs whenever a subscription contract billing cycle is skipped. Requires the read_own_subscription_contracts scope.";
                }, {
                    readonly type: "subscription_billing_cycles/unskip";
                    readonly summary: "Occurs whenever a subscription contract billing cycle is unskipped. Requires the read_own_subscription_contracts scope.";
                }, {
                    readonly type: "subscription_contracts/activate";
                    readonly summary: "Occurs when a subscription contract is activated. Requires the read_own_subscription_contracts scope.";
                }, {
                    readonly type: "subscription_contracts/cancel";
                    readonly summary: "Occurs when a subscription contract is canceled. Requires the read_own_subscription_contracts scope.";
                }, {
                    readonly type: "subscription_contracts/create";
                    readonly summary: "Occurs whenever a subscription contract is created. Requires the read_own_subscription_contracts scope.";
                }, {
                    readonly type: "subscription_contracts/expire";
                    readonly summary: "Occurs when a subscription contract expires. Requires the read_own_subscription_contracts scope.";
                }, {
                    readonly type: "subscription_contracts/fail";
                    readonly summary: "Occurs when a subscription contract is failed. Requires the read_own_subscription_contracts scope.";
                }, {
                    readonly type: "subscription_contracts/pause";
                    readonly summary: "Occurs when a subscription contract is paused. Requires the read_own_subscription_contracts scope.";
                }, {
                    readonly type: "subscription_contracts/update";
                    readonly summary: "Occurs whenever a subscription contract is updated. Requires the read_own_subscription_contracts scope.";
                }, {
                    readonly type: "tax_services/create";
                    readonly summary: "Occurs whenever a tax service is created. Requires the read_taxes scope.";
                }, {
                    readonly type: "tax_services/update";
                    readonly summary: "Occurs whenever a tax service is updated. Requires the read_taxes scope.";
                }, {
                    readonly type: "tender_transactions/create";
                    readonly summary: "Occurs when a tender transaction is created. Requires the read_orders scope.";
                }, {
                    readonly type: "themes/create";
                    readonly summary: "Occurs whenever a theme is created. Does not occur when theme files are created. Requires the read_themes scope.";
                }, {
                    readonly type: "themes/delete";
                    readonly summary: "Occurs whenever a theme is deleted. Does not occur when theme files are deleted. Requires the read_themes scope.";
                }, {
                    readonly type: "themes/publish";
                    readonly summary: "Occurs whenever a theme with the main or mobile (deprecated) role is published. Requires the read_themes scope.";
                }, {
                    readonly type: "themes/update";
                    readonly summary: "Occurs whenever a theme is updated. Does not occur when theme files are updated. Requires the read_themes scope.";
                }, {
                    readonly type: "variants/in_stock";
                    readonly summary: "Occurs whenever a variant becomes in stock. Online channels receive this webhook only when the variant becomes in stock online. Requires the read_products scope.";
                }, {
                    readonly type: "variants/out_of_stock";
                    readonly summary: "Occurs whenever a variant becomes out of stock. Online channels receive this webhook only when the variant becomes out of stock online. Requires the read_products scope.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "shop";
            readonly label: "Store subdomain";
            readonly placeholder: "your-development-store";
            readonly help: "The first part of your store's myshopify.com address. If the address is your-development-store.myshopify.com, enter your-development-store.";
            readonly pattern: "^[a-zA-Z0-9][a-zA-Z0-9-]*$";
        }];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Admin API access token";
                readonly permissions: "Whatever access scopes the store granted to the app the token belongs to, such as reading or changing products, orders and customers, on this one store. A token from a custom app created in the Shopify admin does not expire: it works until the app is uninstalled or its client secret is revoked. Treat it like a password.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Admin API access token";
                    readonly secret: true;
                    readonly placeholder: "shpat_...";
                    readonly help: "For a custom app that was created in the Shopify admin (Shopify lists these as legacy custom apps): go to Settings, Apps and sales channels, Develop apps, open the app, and on the Admin API access token card choose Reveal token once. Shopify shows it only once, and no longer lets you create such apps. For an app made in the Dev Dashboard, Shopify shows no token in the Shopify admin: the app requests one programmatically, and that token expires (after 24 hours with the client credentials grant), so one pasted here stops working when it expires.";
                }];
            };
            readonly client_secret: {
                readonly type: "secret";
                readonly label: "App client secret";
                readonly permissions: "Used here only to prove a webhook came from Shopify. It is the client secret of your Shopify app, the same secret that app uses with its client ID to obtain access tokens for the stores it is installed on, so keep it as safe as a token.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Client secret";
                    readonly secret: true;
                    readonly help: "The client secret of the app whose webhook subscription points here: in the Dev Dashboard, open Apps, select the app, choose Settings, and copy it under Credentials. If you rotate the secret, keep the old one here until you revoke it: Shopify signs webhooks with the app's oldest unrevoked client secret.";
                }];
            };
            readonly app: {
                readonly type: "client_credentials";
                readonly label: "App client ID and secret";
                readonly permissions: "Acts as your own Shopify app on one of your own stores, with no person signing in: whatever access scopes the store granted to the app's installation. Shopify only allows this when the app and the store belong to the same Shopify organization, and the token it issues expires after 24 hours and is asked for again.";
                readonly token_url: "https://{shop}.myshopify.com/admin/oauth/access_token";
                readonly scopes: readonly [];
                readonly client: {
                    readonly setup: readonly ["In the Dev Dashboard (dev.shopify.com/dashboard), choose Apps and create or open an app that belongs to the same Shopify organization as your store. Select its access scopes in a version, release it, and install the app on your store.", "Open the app's Settings and copy the Client ID and the Client secret under Credentials.", "Enter them as the client ID and client secret below, with the store subdomain."];
                };
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.shopify.com/brand-assets", "https://www.shopify.com"];
            };
            readonly api: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://shopify.dev/docs/api/admin-graphql/2026-10/queries/shop", "https://shopify.dev/docs/api/admin-graphql/latest", "https://shopify.dev/docs/api/usage/authentication.md", "https://shopify.dev/docs/apps/build/authentication-authorization/access-tokens", "https://shopify.dev/docs/api/usage/versioning", "https://shopify.dev/docs/api/admin-rest"];
            };
            readonly credentials: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://shopify.dev/docs/apps/build/authentication-authorization/client-credentials-grant", "https://shopify.dev/docs/apps/build/authentication-authorization/legacy/admin-custom-apps", "https://shopify.dev/docs/apps/build/authentication-authorization/access-tokens", "https://shopify.dev/docs/apps/build/authentication-authorization/manage-credentials", "https://shopify.dev/docs/apps/build/authentication-authorization/authenticate-standalone-apps.md", "https://shopify.dev/docs/api/admin-rest"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://shopify.dev/docs/apps/build/webhooks/verify-deliveries", "https://github.com/Shopify/shopify-app-js/blob/main/packages/apps/shopify-api/docs/guides/webhooks.md", "https://shopify.dev/docs/apps/build/webhooks/delivery-structure", "https://shopify.dev/docs/api/webhooks/latest.md", "https://shopify.dev/docs/apps/build/webhooks/subscribe.md", "https://shopify.dev/docs/apps/build/webhooks.md", "https://shopify.dev/docs/apps/build/dev-dashboard/create-apps-using-dev-dashboard.md", "https://shopify.dev/docs/api/admin-graphql/latest/enums/WebhookSubscriptionTopic.md", "https://shopify.dev/docs/apps/build/compliance/privacy-law-compliance.md", "https://shopify.dev/docs/api/events/latest.md", "https://shopify.dev/docs/api/admin-graphql/latest/mutations/webhookSubscriptionCreate.md", "https://shopify.dev/docs/api/admin-graphql/latest/mutations/webhookSubscriptionDelete.md", "https://shopify.dev/docs/api/admin-graphql/latest/input-objects/WebhookSubscriptionInput.md"];
                readonly quote: "compute HMAC-SHA256 of the raw request body using your app's client secret as the key";
            };
            readonly cli: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://shopify.dev/docs/api/shopify-cli", "https://shopify.dev/docs/api/shopify-cli/theme/theme-push", "https://shopify.dev/docs/storefronts/themes/tools/cli/ci-cd"];
            };
        };
    };
};
export default _default;
