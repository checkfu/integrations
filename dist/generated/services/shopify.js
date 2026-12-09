export default {
    "format": 1,
    "id": "shopify",
    "name": "Shopify",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "shopify.com",
        "categories": [
            "commerce"
        ],
        "surfaces": {
            "api": {
                "type": "graphql",
                "url": "https://{shop}.myshopify.com/admin/api/2026-10/graphql.json",
                "base_url": "https://{shop}.myshopify.com",
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "X-Shopify-Access-Token",
                            "value": "{token}"
                        }
                    },
                    {
                        "credential": "app",
                        "send": {
                            "header": "X-Shopify-Access-Token",
                            "value": "{access_token}"
                        }
                    }
                ],
                "check": {
                    "request": "POST /admin/api/2026-10/graphql.json",
                    "body": {
                        "query": "{ shop { myshopifyDomain } }"
                    },
                    "account": "{data.shop.myshopifyDomain}",
                    "examples": [
                        {
                            "credential": "access_token",
                            "settings": {
                                "shop": "fixture-shop"
                            },
                            "credential_values": {
                                "token": "fixture-access-token"
                            },
                            "request": {
                                "method": "POST",
                                "url": "https://fixture-shop.myshopify.com/admin/api/2026-10/graphql.json",
                                "body": {
                                    "query": "{ shop { myshopifyDomain } }"
                                }
                            },
                            "auth_headers": {
                                "X-Shopify-Access-Token": "fixture-access-token"
                            },
                            "response": {
                                "body": {
                                    "data": {
                                        "shop": {
                                            "myshopifyDomain": "fixture-shop.myshopify.com"
                                        }
                                    }
                                },
                                "account": "fixture-shop.myshopify.com"
                            },
                            "refused_responses": [
                                {
                                    "errors": [
                                        {
                                            "message": "Access denied"
                                        }
                                    ]
                                }
                            ]
                        }
                    ]
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "client_secret"
                    }
                ],
                "requires": "A Shopify app installed on the store, holding the access scope that each topic you subscribe to requires (Shopify's Webhooks reference lists the scope for every topic). Creating an app in the Dev Dashboard needs a user with app development permissions.",
                "setup": [
                    "Open the Dev Dashboard (dev.shopify.com/dashboard), choose Apps, and select the app that is installed on your store. To make one, choose Create app, then Start from Dev Dashboard, name it, create a version whose Scopes cover the topics you want, choose Release, and then Install app on your store.",
                    "Subscribe the app to the webhook topics you want, such as orders/create, with this address as the destination: {events_url}",
                    "Shopify documents two ways to subscribe. With Shopify CLI, add a [[webhooks.subscriptions]] block to the app's shopify.app.toml, with topics set to the list of topics and uri set to the address above, then run shopify app deploy. Or call the GraphQL Admin API mutation webhookSubscriptionCreate with the topic (written like ORDERS_CREATE) and a webhookSubscription whose uri is the address above.",
                    "Use a webhook subscription, not an [[events.subscription]] block. Shopify's newer Events deliveries carry differently named headers and are not accepted here.",
                    "In the Dev Dashboard, open the app's Settings and copy the Client secret under Credentials into the box below."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "X-Shopify-Hmac-Sha256",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{header.X-Shopify-Topic}",
                "event_id": "{header.X-Shopify-Webhook-Id}",
                "subscribe": {
                    "credential": "access_token",
                    "request": "POST /admin/api/2026-10/graphql.json",
                    "require_events": true,
                    "types_as": "single",
                    "event_types": [
                        "orders/create",
                        "products/update"
                    ],
                    "body": {
                        "query": "mutation RegisterWebhook($topic: WebhookSubscriptionTopic!, $input: WebhookSubscriptionInput!) { webhookSubscriptionCreate(topic: $topic, webhookSubscription: $input) { webhookSubscription { id topic uri } userErrors { message } } }",
                        "variables": {
                            "topic": "{types}",
                            "input": {
                                "uri": "{events_url}"
                            }
                        }
                    },
                    "id": "{data.webhookSubscriptionCreate.webhookSubscription.id}",
                    "response_callback_url": "data.webhookSubscriptionCreate.webhookSubscription.uri",
                    "response_events": "data.webhookSubscriptionCreate.webhookSubscription.topic",
                    "response_events_format": "single",
                    "expect": {
                        "data.webhookSubscriptionCreate.userErrors": []
                    },
                    "secret": {
                        "held": true
                    },
                    "unsubscribe": "POST /admin/api/2026-10/graphql.json",
                    "unsubscribe_body": {
                        "query": "mutation RemoveWebhook($id: ID!) { webhookSubscriptionDelete(id: $id) { deletedWebhookSubscriptionId userErrors { message } } }",
                        "variables": {
                            "id": "{subscription_id}"
                        }
                    },
                    "unsubscribe_response_id": "data.webhookSubscriptionDelete.deletedWebhookSubscriptionId",
                    "unsubscribe_expect": {
                        "data.webhookSubscriptionDelete.userErrors": []
                    },
                    "response_example": {
                        "source": "https://shopify.dev/docs/api/admin-graphql/2026-10/mutations/webhookSubscriptionCreate",
                        "request_url": "https://example.com/webhooks",
                        "request_events": [
                            "orders/create"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://fixture-shop.myshopify.com/admin/api/2026-10/graphql.json",
                            "settings": {
                                "shop": "fixture-shop"
                            },
                            "body": {
                                "query": "mutation RegisterWebhook($topic: WebhookSubscriptionTopic!, $input: WebhookSubscriptionInput!) { webhookSubscriptionCreate(topic: $topic, webhookSubscription: $input) { webhookSubscription { id topic uri } userErrors { message } } }",
                                "variables": {
                                    "topic": "ORDERS_CREATE",
                                    "input": {
                                        "uri": "https://example.com/webhooks"
                                    }
                                }
                            }
                        },
                        "body": {
                            "data": {
                                "webhookSubscriptionCreate": {
                                    "webhookSubscription": {
                                        "id": "gid://shopify/WebhookSubscription/8589934626",
                                        "topic": "ORDERS_CREATE",
                                        "uri": "https://example.com/webhooks"
                                    },
                                    "userErrors": []
                                }
                            }
                        },
                        "cleanup_request": {
                            "method": "POST",
                            "url": "https://fixture-shop.myshopify.com/admin/api/2026-10/graphql.json",
                            "body": {
                                "query": "mutation RemoveWebhook($id: ID!) { webhookSubscriptionDelete(id: $id) { deletedWebhookSubscriptionId userErrors { message } } }",
                                "variables": {
                                    "id": "gid://shopify/WebhookSubscription/8589934626"
                                }
                            }
                        },
                        "cleanup_response": {
                            "source": "https://shopify.dev/docs/api/admin-graphql/2026-10/mutations/webhookSubscriptionDelete",
                            "status": 200,
                            "body": {
                                "data": {
                                    "webhookSubscriptionDelete": {
                                        "deletedWebhookSubscriptionId": "gid://shopify/WebhookSubscription/8589934626",
                                        "userErrors": []
                                    }
                                }
                            }
                        }
                    }
                },
                "types": [
                    {
                        "type": "app/scopes_update",
                        "summary": "Occurs whenever the access scopes of any installation are modified. Allows apps to keep track of the granted access scopes of their installations."
                    },
                    {
                        "type": "app/uninstalled",
                        "summary": "Occurs whenever a shop has uninstalled the app."
                    },
                    {
                        "type": "app_purchases_one_time/update",
                        "summary": "Occurs whenever a one-time app charge is updated."
                    },
                    {
                        "type": "app_subscriptions/approaching_capped_amount",
                        "summary": "Occurs when the balance used on an app subscription crosses 90% of the capped amount."
                    },
                    {
                        "type": "app_subscriptions/update",
                        "summary": "Occurs whenever an app subscription is updated."
                    },
                    {
                        "type": "audit_events/admin_api_activity",
                        "summary": "Triggers for each auditable Admin API request. This topic is limited to one active subscription per Plus store and requires the use of Google Cloud Pub/Sub or AWS EventBridge. Requires the read_audit_events scope."
                    },
                    {
                        "type": "bulk_operations/finish",
                        "summary": "Notifies when a Bulk Operation finishes."
                    },
                    {
                        "type": "carts/create",
                        "summary": "Occurs when a cart is created in the online store. Other types of carts aren't supported. For example, the webhook doesn't support carts that are created in a custom storefront. Requires the read_orders scope."
                    },
                    {
                        "type": "carts/update",
                        "summary": "Occurs when a cart is updated in the online store. Other types of carts aren't supported. For example, the webhook doesn't support carts that are updated in a custom storefront. Requires the read_orders scope."
                    },
                    {
                        "type": "channels/delete",
                        "summary": "Occurs whenever a channel is deleted. Requires the read_publications scope."
                    },
                    {
                        "type": "checkouts/create",
                        "summary": "Occurs whenever a checkout is created. Starting December 1, 2026 for public apps, and January 1, 2027 for custom apps, abandoned_checkout_url is left out of the payload for apps without access to all four protected customer fields (name, email, phone, and address). The rest of the payload is unchanged. Requires the read_orders scope."
                    },
                    {
                        "type": "checkouts/delete",
                        "summary": "Occurs whenever a checkout is deleted. Requires the read_orders scope."
                    },
                    {
                        "type": "checkouts/update",
                        "summary": "Occurs whenever a checkout is updated. Starting December 1, 2026 for public apps, and January 1, 2027 for custom apps, abandoned_checkout_url is left out of the payload for apps without access to all four protected customer fields (name, email, phone, and address). The rest of the payload is unchanged. Requires the read_orders scope."
                    },
                    {
                        "type": "collection_listings/add",
                        "summary": "Occurs whenever a collection listing is added. Requires the read_product_listings scope."
                    },
                    {
                        "type": "collection_listings/remove",
                        "summary": "Occurs whenever a collection listing is removed. Requires the read_product_listings scope."
                    },
                    {
                        "type": "collection_listings/update",
                        "summary": "Occurs whenever a collection listing is updated. Requires the read_product_listings scope."
                    },
                    {
                        "type": "collection_publications/create",
                        "summary": "Occurs whenever a collection publication listing is created. Requires the read_publications scope."
                    },
                    {
                        "type": "collection_publications/delete",
                        "summary": "Occurs whenever a collection publication listing is deleted. Requires the read_publications scope."
                    },
                    {
                        "type": "collection_publications/update",
                        "summary": "Occurs whenever a collection publication listing is updated. Requires the read_publications scope."
                    },
                    {
                        "type": "collections/create",
                        "summary": "Occurs whenever a collection is created. Requires the read_products scope."
                    },
                    {
                        "type": "collections/delete",
                        "summary": "Occurs whenever a collection is deleted. Requires the read_products scope."
                    },
                    {
                        "type": "collections/update",
                        "summary": "Occurs whenever a collection is updated, including when a product is manually added or removed from the collection or when the collection rules change. Occurs once if multiple products are manually added or removed from a collection at the same time. Not fired when attribute changes affect whether a product matches a collection's rules. Requires the read_products scope."
                    },
                    {
                        "type": "companies/create",
                        "summary": "Occurs whenever a company is created. Requires at least one of the following scopes: read_customers, read_companies."
                    },
                    {
                        "type": "companies/delete",
                        "summary": "Occurs whenever a company is deleted. Requires at least one of the following scopes: read_customers, read_companies."
                    },
                    {
                        "type": "companies/update",
                        "summary": "Occurs whenever a company is updated. Requires at least one of the following scopes: read_customers, read_companies."
                    },
                    {
                        "type": "company_contact_roles/assign",
                        "summary": "Occurs whenever a role is assigned to a contact at a location. Requires at least one of the following scopes: read_customers, read_companies."
                    },
                    {
                        "type": "company_contact_roles/revoke",
                        "summary": "Occurs whenever a role is revoked from a contact at a location. Requires at least one of the following scopes: read_customers, read_companies."
                    },
                    {
                        "type": "company_contacts/create",
                        "summary": "Occurs whenever a company contact is created. Requires at least one of the following scopes: read_customers, read_companies."
                    },
                    {
                        "type": "company_contacts/delete",
                        "summary": "Occurs whenever a company contact is deleted. Requires at least one of the following scopes: read_customers, read_companies."
                    },
                    {
                        "type": "company_contacts/update",
                        "summary": "Occurs whenever a company contact is updated. Requires at least one of the following scopes: read_customers, read_companies."
                    },
                    {
                        "type": "company_locations/create",
                        "summary": "Occurs whenever a company location is created. Requires at least one of the following scopes: read_customers, read_companies."
                    },
                    {
                        "type": "company_locations/delete",
                        "summary": "Occurs whenever a company location is deleted. Requires at least one of the following scopes: read_customers, read_companies."
                    },
                    {
                        "type": "company_locations/update",
                        "summary": "Occurs whenever a company location is updated. Requires at least one of the following scopes: read_customers, read_companies."
                    },
                    {
                        "type": "customer.joined_segment",
                        "summary": "Triggers when a customer joins a segment. Requires the read_customers scope."
                    },
                    {
                        "type": "customer.left_segment",
                        "summary": "Triggers when a customer leaves a segment. Requires the read_customers scope."
                    },
                    {
                        "type": "customer.tags_added",
                        "summary": "Triggers when tags are added to a customer. Requires the read_customers scope."
                    },
                    {
                        "type": "customer.tags_removed",
                        "summary": "Triggers when tags are removed from a customer. Requires the read_customers scope."
                    },
                    {
                        "type": "customer_account_settings/update",
                        "summary": "Triggers when merchants change customer account setting."
                    },
                    {
                        "type": "customer_groups/create",
                        "summary": "Occurs whenever a customer saved search is created. Requires the read_customers scope."
                    },
                    {
                        "type": "customer_groups/delete",
                        "summary": "Occurs whenever a customer saved search is deleted. Requires the read_customers scope."
                    },
                    {
                        "type": "customer_groups/update",
                        "summary": "Occurs whenever a customer saved search is updated. Requires the read_customers scope."
                    },
                    {
                        "type": "customer_payment_methods/create",
                        "summary": "Occurs whenever a customer payment method is created. Requires the read_customer_payment_methods scope."
                    },
                    {
                        "type": "customer_payment_methods/revoke",
                        "summary": "Occurs whenever a customer payment method is revoked. Requires the read_customer_payment_methods scope."
                    },
                    {
                        "type": "customer_payment_methods/update",
                        "summary": "Occurs whenever a customer payment method is updated. Requires the read_customer_payment_methods scope."
                    },
                    {
                        "type": "customers/create",
                        "summary": "Occurs whenever a customer is created. Requires the read_customers scope."
                    },
                    {
                        "type": "customers/data_request",
                        "summary": "Requests to view stored customer data: sent when a customer asks a store owner for their data, to apps granted access to customer or order data. A mandatory compliance topic, subscribed in the app configuration file or Partner Dashboard."
                    },
                    {
                        "type": "customers/delete",
                        "summary": "Occurs whenever a customer is deleted. Requires the read_customers scope."
                    },
                    {
                        "type": "customers/disable",
                        "summary": "Occurs whenever a customer account is disabled. Requires the read_customers scope."
                    },
                    {
                        "type": "customers/enable",
                        "summary": "Occurs whenever a customer account is enabled, including first sign-ins. Requires the read_customers scope."
                    },
                    {
                        "type": "customers/merge",
                        "summary": "Triggers when two customers are merged. Requires the read_customer_merge scope."
                    },
                    {
                        "type": "customers/purchasing_summary",
                        "summary": "Occurs when a customer sales history change. Requires the read_customers scope."
                    },
                    {
                        "type": "customers/redact",
                        "summary": "Requests to delete customer data: sent 5 days after a store owner asks for a customer's data to be deleted, to apps granted access to customer or order data. A mandatory compliance topic, subscribed in the app configuration file or Partner Dashboard."
                    },
                    {
                        "type": "customers/update",
                        "summary": "Occurs whenever a customer is updated. Requires the read_customers scope."
                    },
                    {
                        "type": "customers_email_marketing_consent/update",
                        "summary": "Occurs whenever a customer's email marketing consent is updated. Requires the read_customers scope."
                    },
                    {
                        "type": "customers_marketing_consent/update",
                        "summary": "Occurs whenever a customer's SMS marketing consent is updated. Requires the read_customers scope."
                    },
                    {
                        "type": "customers_whats_app_marketing_consent/update",
                        "summary": "Occurs whenever a customer's WhatsApp marketing consent is updated. Requires the read_customers scope."
                    },
                    {
                        "type": "delivery_promise_settings/update",
                        "summary": "Occurs when a promise setting is updated. Requires the read_shipping scope."
                    },
                    {
                        "type": "discounts/create",
                        "summary": "Occurs whenever a discount is created. Requires the read_discounts scope."
                    },
                    {
                        "type": "discounts/delete",
                        "summary": "Occurs whenever a discount is deleted. Requires the read_discounts scope."
                    },
                    {
                        "type": "discounts/redeemcode_added",
                        "summary": "Occurs whenever a redeem code is added to a code discount. Requires the read_discounts scope."
                    },
                    {
                        "type": "discounts/redeemcode_removed",
                        "summary": "Occurs whenever a redeem code on a code discount is deleted. Requires the read_discounts scope."
                    },
                    {
                        "type": "discounts/update",
                        "summary": "Occurs whenever a discount is updated. Requires the read_discounts scope."
                    },
                    {
                        "type": "disputes/create",
                        "summary": "Occurs whenever a dispute is created. Requires the read_shopify_payments_disputes scope."
                    },
                    {
                        "type": "disputes/update",
                        "summary": "Occurs whenever a dispute is updated. Requires the read_shopify_payments_disputes scope."
                    },
                    {
                        "type": "domains/create",
                        "summary": "Occurs whenever a domain is created."
                    },
                    {
                        "type": "domains/destroy",
                        "summary": "Occurs whenever a domain is destroyed."
                    },
                    {
                        "type": "domains/update",
                        "summary": "Occurs whenever a domain is updated."
                    },
                    {
                        "type": "draft_orders/create",
                        "summary": "Occurs whenever a draft order is created. Requires the read_draft_orders scope."
                    },
                    {
                        "type": "draft_orders/delete",
                        "summary": "Occurs whenever a draft order is deleted. Requires the read_draft_orders scope."
                    },
                    {
                        "type": "draft_orders/update",
                        "summary": "Occurs whenever a draft order is updated. Requires the read_draft_orders scope."
                    },
                    {
                        "type": "finance_app_staff_member/delete",
                        "summary": "Triggers when a staff with access to all or some finance app has been removed. Requires the read_financial_kyc_information scope."
                    },
                    {
                        "type": "finance_app_staff_member/grant",
                        "summary": "Triggers when a staff is granted access to all or some finance app. Requires the read_financial_kyc_information scope."
                    },
                    {
                        "type": "finance_app_staff_member/revoke",
                        "summary": "Triggers when a staff's access to all or some finance app has been revoked. Requires the read_financial_kyc_information scope."
                    },
                    {
                        "type": "finance_app_staff_member/update",
                        "summary": "Triggers when a staff's information has been updated. Requires the read_financial_kyc_information scope."
                    },
                    {
                        "type": "finance_kyc_information/update",
                        "summary": "Occurs whenever shop's finance KYC information was updated. Requires the read_financial_kyc_information scope."
                    },
                    {
                        "type": "fulfillment_events/create",
                        "summary": "Occurs whenever a fulfillment event is created. Requires the read_fulfillments scope."
                    },
                    {
                        "type": "fulfillment_events/delete",
                        "summary": "Occurs whenever a fulfillment event is deleted. Requires the read_fulfillments scope."
                    },
                    {
                        "type": "fulfillment_holds/added",
                        "summary": "Occurs each time that a hold is added to a fulfillment order. For cases where multiple holds are applied to a fulfillment order, this webhook will trigger after each hold is applied. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders."
                    },
                    {
                        "type": "fulfillment_holds/released",
                        "summary": "Occurs each time that a hold is released from a fulfillment order. For cases where multiple holds are released from a fulfillment order a the same time, this webhook will trigger for each released hold. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders."
                    },
                    {
                        "type": "fulfillment_orders/cancellation_request_accepted",
                        "summary": "Occurs when a 3PL accepts a fulfillment cancellation request, received from a merchant. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders."
                    },
                    {
                        "type": "fulfillment_orders/cancellation_request_rejected",
                        "summary": "Occurs when a 3PL rejects a fulfillment cancellation request, received from a merchant. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders."
                    },
                    {
                        "type": "fulfillment_orders/cancellation_request_submitted",
                        "summary": "Occurs when a merchant requests a fulfillment request to be cancelled after that request was approved by a 3PL. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders."
                    },
                    {
                        "type": "fulfillment_orders/cancelled",
                        "summary": "Occurs when a fulfillment order is cancelled. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders."
                    },
                    {
                        "type": "fulfillment_orders/fulfillment_request_accepted",
                        "summary": "Occurs when a fulfillment service accepts a request to fulfill a fulfillment order. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders."
                    },
                    {
                        "type": "fulfillment_orders/fulfillment_request_rejected",
                        "summary": "Occurs when a 3PL rejects a fulfillment request that was sent by a merchant. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders."
                    },
                    {
                        "type": "fulfillment_orders/fulfillment_request_submitted",
                        "summary": "Occurs when a merchant submits a fulfillment request to a 3PL. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders."
                    },
                    {
                        "type": "fulfillment_orders/fulfillment_service_failed_to_complete",
                        "summary": "Occurs when a fulfillment service intends to close an in_progress fulfillment order. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders."
                    },
                    {
                        "type": "fulfillment_orders/hold_released",
                        "summary": "Occurs when a fulfillment order is released and is no longer on hold. If a fulfillment order has multiple holds then this webhook will only be triggered once when the last hold is released and the status of the fulfillment order is no longer ON_HOLD. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders."
                    },
                    {
                        "type": "fulfillment_orders/line_items_prepared_for_local_delivery",
                        "summary": "Occurs whenever a fulfillment order's line items are prepared for local delivery. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders."
                    },
                    {
                        "type": "fulfillment_orders/line_items_prepared_for_pickup",
                        "summary": "Triggers when one or more of the line items for a fulfillment order are prepared for pickup. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders."
                    },
                    {
                        "type": "fulfillment_orders/manually_reported_progress_stopped",
                        "summary": "Occurs when a fulfillment order that has previously been manually marked as in progress is marked back as open. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders."
                    },
                    {
                        "type": "fulfillment_orders/merged",
                        "summary": "Occurs when multiple fulfillment orders are merged into a single fulfillment order. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders."
                    },
                    {
                        "type": "fulfillment_orders/moved",
                        "summary": "Occurs whenever the location which is assigned to fulfill one or more fulfillment order line items is changed. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders."
                    },
                    {
                        "type": "fulfillment_orders/order_routing_complete",
                        "summary": "Occurs when an order has finished being routed and it's fulfillment orders assigned to a fulfillment service's location. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_buyer_membership_orders, read_marketplace_fulfillment_orders."
                    },
                    {
                        "type": "fulfillment_orders/placed_on_hold",
                        "summary": "Occurs when a fulfillment order transitions to the ON_HOLD status For cases where multiple holds are applied to a fulfillment order, this webhook will only trigger once when the first hold is applied and the fulfillment order status changes to ON_HOLD. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders."
                    },
                    {
                        "type": "fulfillment_orders/progress_reported",
                        "summary": "Occurs when progress is reported for a fulfillment order. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders."
                    },
                    {
                        "type": "fulfillment_orders/rescheduled",
                        "summary": "Triggers when a fulfillment order is rescheduled. Fulfillment orders may be merged if they have the same fulfillAt datetime. If the fulfillment order is merged then the resulting fulfillment order will be indicated in the webhook body. Otherwise it will be the original fulfillment order with an updated fulfill_at datetime. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders."
                    },
                    {
                        "type": "fulfillment_orders/scheduled_fulfillment_order_ready",
                        "summary": "Occurs whenever a fulfillment order which was scheduled becomes due. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders, read_marketplace_fulfillment_orders."
                    },
                    {
                        "type": "fulfillment_orders/split",
                        "summary": "Occurs when a fulfillment order is split into multiple fulfillment orders. Requires at least one of the following scopes: read_merchant_managed_fulfillment_orders, read_assigned_fulfillment_orders, read_third_party_fulfillment_orders."
                    },
                    {
                        "type": "fulfillments/create",
                        "summary": "Occurs whenever a fulfillment is created. Requires at least one of the following scopes: read_fulfillments, read_marketplace_orders."
                    },
                    {
                        "type": "fulfillments/update",
                        "summary": "Occurs whenever a fulfillment is updated. Requires at least one of the following scopes: read_fulfillments, read_marketplace_orders."
                    },
                    {
                        "type": "inventory_items/create",
                        "summary": "Occurs whenever an inventory item is created. Requires at least one of the following scopes: read_inventory, read_products."
                    },
                    {
                        "type": "inventory_items/delete",
                        "summary": "Occurs whenever an inventory item is deleted. Requires at least one of the following scopes: read_inventory, read_products."
                    },
                    {
                        "type": "inventory_items/update",
                        "summary": "Occurs whenever an inventory item is updated. Requires at least one of the following scopes: read_inventory, read_products."
                    },
                    {
                        "type": "inventory_levels/connect",
                        "summary": "Occurs whenever an inventory level is connected. Requires the read_inventory scope."
                    },
                    {
                        "type": "inventory_levels/disconnect",
                        "summary": "Occurs whenever an inventory level is disconnected. Requires the read_inventory scope."
                    },
                    {
                        "type": "inventory_levels/update",
                        "summary": "Occurs whenever an inventory level is updated. Requires the read_inventory scope."
                    },
                    {
                        "type": "inventory_shipments/add_items",
                        "summary": "Occurs whenever items are added to a shipment. Requires the read_inventory_shipments scope."
                    },
                    {
                        "type": "inventory_shipments/create",
                        "summary": "Triggers when a shipment is created. Requires the read_inventory_shipments scope."
                    },
                    {
                        "type": "inventory_shipments/delete",
                        "summary": "Triggers when a shipment is deleted. Requires the read_inventory_shipments scope."
                    },
                    {
                        "type": "inventory_shipments/mark_in_transit",
                        "summary": "Triggers when a shipment is marked as in transit. Requires the read_inventory_shipments scope."
                    },
                    {
                        "type": "inventory_shipments/receive_items",
                        "summary": "Triggers when items on a shipment are received. Requires the read_inventory_shipments_received_items scope."
                    },
                    {
                        "type": "inventory_shipments/remove_items",
                        "summary": "Occurs whenever items are removed from a shipment. Requires the read_inventory_shipments scope."
                    },
                    {
                        "type": "inventory_shipments/update_item_quantities",
                        "summary": "Occurs whenever quantities change on a shipment. Requires the read_inventory_shipments scope."
                    },
                    {
                        "type": "inventory_shipments/update_tracking",
                        "summary": "Triggers when tracking info on a shipment is updated. Requires the read_inventory_shipments scope."
                    },
                    {
                        "type": "inventory_transfers/add_items",
                        "summary": "Occurs any time items are added to a transfer. Requires the read_inventory_transfers scope."
                    },
                    {
                        "type": "inventory_transfers/cancel",
                        "summary": "Triggers when a transfer is canceled. Requires the read_inventory_transfers scope."
                    },
                    {
                        "type": "inventory_transfers/complete",
                        "summary": "Triggers when a transfer is completed. Requires the read_inventory_transfers scope."
                    },
                    {
                        "type": "inventory_transfers/ready_to_ship",
                        "summary": "Triggers when a transfer is marked as ready to ship. Requires the read_inventory_transfers scope."
                    },
                    {
                        "type": "inventory_transfers/remove_items",
                        "summary": "Occurs any time items are removed from a transfer. Requires the read_inventory_transfers scope."
                    },
                    {
                        "type": "inventory_transfers/update_item_quantities",
                        "summary": "Occurs whenever the quantity of transfer line items changes. Requires the read_inventory_transfers scope."
                    },
                    {
                        "type": "inventory_transfers/updated",
                        "summary": "Triggers when a shipment belonging to the transfer is created, edited, or removed. Re-fetch the transfer to get the latest state. Requires the read_inventory_transfers scope."
                    },
                    {
                        "type": "locales/create",
                        "summary": "Occurs whenever a shop locale is created. Requires the read_locales scope."
                    },
                    {
                        "type": "locales/destroy",
                        "summary": "Occurs whenever a shop locale is destroyed. Requires the read_locales scope."
                    },
                    {
                        "type": "locales/update",
                        "summary": "Occurs whenever a shop locale is updated, such as published or unpublished. Requires the read_locales scope."
                    },
                    {
                        "type": "locations/activate",
                        "summary": "Occurs whenever a deactivated location is re-activated. Requires the read_locations scope."
                    },
                    {
                        "type": "locations/create",
                        "summary": "Occurs whenever a location is created. Requires the read_locations scope."
                    },
                    {
                        "type": "locations/deactivate",
                        "summary": "Occurs whenever a location is deactivated. Requires the read_locations scope."
                    },
                    {
                        "type": "locations/delete",
                        "summary": "Occurs whenever a location is deleted. Requires the read_locations scope."
                    },
                    {
                        "type": "locations/update",
                        "summary": "Occurs whenever a location is updated. Requires the read_locations scope."
                    },
                    {
                        "type": "markets/create",
                        "summary": "Occurs when a new market is created. Requires the read_markets scope."
                    },
                    {
                        "type": "markets/delete",
                        "summary": "Occurs when a market is deleted. Requires the read_markets scope."
                    },
                    {
                        "type": "markets/update",
                        "summary": "Occurs when a market is updated. Requires the read_markets scope."
                    },
                    {
                        "type": "markets_backup_region/update",
                        "summary": "Occurs when a backup region is updated. Requires the read_markets scope."
                    },
                    {
                        "type": "metafield_definitions/create",
                        "summary": "Occurs when a metafield definition is created. Requires the read_content scope."
                    },
                    {
                        "type": "metafield_definitions/delete",
                        "summary": "Occurs when a metafield definition is deleted. Requires the read_content scope."
                    },
                    {
                        "type": "metafield_definitions/update",
                        "summary": "Occurs when a metafield definition is updated. Requires the read_content scope."
                    },
                    {
                        "type": "metaobjects/create",
                        "summary": "Occurs when a metaobject is created. Requires the read_metaobjects scope."
                    },
                    {
                        "type": "metaobjects/delete",
                        "summary": "Occurs when a metaobject is deleted. Requires the read_metaobjects scope."
                    },
                    {
                        "type": "metaobjects/update",
                        "summary": "Occurs when a metaobject is updated. Requires the read_metaobjects scope."
                    },
                    {
                        "type": "order_transactions/create",
                        "summary": "Occurs when a order transaction is created or when it's status is updated. Only occurs for transactions with a status of success, failure or error. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_buyer_membership_orders."
                    },
                    {
                        "type": "orders/cancelled",
                        "summary": "Occurs whenever an order is cancelled. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_buyer_membership_orders."
                    },
                    {
                        "type": "orders/create",
                        "subscribe_as": "ORDERS_CREATE",
                        "summary": "Occurs whenever an order is created. Requires at least one of the following scopes: read_orders, read_marketplace_orders."
                    },
                    {
                        "type": "orders/delete",
                        "summary": "Occurs whenever an order is deleted. Requires the read_orders scope."
                    },
                    {
                        "type": "orders/edited",
                        "summary": "Occurs whenever an order is edited. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_buyer_membership_orders."
                    },
                    {
                        "type": "orders/fulfilled",
                        "summary": "Occurs whenever an order is fulfilled. Requires at least one of the following scopes: read_orders, read_marketplace_orders."
                    },
                    {
                        "type": "orders/link_requested",
                        "summary": "Occurs whenever a customer requests a new order link from the expired order status page. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_buyer_membership_orders."
                    },
                    {
                        "type": "orders/paid",
                        "summary": "Occurs whenever an order is paid. Requires at least one of the following scopes: read_orders, read_marketplace_orders."
                    },
                    {
                        "type": "orders/partially_fulfilled",
                        "summary": "Occurs whenever an order is partially fulfilled. Requires at least one of the following scopes: read_orders, read_marketplace_orders."
                    },
                    {
                        "type": "orders/risk_assessment_changed",
                        "summary": "Triggers when a new risk assessment is available on the order. This can be the first or a subsequent risk assessment. New risk assessments can be provided until the order is marked as fulfilled. Includes the risk level, risk facts, the provider and the order ID. When the provider is Shopify, that field is null. Does not include the risk recommendation for the order. The Shop ID is available in the headers. Requires the read_orders scope."
                    },
                    {
                        "type": "orders/shopify_protect_eligibility_changed",
                        "summary": "Occurs whenever Shopify Protect's eligibility for an order is changed. Requires the read_orders scope."
                    },
                    {
                        "type": "orders/updated",
                        "summary": "Occurs whenever an order is updated. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_buyer_membership_orders."
                    },
                    {
                        "type": "payment_schedules/due",
                        "summary": "Occurs whenever payment schedules are due. Requires the read_payment_terms scope."
                    },
                    {
                        "type": "payment_terms/create",
                        "summary": "Occurs whenever payment terms are created. Requires the read_payment_terms scope."
                    },
                    {
                        "type": "payment_terms/delete",
                        "summary": "Occurs whenever payment terms are deleted. Requires the read_payment_terms scope."
                    },
                    {
                        "type": "payment_terms/update",
                        "summary": "Occurs whenever payment terms are updated. Requires the read_payment_terms scope."
                    },
                    {
                        "type": "product_feeds/create",
                        "summary": "Triggers when product feed is created. Requires the read_product_listings scope."
                    },
                    {
                        "type": "product_feeds/full_sync",
                        "summary": "Triggers when a full sync for a product feed is performed. Requires the read_product_listings scope."
                    },
                    {
                        "type": "product_feeds/full_sync_finish",
                        "summary": "Triggers when a full sync finishes. Requires the read_product_listings scope."
                    },
                    {
                        "type": "product_feeds/incremental_sync",
                        "summary": "Occurs whenever a product publication is created, updated or removed for a product feed. Requires the read_product_listings scope."
                    },
                    {
                        "type": "product_feeds/update",
                        "summary": "Triggers when product feed is updated. Requires the read_product_listings scope."
                    },
                    {
                        "type": "product_listings/add",
                        "summary": "Occurs whenever an active product is listed on a channel. Requires the read_product_listings scope."
                    },
                    {
                        "type": "product_listings/remove",
                        "summary": "Occurs whenever a product listing is removed from the channel. Requires the read_product_listings scope."
                    },
                    {
                        "type": "product_listings/update",
                        "summary": "Occurs whenever a product publication is updated. Requires the read_product_listings scope."
                    },
                    {
                        "type": "product_publications/create",
                        "summary": "Occurs whenever a product publication for an active product is created, or whenever an existing product publication is published on the app that is subscribed to this webhook topic. Note that a webhook is only emitted when there are publishing changes to the app that is subscribed to the topic (ie. no webhook will be emitted if there is a publishing change to the online store and the webhook subscriber of the topic is a third-party app). Requires the read_publications scope."
                    },
                    {
                        "type": "product_publications/delete",
                        "summary": "Occurs whenever a product publication for an active product is removed, or whenever an existing product publication is unpublished from the app that is subscribed to this webhook topic. Note that a webhook is only emitted when there are publishing changes to the app that is subscribed to the topic (ie. no webhook will be emitted if there is a publishing change to the online store and the webhook subscriber of the topic is a third-party app). Requires the read_publications scope."
                    },
                    {
                        "type": "product_publications/update",
                        "summary": "Occurs whenever a product publication is updated from the app that is subscribed to this webhook topic. Note that a webhook is only emitted when there are publishing changes to the app that is subscribed to the topic (ie. no webhook will be emitted if there is a publishing change to the online store and the webhook subscriber of the topic is a third-party app). Requires the read_publications scope."
                    },
                    {
                        "type": "products/create",
                        "summary": "Occurs whenever a product is created. Requires the read_products scope."
                    },
                    {
                        "type": "products/delete",
                        "summary": "Occurs whenever a product is deleted. Requires the read_products scope."
                    },
                    {
                        "type": "products/update",
                        "subscribe_as": "PRODUCTS_UPDATE",
                        "summary": "Occurs whenever a product is updated, ordered, or variants are added, removed or updated. Requires the read_products scope."
                    },
                    {
                        "type": "profiles/create",
                        "summary": "Occurs whenever a delivery profile is created. Requires at least one of the following scopes: read_shipping, read_assigned_shipping."
                    },
                    {
                        "type": "profiles/delete",
                        "summary": "Occurs whenever a delivery profile is deleted. Requires at least one of the following scopes: read_shipping, read_assigned_shipping."
                    },
                    {
                        "type": "profiles/update",
                        "summary": "Occurs whenever a delivery profile is updated. Requires at least one of the following scopes: read_shipping, read_assigned_shipping."
                    },
                    {
                        "type": "refunds/create",
                        "summary": "Occurs whenever a new refund is created without errors on an order, independent from the movement of money. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_buyer_membership_orders."
                    },
                    {
                        "type": "requested_order_edit/created",
                        "summary": "Occurs when a customer requests an edit on an order. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_buyer_membership_orders."
                    },
                    {
                        "type": "requested_order_edit/declined",
                        "summary": "Occurs when a requested order edit on an order is declined. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_buyer_membership_orders."
                    },
                    {
                        "type": "requested_order_edit/resolved",
                        "summary": "Occurs when a requested order edit on an order is resolved. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_buyer_membership_orders."
                    },
                    {
                        "type": "returns/approve",
                        "summary": "Occurs whenever a return is approved. This means Return.status is OPEN. Requires at least one of the following scopes: read_returns, read_marketplace_returns, read_buyer_membership_orders."
                    },
                    {
                        "type": "returns/cancel",
                        "summary": "Occurs whenever a return is canceled. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_returns, read_marketplace_returns, read_buyer_membership_orders."
                    },
                    {
                        "type": "returns/close",
                        "summary": "Occurs whenever a return is closed. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_returns, read_marketplace_returns, read_buyer_membership_orders."
                    },
                    {
                        "type": "returns/decline",
                        "summary": "Occurs whenever a return is declined. This means Return.status is DECLINED. Requires at least one of the following scopes: read_returns, read_marketplace_returns, read_buyer_membership_orders."
                    },
                    {
                        "type": "returns/process",
                        "summary": "Occurs whenever a return is processed. Requires at least one of the following scopes: read_returns, read_marketplace_returns, read_buyer_membership_orders."
                    },
                    {
                        "type": "returns/reopen",
                        "summary": "Occurs whenever a closed return is reopened. Requires at least one of the following scopes: read_orders, read_marketplace_orders, read_returns, read_marketplace_returns, read_buyer_membership_orders."
                    },
                    {
                        "type": "returns/request",
                        "summary": "Occurs whenever a return is requested. This means Return.status is REQUESTED. Requires at least one of the following scopes: read_returns, read_marketplace_returns, read_buyer_membership_orders."
                    },
                    {
                        "type": "returns/update",
                        "summary": "Occurs whenever a return is updated. Requires at least one of the following scopes: read_returns, read_marketplace_returns, read_buyer_membership_orders."
                    },
                    {
                        "type": "reverse_deliveries/attach_deliverable",
                        "summary": "Occurs whenever a deliverable is attached to a reverse delivery. This occurs when a reverse delivery is created or updated with delivery metadata. Metadata includes the delivery method, label, and tracking information associated with a reverse delivery. Requires at least one of the following scopes: read_returns, read_marketplace_returns."
                    },
                    {
                        "type": "reverse_fulfillment_orders/dispose",
                        "summary": "Occurs whenever a disposition is made on a reverse fulfillment order. This includes dispositions made on reverse deliveries that are associated with the reverse fulfillment order. Requires at least one of the following scopes: read_returns, read_marketplace_returns."
                    },
                    {
                        "type": "rollouts/create",
                        "summary": "Occurs when a rollout is created, including its initial treatments and attached changes. Requires the read_rollouts scope."
                    },
                    {
                        "type": "rollouts/delete",
                        "summary": "Occurs when a rollout is deleted. Archiving a rollout instead produces a rollouts/update notification. Requires the read_rollouts scope."
                    },
                    {
                        "type": "rollouts/resource_change_added",
                        "summary": "Occurs when a change is added to a rollout treatment. This does not indicate resource creation or activation. Requires the read_rollouts scope."
                    },
                    {
                        "type": "rollouts/resource_change_removed",
                        "summary": "Occurs when a change is removed from a rollout treatment. Other changes can still reference the same resource. Requires the read_rollouts scope."
                    },
                    {
                        "type": "rollouts/resource_change_updated",
                        "summary": "Occurs when a change in a rollout treatment targets a different resource. The change ID stays the same. Requires the read_rollouts scope."
                    },
                    {
                        "type": "rollouts/update",
                        "summary": "Occurs when a rollout changes lifecycle status or its configuration, treatments, or attached changes are updated. Also occurs when a change to another rollout alters this rollout's effective traffic allocation. That notification can arrive shortly after the other change, and this rollout's updated_at stays the same. Deliveries can be duplicated or arrive out of order, so query the rollout when you need its current state. Requires the read_rollouts scope."
                    },
                    {
                        "type": "scheduled_product_listings/add",
                        "summary": "Occurs whenever a product is scheduled to be published. Requires the read_product_listings scope."
                    },
                    {
                        "type": "scheduled_product_listings/remove",
                        "summary": "Occurs whenever a product is no longer scheduled to be published. Requires the read_product_listings scope."
                    },
                    {
                        "type": "scheduled_product_listings/update",
                        "summary": "Occurs whenever a product's scheduled availability date changes. Requires the read_product_listings scope."
                    },
                    {
                        "type": "segments/create",
                        "summary": "Occurs whenever a segment is created. Requires the read_customers scope."
                    },
                    {
                        "type": "segments/delete",
                        "summary": "Occurs whenever a segment is deleted. Requires the read_customers scope."
                    },
                    {
                        "type": "segments/update",
                        "summary": "Occurs whenever a segment is updated. Requires the read_customers scope."
                    },
                    {
                        "type": "selling_plan_groups/create",
                        "summary": "Notifies when a SellingPlanGroup is created. Requires the read_products scope."
                    },
                    {
                        "type": "selling_plan_groups/delete",
                        "summary": "Notifies when a SellingPlanGroup is deleted. Requires the read_products scope."
                    },
                    {
                        "type": "selling_plan_groups/update",
                        "summary": "Notifies when a SellingPlanGroup is updated. Requires the read_products scope."
                    },
                    {
                        "type": "shipping_addresses/create",
                        "summary": "Occurs whenever a shipping address is created. Requires the read_shipping scope."
                    },
                    {
                        "type": "shipping_addresses/update",
                        "summary": "Occurs whenever a shipping address is updated. Requires the read_shipping scope."
                    },
                    {
                        "type": "shop/redact",
                        "summary": "Requests to delete shop data: sent 48 hours after a store owner uninstalls the app. A mandatory compliance topic, subscribed in the app configuration file or Partner Dashboard."
                    },
                    {
                        "type": "shop/update",
                        "summary": "Occurs whenever a shop is updated."
                    },
                    {
                        "type": "subscription_billing_attempts/challenged",
                        "summary": "Occurs when the financial institution challenges the subscription billing attempt charge as per 3D Secure. Requires the read_own_subscription_contracts scope."
                    },
                    {
                        "type": "subscription_billing_attempts/failure",
                        "summary": "Occurs whenever a subscription billing attempt fails. Requires the read_own_subscription_contracts scope."
                    },
                    {
                        "type": "subscription_billing_attempts/success",
                        "summary": "Occurs whenever a subscription billing attempt succeeds. Requires the read_own_subscription_contracts scope."
                    },
                    {
                        "type": "subscription_billing_cycle_edits/create",
                        "summary": "Occurs whenever a subscription contract billing cycle is edited. Requires the read_own_subscription_contracts scope."
                    },
                    {
                        "type": "subscription_billing_cycle_edits/delete",
                        "summary": "Occurs whenever a subscription contract billing cycle edit is deleted. Requires the read_own_subscription_contracts scope."
                    },
                    {
                        "type": "subscription_billing_cycle_edits/update",
                        "summary": "Occurs whenever a subscription contract billing cycle edit is updated. Requires the read_own_subscription_contracts scope."
                    },
                    {
                        "type": "subscription_billing_cycles/skip",
                        "summary": "Occurs whenever a subscription contract billing cycle is skipped. Requires the read_own_subscription_contracts scope."
                    },
                    {
                        "type": "subscription_billing_cycles/unskip",
                        "summary": "Occurs whenever a subscription contract billing cycle is unskipped. Requires the read_own_subscription_contracts scope."
                    },
                    {
                        "type": "subscription_contracts/activate",
                        "summary": "Occurs when a subscription contract is activated. Requires the read_own_subscription_contracts scope."
                    },
                    {
                        "type": "subscription_contracts/cancel",
                        "summary": "Occurs when a subscription contract is canceled. Requires the read_own_subscription_contracts scope."
                    },
                    {
                        "type": "subscription_contracts/create",
                        "summary": "Occurs whenever a subscription contract is created. Requires the read_own_subscription_contracts scope."
                    },
                    {
                        "type": "subscription_contracts/expire",
                        "summary": "Occurs when a subscription contract expires. Requires the read_own_subscription_contracts scope."
                    },
                    {
                        "type": "subscription_contracts/fail",
                        "summary": "Occurs when a subscription contract is failed. Requires the read_own_subscription_contracts scope."
                    },
                    {
                        "type": "subscription_contracts/pause",
                        "summary": "Occurs when a subscription contract is paused. Requires the read_own_subscription_contracts scope."
                    },
                    {
                        "type": "subscription_contracts/update",
                        "summary": "Occurs whenever a subscription contract is updated. Requires the read_own_subscription_contracts scope."
                    },
                    {
                        "type": "tax_services/create",
                        "summary": "Occurs whenever a tax service is created. Requires the read_taxes scope."
                    },
                    {
                        "type": "tax_services/update",
                        "summary": "Occurs whenever a tax service is updated. Requires the read_taxes scope."
                    },
                    {
                        "type": "tender_transactions/create",
                        "summary": "Occurs when a tender transaction is created. Requires the read_orders scope."
                    },
                    {
                        "type": "themes/create",
                        "summary": "Occurs whenever a theme is created. Does not occur when theme files are created. Requires the read_themes scope."
                    },
                    {
                        "type": "themes/delete",
                        "summary": "Occurs whenever a theme is deleted. Does not occur when theme files are deleted. Requires the read_themes scope."
                    },
                    {
                        "type": "themes/publish",
                        "summary": "Occurs whenever a theme with the main or mobile (deprecated) role is published. Requires the read_themes scope."
                    },
                    {
                        "type": "themes/update",
                        "summary": "Occurs whenever a theme is updated. Does not occur when theme files are updated. Requires the read_themes scope."
                    },
                    {
                        "type": "variants/in_stock",
                        "summary": "Occurs whenever a variant becomes in stock. Online channels receive this webhook only when the variant becomes in stock online. Requires the read_products scope."
                    },
                    {
                        "type": "variants/out_of_stock",
                        "summary": "Occurs whenever a variant becomes out of stock. Online channels receive this webhook only when the variant becomes out of stock online. Requires the read_products scope."
                    }
                ]
            }
        },
        "settings": [
            {
                "id": "shop",
                "label": "Store subdomain",
                "placeholder": "your-development-store",
                "help": "The first part of your store's myshopify.com address. If the address is your-development-store.myshopify.com, enter your-development-store.",
                "pattern": "^[a-zA-Z0-9][a-zA-Z0-9-]*$"
            }
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Admin API access token",
                "permissions": "Whatever access scopes the store granted to the app the token belongs to, such as reading or changing products, orders and customers, on this one store. A token from a custom app created in the Shopify admin does not expire: it works until the app is uninstalled or its client secret is revoked. Treat it like a password.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Admin API access token",
                        "secret": true,
                        "placeholder": "shpat_...",
                        "help": "For a custom app that was created in the Shopify admin (Shopify lists these as legacy custom apps): go to Settings, Apps and sales channels, Develop apps, open the app, and on the Admin API access token card choose Reveal token once. Shopify shows it only once, and no longer lets you create such apps. For an app made in the Dev Dashboard, Shopify shows no token in the Shopify admin: the app requests one programmatically, and that token expires (after 24 hours with the client credentials grant), so one pasted here stops working when it expires."
                    }
                ]
            },
            "client_secret": {
                "type": "secret",
                "label": "App client secret",
                "permissions": "Used here only to prove a webhook came from Shopify. It is the client secret of your Shopify app, the same secret that app uses with its client ID to obtain access tokens for the stores it is installed on, so keep it as safe as a token.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Client secret",
                        "secret": true,
                        "help": "The client secret of the app whose webhook subscription points here: in the Dev Dashboard, open Apps, select the app, choose Settings, and copy it under Credentials. If you rotate the secret, keep the old one here until you revoke it: Shopify signs webhooks with the app's oldest unrevoked client secret."
                    }
                ]
            },
            "app": {
                "type": "client_credentials",
                "label": "App client ID and secret",
                "permissions": "Acts as your own Shopify app on one of your own stores, with no person signing in: whatever access scopes the store granted to the app's installation. Shopify only allows this when the app and the store belong to the same Shopify organization, and the token it issues expires after 24 hours and is asked for again.",
                "token_url": "https://{shop}.myshopify.com/admin/oauth/access_token",
                "scopes": [],
                "client": {
                    "setup": [
                        "In the Dev Dashboard (dev.shopify.com/dashboard), choose Apps and create or open an app that belongs to the same Shopify organization as your store. Select its access scopes in a version, release it, and install the app on your store.",
                        "Open the app's Settings and copy the Client ID and the Client secret under Credentials.",
                        "Enter them as the client ID and client secret below, with the store subdomain."
                    ]
                }
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.shopify.com/brand-assets",
                    "https://www.shopify.com"
                ]
            },
            "api": {
                "read": "2026-11-28",
                "from": [
                    "https://shopify.dev/docs/api/admin-graphql/2026-10/queries/shop",
                    "https://shopify.dev/docs/api/admin-graphql/latest",
                    "https://shopify.dev/docs/api/usage/authentication.md",
                    "https://shopify.dev/docs/apps/build/authentication-authorization/access-tokens",
                    "https://shopify.dev/docs/api/usage/versioning",
                    "https://shopify.dev/docs/api/admin-rest"
                ]
            },
            "credentials": {
                "read": "2026-11-28",
                "from": [
                    "https://shopify.dev/docs/apps/build/authentication-authorization/client-credentials-grant",
                    "https://shopify.dev/docs/apps/build/authentication-authorization/legacy/admin-custom-apps",
                    "https://shopify.dev/docs/apps/build/authentication-authorization/access-tokens",
                    "https://shopify.dev/docs/apps/build/authentication-authorization/manage-credentials",
                    "https://shopify.dev/docs/apps/build/authentication-authorization/authenticate-standalone-apps.md",
                    "https://shopify.dev/docs/api/admin-rest"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://shopify.dev/docs/apps/build/webhooks/verify-deliveries",
                    "https://github.com/Shopify/shopify-app-js/blob/main/packages/apps/shopify-api/docs/guides/webhooks.md",
                    "https://shopify.dev/docs/apps/build/webhooks/delivery-structure",
                    "https://shopify.dev/docs/api/webhooks/latest.md",
                    "https://shopify.dev/docs/apps/build/webhooks/subscribe.md",
                    "https://shopify.dev/docs/apps/build/webhooks.md",
                    "https://shopify.dev/docs/apps/build/dev-dashboard/create-apps-using-dev-dashboard.md",
                    "https://shopify.dev/docs/api/admin-graphql/latest/enums/WebhookSubscriptionTopic.md",
                    "https://shopify.dev/docs/apps/build/compliance/privacy-law-compliance.md",
                    "https://shopify.dev/docs/api/events/latest.md",
                    "https://shopify.dev/docs/api/admin-graphql/latest/mutations/webhookSubscriptionCreate.md",
                    "https://shopify.dev/docs/api/admin-graphql/latest/mutations/webhookSubscriptionDelete.md",
                    "https://shopify.dev/docs/api/admin-graphql/latest/input-objects/WebhookSubscriptionInput.md"
                ],
                "quote": "compute HMAC-SHA256 of the raw request body using your app's client secret as the key"
            },
            "cli": {
                "read": "2026-11-29",
                "from": [
                    "https://shopify.dev/docs/api/shopify-cli",
                    "https://shopify.dev/docs/api/shopify-cli/theme/theme-push",
                    "https://shopify.dev/docs/storefronts/themes/tools/cli/ci-cd"
                ]
            }
        }
    }
};
