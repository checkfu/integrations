declare const _default: {
    readonly format: 1;
    readonly id: "square";
    readonly name: "Square";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "squareup.com";
        readonly categories: readonly ["payments"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.squareup.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/square/connect-api-specification/master/api.json";
                readonly document_operations: readonly ["ListLocations"];
                readonly base_url: "https://connect.squareup.com";
                readonly headers: {
                    readonly "Square-Version": "2026-11-18";
                };
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "api_app";
                }];
                readonly check: {
                    readonly request: "GET /v2/locations";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signature_key";
                }];
                readonly requires: "A Square developer application, and a personal access token if the webhook is to be created through the API.";
                readonly setup: readonly ["In the Square Developer Console open your application and choose Open.", "In the left pane, under Webhooks, choose Subscriptions, then Add subscription.", "Enter a name and this as the notification URL: {events_url}", "Pick an API version that includes the events you need, select those events and choose Save.", "Open the subscription you created to see its Endpoint Details, choose Show in the Signature Key box, and copy the key into the box below."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "x-square-hmacsha256-signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{url}{body}";
                };
                readonly event_type: "{body.type}";
                readonly event_id: "{body.event_id}";
                readonly occurred_at: {
                    readonly value: "{body.created_at}";
                    readonly unit: "iso";
                };
                readonly subscribe: {
                    readonly credential: "access_token";
                    readonly request: "POST /v2/webhooks/subscriptions";
                    readonly api_headers: readonly ["Square-Version"];
                    readonly inputs: readonly [{
                        readonly id: "name";
                        readonly label: "Subscription name";
                        readonly help: "Use a label that identifies the receiver in the Square Developer Console.";
                    }];
                    readonly body: {
                        readonly subscription: {
                            readonly name: "{name}";
                            readonly event_types: "{types}";
                            readonly notification_url: "{events_url}";
                            readonly api_version: "2026-11-18";
                            readonly enabled: true;
                        };
                    };
                    readonly secret: {
                        readonly from_response: "{subscription.signature_key}";
                    };
                    readonly expect: {
                        readonly "subscription.enabled": true;
                    };
                    readonly id: "{subscription.id}";
                    readonly unsubscribe: "DELETE /v2/webhooks/subscriptions/{subscription_id}";
                    readonly response_callback_url: "subscription.notification_url";
                    readonly response_events: "subscription.event_types";
                    readonly response_example: {
                        readonly source: "https://developer.squareup.com/reference/square/webhook-subscriptions-api/create-webhook-subscription";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["invoice.published"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://connect.squareup.com/v2/webhooks/subscriptions";
                            readonly inputs: {
                                readonly name: "Invoices";
                            };
                            readonly headers: {
                                readonly "Square-Version": "2026-11-18";
                                readonly "Content-Type": "application/json";
                            };
                            readonly body: {
                                readonly subscription: {
                                    readonly name: "Invoices";
                                    readonly event_types: readonly ["invoice.published"];
                                    readonly notification_url: "https://example.com/webhooks";
                                    readonly api_version: "2026-11-18";
                                    readonly enabled: true;
                                };
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://connect.squareup.com/v2/webhooks/subscriptions/fixture-subscription";
                            readonly headers: {
                                readonly "Square-Version": "2026-11-18";
                            };
                        };
                        readonly body: {
                            readonly subscription: {
                                readonly id: "fixture-subscription";
                                readonly enabled: true;
                                readonly signature_key: "fixture-signing-key";
                                readonly notification_url: "https://example.com/webhooks";
                                readonly event_types: readonly ["invoice.published"];
                            };
                        };
                    };
                };
                readonly types: readonly [{
                    readonly type: "bank_account.created";
                    readonly summary: "Published when you link a seller's or buyer's bank account to a Square account.";
                }, {
                    readonly type: "bank_account.disabled";
                    readonly summary: "Published when Square sets the status of a bank account to DISABLED.";
                }, {
                    readonly type: "bank_account.verified";
                    readonly summary: "Published when Square sets the status of a bank account to VERIFIED.";
                }, {
                    readonly type: "booking.created";
                    readonly summary: "A booking is created by calling CreateBooking.";
                }, {
                    readonly type: "booking.updated";
                    readonly summary: "An API-created booking is updated in the Square Dashboard, on the seller's online booking site, or by calling UpdateBooking.";
                }, {
                    readonly type: "card.automatically_updated";
                    readonly summary: "Published when Square automatically updates the expiration date or primary account number (PAN) of a card or adds or removes an issuer alert.";
                }, {
                    readonly type: "card.created";
                    readonly summary: "Published when a card is created or imported.";
                }, {
                    readonly type: "card.disabled";
                    readonly summary: "Published when a card is disabled.";
                }, {
                    readonly type: "card.forgotten";
                    readonly summary: "Published when a card is GDPR forgotten or vaulted.";
                }, {
                    readonly type: "card.updated";
                    readonly summary: "Published when a card is updated by the seller in the Square Dashboard.";
                }, {
                    readonly type: "catalog.version.updated";
                    readonly summary: "The catalog was updated.";
                }, {
                    readonly type: "online_checkout.location_settings.updated";
                    readonly summary: "Published when online checkout location settings are updated.";
                }, {
                    readonly type: "online_checkout.merchant_settings.updated";
                    readonly summary: "Published when online checkout merchant settings are updated.";
                }, {
                    readonly type: "customer.created";
                    readonly summary: "A customer profile is created, including when customer profiles are merged into a new customer profile.";
                }, {
                    readonly type: "customer.deleted";
                    readonly summary: "A customer profile is deleted, including when customer profiles are merged into a new customer profile.";
                }, {
                    readonly type: "customer.updated";
                    readonly summary: "An attribute on a customer profile is changed, except for the segment_ids field.";
                }, {
                    readonly type: "device.code.paired";
                    readonly summary: "A Square Terminal has been paired with a Terminal API client and the device_id of the paired Square Terminal is available.";
                }, {
                    readonly type: "device.created";
                    readonly summary: "A new Square Terminal was created.";
                }, {
                    readonly type: "dispute.created";
                    readonly summary: "A dispute was created.";
                }, {
                    readonly type: "dispute.state.updated";
                    readonly summary: "The state of a dispute changed.";
                }, {
                    readonly type: "gift_card.created";
                    readonly summary: "A digital gift card was created or a physical gift card was registered.";
                }, {
                    readonly type: "gift_card.updated";
                    readonly summary: "A gift card was updated.";
                }, {
                    readonly type: "gift_card.customer_linked";
                    readonly summary: "A customer was linked to a gift card.";
                }, {
                    readonly type: "gift_card.customer_unlinked";
                    readonly summary: "A customer was unlinked from a gift card.";
                }, {
                    readonly type: "gift_card.activity.created";
                    readonly summary: "A gift card activity was created.";
                }, {
                    readonly type: "gift_card.activity.updated";
                    readonly summary: "A REDEEM or IMPORT gift card activity was updated.";
                }, {
                    readonly type: "inventory.count.updated";
                    readonly summary: "The quantity was updated for a catalog item variation.";
                }, {
                    readonly type: "invoice.created";
                    readonly summary: "A draft invoice was created.";
                }, {
                    readonly type: "invoice.published";
                    readonly summary: "An invoice was published.";
                }, {
                    readonly type: "invoice.updated";
                    readonly summary: "An invoice was changed.";
                }, {
                    readonly type: "invoice.payment_made";
                    readonly summary: "A payment was made for an invoice.";
                }, {
                    readonly type: "invoice.scheduled_charge_failed";
                    readonly summary: "A scheduled automatic payment has failed.";
                }, {
                    readonly type: "invoice.canceled";
                    readonly summary: "An invoice was canceled.";
                }, {
                    readonly type: "invoice.refunded";
                    readonly summary: "A refund was processed for an invoice.";
                }, {
                    readonly type: "invoice.deleted";
                    readonly summary: "A draft invoice was deleted.";
                }, {
                    readonly type: "labor.scheduled_shift.created";
                    readonly summary: "A scheduled shift was created.";
                }, {
                    readonly type: "labor.scheduled_shift.updated";
                    readonly summary: "A scheduled shift was updated.";
                }, {
                    readonly type: "labor.scheduled_shift.published";
                    readonly summary: "A scheduled shift was published.";
                }, {
                    readonly type: "labor.scheduled_shift.deleted";
                    readonly summary: "A scheduled shift was permanently deleted (hard delete).";
                }, {
                    readonly type: "labor.timecard.created";
                    readonly summary: "A timecard was created at the start of a shift.";
                }, {
                    readonly type: "labor.timecard.updated";
                    readonly summary: "A timecard was updated.";
                }, {
                    readonly type: "labor.timecard.deleted";
                    readonly summary: "A timecard was deleted.";
                }, {
                    readonly type: "labor.shift.created";
                    readonly summary: "A shift was started.";
                }, {
                    readonly type: "labor.shift.updated";
                    readonly summary: "A shift was updated.";
                }, {
                    readonly type: "labor.shift.deleted";
                    readonly summary: "A shift was deleted.";
                }, {
                    readonly type: "location.created";
                    readonly summary: "A Location was created.";
                }, {
                    readonly type: "location.updated";
                    readonly summary: "A Location was updated.";
                }, {
                    readonly type: "loyalty.account.created";
                    readonly summary: "A loyalty account was created for a buyer.";
                }, {
                    readonly type: "loyalty.account.updated";
                    readonly summary: "A loyalty account was updated.";
                }, {
                    readonly type: "loyalty.account.deleted";
                    readonly summary: "Published when a loyalty account is deleted.";
                }, {
                    readonly type: "loyalty.program.created";
                    readonly summary: "A loyalty program was created.";
                }, {
                    readonly type: "loyalty.program.updated";
                    readonly summary: "A loyalty program was updated.";
                }, {
                    readonly type: "loyalty.promotion.created";
                    readonly summary: "A loyalty promotion was created.";
                }, {
                    readonly type: "loyalty.promotion.updated";
                    readonly summary: "A loyalty promotion was canceled.";
                }, {
                    readonly type: "loyalty.event.created";
                    readonly summary: "A balance-changing event occurred.";
                }, {
                    readonly type: "oauth.authorization.revoked";
                    readonly summary: "Notifies an application whenever a seller revokes all access tokens and refresh tokens granted to the application.";
                }, {
                    readonly type: "order.created";
                    readonly summary: "An Order was created.";
                }, {
                    readonly type: "order.fulfillment.updated";
                    readonly summary: "An OrderFulfillment was created or updated.";
                }, {
                    readonly type: "order.updated";
                    readonly summary: "An Order was updated.";
                }, {
                    readonly type: "payment.created";
                    readonly summary: "A Payment was created.";
                }, {
                    readonly type: "payment.updated";
                    readonly summary: "A Payment field was updated.";
                }, {
                    readonly type: "payout.failed";
                    readonly summary: "A Payout has failed.";
                }, {
                    readonly type: "payout.paid";
                    readonly summary: "A Payout was completed.";
                }, {
                    readonly type: "payout.sent";
                    readonly summary: "A Payout was sent.";
                }, {
                    readonly type: "refund.created";
                    readonly summary: "A Refund was created.";
                }, {
                    readonly type: "refund.updated";
                    readonly summary: "A Refund was updated.";
                }, {
                    readonly type: "subscription.created";
                    readonly summary: "A `Subscription` object was created.";
                }, {
                    readonly type: "subscription.updated";
                    readonly summary: "A `Subscription` object was updated.";
                }, {
                    readonly type: "team_member.created";
                    readonly summary: "A team member was created.";
                }, {
                    readonly type: "team_member.updated";
                    readonly summary: "A team member was updated.";
                }, {
                    readonly type: "team_member.wage_setting.updated";
                    readonly summary: "A team member's wage setting was updated.";
                }, {
                    readonly type: "job.created";
                    readonly summary: "A job was created.";
                }, {
                    readonly type: "job.updated";
                    readonly summary: "A job was updated.";
                }, {
                    readonly type: "terminal.checkout.created";
                    readonly summary: "A `TerminalCheckout` request was created.";
                }, {
                    readonly type: "terminal.checkout.updated";
                    readonly summary: "A `TerminalCheckout` status was changed.";
                }, {
                    readonly type: "terminal.refund.created";
                    readonly summary: "A `TerminalRefund` request was created.";
                }, {
                    readonly type: "terminal.refund.updated";
                    readonly summary: "A `TerminalRefund` status was changed.";
                }, {
                    readonly type: "terminal.action.created";
                    readonly summary: "A `TerminalAction` request was created.";
                }, {
                    readonly type: "terminal.action.updated";
                    readonly summary: "A `TerminalAction` status was updated.";
                }, {
                    readonly type: "vendor.created";
                    readonly summary: "Published when a vendor is created by calling CreateVendor or BulkCreateVendors, as well as using the Square Dashboard.";
                }, {
                    readonly type: "vendor.updated";
                    readonly summary: "Published when a vendor is updated by calling UpdateVendor or BulkUpdateVendors, as well as using the Square Dashboard.";
                }, {
                    readonly type: "booking.custom_attribute_definition.owned.created";
                    readonly summary: "A custom attribute definition was created by your application.";
                }, {
                    readonly type: "booking.custom_attribute_definition.owned.updated";
                    readonly summary: "A custom attribute definition owned by your application was updated.";
                }, {
                    readonly type: "booking.custom_attribute_definition.owned.deleted";
                    readonly summary: "A custom attribute definition owned by your application was deleted.";
                }, {
                    readonly type: "booking.custom_attribute.owned.updated";
                    readonly summary: "A custom attribute owned by your application was created or updated for a booking.";
                }, {
                    readonly type: "booking.custom_attribute.owned.deleted";
                    readonly summary: "A custom attribute owned by your application was deleted from a booking.";
                }, {
                    readonly type: "booking.custom_attribute_definition.visible.created";
                    readonly summary: "A custom attribute definition that's visible to your application was created.";
                }, {
                    readonly type: "booking.custom_attribute_definition.visible.updated";
                    readonly summary: "A custom attribute definition that's visible to your application was updated.";
                }, {
                    readonly type: "booking.custom_attribute_definition.visible.deleted";
                    readonly summary: "A custom attribute definition that's visible to your application was deleted.";
                }, {
                    readonly type: "booking.custom_attribute.visible.updated";
                    readonly summary: "A custom attribute that's visible to your application was created or updated for a booking.";
                }, {
                    readonly type: "booking.custom_attribute.visible.deleted";
                    readonly summary: "A custom attribute that's visible to your application was deleted from a booking.";
                }, {
                    readonly type: "customer.custom_attribute_definition.owned.created";
                    readonly summary: "A custom attribute definition was created by your application.";
                }, {
                    readonly type: "customer.custom_attribute_definition.owned.updated";
                    readonly summary: "A custom attribute definition owned by your application was updated.";
                }, {
                    readonly type: "customer.custom_attribute_definition.owned.deleted";
                    readonly summary: "A custom attribute definition owned by your application was deleted.";
                }, {
                    readonly type: "customer.custom_attribute.owned.updated";
                    readonly summary: "A custom attribute owned by your application was created or updated for a customer profile.";
                }, {
                    readonly type: "customer.custom_attribute.owned.deleted";
                    readonly summary: "A custom attribute owned by your application was deleted from a customer profile.";
                }, {
                    readonly type: "customer.custom_attribute_definition.visible.created";
                    readonly summary: "A custom attribute definition that's visible to your application was created.";
                }, {
                    readonly type: "customer.custom_attribute_definition.visible.updated";
                    readonly summary: "A custom attribute definition that's visible to your application was updated.";
                }, {
                    readonly type: "customer.custom_attribute_definition.visible.deleted";
                    readonly summary: "A custom attribute definition that's visible to your application was deleted.";
                }, {
                    readonly type: "customer.custom_attribute.visible.updated";
                    readonly summary: "A custom attribute that's visible to your application was created or updated for a customer profile.";
                }, {
                    readonly type: "customer.custom_attribute.visible.deleted";
                    readonly summary: "A custom attribute that's visible to your application was deleted from a customer profile.";
                }, {
                    readonly type: "location.custom_attribute_definition.owned.created";
                    readonly summary: "A custom attribute definition was created by your application.";
                }, {
                    readonly type: "location.custom_attribute_definition.owned.updated";
                    readonly summary: "A custom attribute definition owned by your application was updated.";
                }, {
                    readonly type: "location.custom_attribute_definition.owned.deleted";
                    readonly summary: "A custom attribute definition owned by your application was deleted.";
                }, {
                    readonly type: "location.custom_attribute.owned.updated";
                    readonly summary: "A custom attribute owned by your application was created or updated for a location.";
                }, {
                    readonly type: "location.custom_attribute.owned.deleted";
                    readonly summary: "A custom attribute owned by your application was deleted from a location.";
                }, {
                    readonly type: "location.custom_attribute_definition.visible.created";
                    readonly summary: "A custom attribute definition that's visible to your application was created.";
                }, {
                    readonly type: "location.custom_attribute_definition.visible.updated";
                    readonly summary: "A custom attribute definition that's visible to your application was updated.";
                }, {
                    readonly type: "location.custom_attribute_definition.visible.deleted";
                    readonly summary: "A custom attribute definition that's visible to your application was deleted.";
                }, {
                    readonly type: "location.custom_attribute.visible.updated";
                    readonly summary: "A custom attribute that's visible to your application was created or updated for a location.";
                }, {
                    readonly type: "location.custom_attribute.visible.deleted";
                    readonly summary: "A custom attribute that's visible to your application was deleted from a location.";
                }, {
                    readonly type: "merchant.custom_attribute_definition.owned.created";
                    readonly summary: "A custom attribute definition was created by your application.";
                }, {
                    readonly type: "merchant.custom_attribute_definition.owned.updated";
                    readonly summary: "A custom attribute definition owned by your application was updated.";
                }, {
                    readonly type: "merchant.custom_attribute_definition.owned.deleted";
                    readonly summary: "A custom attribute definition owned by your application was deleted.";
                }, {
                    readonly type: "merchant.custom_attribute.owned.updated";
                    readonly summary: "A custom attribute owned by your application was created or updated for a merchant.";
                }, {
                    readonly type: "merchant.custom_attribute.owned.deleted";
                    readonly summary: "A custom attribute owned by your application was deleted from a merchant.";
                }, {
                    readonly type: "merchant.custom_attribute_definition.visible.created";
                    readonly summary: "A custom attribute definition that's visible to your application was created.";
                }, {
                    readonly type: "merchant.custom_attribute_definition.visible.updated";
                    readonly summary: "A custom attribute definition that's visible to your application was updated.";
                }, {
                    readonly type: "merchant.custom_attribute_definition.visible.deleted";
                    readonly summary: "A custom attribute definition that's visible to your application was deleted.";
                }, {
                    readonly type: "merchant.custom_attribute.visible.updated";
                    readonly summary: "A custom attribute that's visible to your application was created or updated for a merchant.";
                }, {
                    readonly type: "merchant.custom_attribute.visible.deleted";
                    readonly summary: "A custom attribute that's visible to your application was deleted from a merchant.";
                }, {
                    readonly type: "order.custom_attribute_definition.owned.created";
                    readonly summary: "A custom attribute definition was created by your application.";
                }, {
                    readonly type: "order.custom_attribute_definition.owned.updated";
                    readonly summary: "A custom attribute definition owned by your application was updated.";
                }, {
                    readonly type: "order.custom_attribute_definition.owned.deleted";
                    readonly summary: "A custom attribute definition owned by your application was deleted.";
                }, {
                    readonly type: "order.custom_attribute.owned.updated";
                    readonly summary: "A custom attribute owned by your application was created or updated for an order.";
                }, {
                    readonly type: "order.custom_attribute.owned.deleted";
                    readonly summary: "A custom attribute owned by your application was deleted from an order.";
                }, {
                    readonly type: "order.custom_attribute_definition.visible.created";
                    readonly summary: "A custom attribute definition that's visible to your application was created.";
                }, {
                    readonly type: "order.custom_attribute_definition.visible.updated";
                    readonly summary: "A custom attribute definition that's visible to your application was updated.";
                }, {
                    readonly type: "order.custom_attribute_definition.visible.deleted";
                    readonly summary: "A custom attribute definition that's visible to your application was deleted.";
                }, {
                    readonly type: "order.custom_attribute.visible.updated";
                    readonly summary: "A custom attribute that's visible to your application was created or updated for an order.";
                }, {
                    readonly type: "order.custom_attribute.visible.deleted";
                    readonly summary: "A custom attribute that's visible to your application was deleted from an order.";
                }];
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Square";
                readonly permissions: "The Square permissions you approve on Square's sign-in page, for the seller account you sign in to. This sign-in works on the MCP server only, not on the API. Square's hosted server reaches production data only, never the sandbox.";
                readonly discover: "https://mcp.squareup.com/mcp";
                readonly registration: "dynamic";
            };
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Personal access token";
                readonly permissions: "Full access to the resources of the Square account, as Square describes it: the token is unscoped, so it can perform any action on any resource in that account. It is also the only kind of credential Square's Webhook Subscriptions API accepts. Treat it like a password.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                    readonly help: "In the Square Developer Console open your application, choose Credentials in the left pane, choose Production at the top, then choose Show in the Production Access token box. Each application also has a separate Sandbox token on the same page; a sandbox token does not work against the production address this entry uses.";
                }];
            };
            readonly api_app: {
                readonly type: "oauth";
                readonly label: "Sign in with your Square application";
                readonly permissions: "The permissions listed for the application, for the seller who signs in, on the API. The access token lasts 30 days and is renewed for you with the refresh token. It cannot be used with Square's Webhook Subscriptions API.";
                readonly authorization_url: "https://connect.squareup.com/oauth2/authorize";
                readonly token_url: "https://connect.squareup.com/oauth2/token";
                readonly scopes: readonly ["MERCHANT_PROFILE_READ", "PAYMENTS_READ", "PAYMENTS_WRITE", "ORDERS_READ", "ORDERS_WRITE", "CUSTOMERS_READ", "CUSTOMERS_WRITE", "ITEMS_READ", "ITEMS_WRITE", "INVENTORY_READ", "INVENTORY_WRITE", "INVOICES_READ", "INVOICES_WRITE", "SUBSCRIPTIONS_READ", "SUBSCRIPTIONS_WRITE"];
                readonly client: {
                    readonly setup: readonly ["In the Square Developer Console open your application (add one on the Applications page if needed) and choose Production at the top.", "In the left pane choose OAuth. Under the redirect URL setting choose Update, enter this exact address, then choose Confirm. {redirect_url}", "On the same page copy the Application ID, then choose Show in the Application Secret box and copy the secret. Enter both here."];
                };
            };
            readonly signature_key: {
                readonly type: "secret";
                readonly label: "Webhook signature key";
                readonly permissions: "Used here only to prove a notification came from Square. It belongs to one webhook subscription and cannot be used to call Square.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Signature key";
                    readonly secret: true;
                    readonly help: "In the Developer Console open your application, choose Subscriptions under Webhooks, open the subscription, and on its Endpoint Details page choose Show in the Signature Key box.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://squareup.com/gb/en/logo", "https://squareup.com/us/en", "https://developer.squareup.com/docs/brand-guidelines"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.squareup.com/docs/mcp"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://raw.githubusercontent.com/square/connect-api-specification/master/api.json", "https://developer.squareup.com/docs/build-basics/access-tokens"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.squareup.com/docs/build-basics/access-tokens", "https://developer.squareup.com/docs/oauth-api/overview", "https://developer.squareup.com/docs/oauth-api/create-urls-for-square-authorization", "https://developer.squareup.com/docs/webhooks/webhook-subscriptions-api", "https://developer.squareup.com/docs/webhooks/step2subscribe", "https://raw.githubusercontent.com/square/connect-api-specification/master/api.json"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.squareup.com/docs/webhooks/step3validate", "https://developer.squareup.com/docs/webhooks/overview.md", "https://developer.squareup.com/docs/webhooks/step2subscribe", "https://developer.squareup.com/docs/webhooks/webhook-subscriptions-api", "https://developer.squareup.com/reference/square/webhook-subscriptions-api/create-webhook-subscription", "https://developer.squareup.com/reference/square/webhook-subscriptions-api/delete-webhook-subscription", "https://developer.squareup.com/reference/square/objects/WebhookSubscription", "https://developer.squareup.com/docs/webhooks/v2webhook-events-tech-ref.md", "https://developer.squareup.com/reference/square/webhooks", "https://raw.githubusercontent.com/square/square-python-sdk/master/src/square/utils/webhooks_helper.py", "https://raw.githubusercontent.com/square/square-nodejs-sdk/master/tests/integration/webhooks.test.ts", "https://raw.githubusercontent.com/square/connect-api-specification/master/api.json"];
            };
        };
    };
};
export default _default;
