declare const _default: {
    readonly format: 1;
    readonly id: "stripe";
    readonly name: "Stripe";
    readonly surfaces: {
        readonly webhook: {
            readonly protocol: "stripe-hmac";
            readonly setup: "import";
            readonly secretPrefixes: readonly ["whsec_"];
        };
    };
    readonly reference: {
        readonly domain: "stripe.com";
        readonly categories: readonly ["payments"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.stripe.com";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }, {
                    readonly credential: "agent_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/stripe/openapi/master/openapi/spec3.json";
                readonly document_operations: readonly ["GetBalance"];
                readonly base_url: "https://api.stripe.com";
                readonly body: "form";
                readonly reads: readonly ["PostInvoicesCreatePreview"];
                readonly accepts: readonly [{
                    readonly credential: "agent_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }, {
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/account";
                    readonly account: "{id}";
                    readonly expect: {
                        readonly object: "account";
                    };
                };
                readonly actions: readonly [{
                    readonly name: "list_customers";
                    readonly request: "GET /v1/customers";
                    readonly summary: "List the first ten customers, newest first.";
                }, {
                    readonly name: "get_customer";
                    readonly request: "GET /v1/customers/{customer}";
                    readonly summary: "Read the customer with the given ID.";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly requires: "Access to Workbench in the Stripe Dashboard for the account or sandbox that sends the events. Stripe allows 16 event destinations for each.";
                readonly setup: readonly ["In the Stripe Dashboard, open the Webhooks tab in Workbench (dashboard.stripe.com/webhooks) and choose Create an event destination.", "Select Your account to receive events from your own account.", "Choose the payload format, Thin or Snapshot. For Snapshot, also select the API version.", "Select the event types to send, then Continue, and choose Webhook endpoint as the destination type.", "Continue, and enter this as the Endpoint URL: {events_url}", "On the destination's page, choose Reveal secret and copy the signing secret (it begins whsec_) into the box below."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "Stripe-Signature";
                    readonly header_format: "t={timestamp},v1={signature}";
                    readonly signed_content: "{timestamp}.{body}";
                    readonly timestamp: {
                        readonly unit: "s";
                        readonly tolerance_seconds: 300;
                    };
                };
                readonly event_type: "{body.type}";
                readonly event_id: "{body.id}";
                readonly field_formats: {
                    readonly id: "opaque_id";
                };
                readonly subscribe: {
                    readonly credential: "api_key";
                    readonly request: "POST /v1/webhook_endpoints";
                    readonly body_encoding: "form";
                    readonly body: {
                        readonly url: "{events_url}";
                        readonly enabled_events: "{types}";
                    };
                    readonly secret: {
                        readonly from_response: "{secret}";
                    };
                    readonly id: "{id}";
                    readonly unsubscribe: "DELETE /v1/webhook_endpoints/{subscription_id}";
                    readonly response_callback_url: "url";
                    readonly response_events: "enabled_events";
                    readonly expect: {
                        readonly object: "webhook_endpoint";
                        readonly status: "enabled";
                    };
                    readonly response_example: {
                        readonly source: "https://docs.stripe.com/api/webhook_endpoints/create?lang=curl";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["charge.succeeded", "charge.failed"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.stripe.com/v1/webhook_endpoints";
                            readonly headers: {
                                readonly "Content-Type": "application/x-www-form-urlencoded";
                            };
                            readonly body: "url=https%3A%2F%2Fexample.com%2Fwebhooks&enabled_events%5B0%5D=charge.succeeded&enabled_events%5B1%5D=charge.failed";
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.stripe.com/v1/webhook_endpoints/we_example";
                        };
                        readonly body: {
                            readonly id: "we_example";
                            readonly object: "webhook_endpoint";
                            readonly enabled_events: readonly ["charge.succeeded", "charge.failed"];
                            readonly secret: "whsec_ZXhhbXBsZS1zaWduaW5nLWtleQ==";
                            readonly status: "enabled";
                            readonly url: "https://example.com/webhooks";
                        };
                    };
                };
                readonly types: readonly [{
                    readonly type: "account.application.authorized";
                    readonly summary: "Occurs whenever a user authorizes an application. Sent to the related application only.";
                }, {
                    readonly type: "account.application.deauthorized";
                    readonly summary: "Occurs whenever a user deauthorizes an application. Sent to the related application only.";
                }, {
                    readonly type: "account.external_account.created";
                    readonly summary: "Occurs whenever an external account is created.";
                }, {
                    readonly type: "account.external_account.deleted";
                    readonly summary: "Occurs whenever an external account is deleted.";
                }, {
                    readonly type: "account.external_account.updated";
                    readonly summary: "Occurs whenever an external account is updated.";
                }, {
                    readonly type: "account.updated";
                    readonly summary: "Occurs whenever an account status or property has changed.";
                }, {
                    readonly type: "application_fee.created";
                    readonly summary: "Occurs whenever an application fee is created on a charge.";
                }, {
                    readonly type: "application_fee.refund.updated";
                    readonly summary: "Occurs whenever an application fee refund is updated.";
                }, {
                    readonly type: "application_fee.refunded";
                    readonly summary: "Occurs whenever an application fee is refunded, whether from refunding a charge or from refunding the application fee directly. This includes partial refunds.";
                }, {
                    readonly type: "apps.install.created";
                    readonly summary: "Occurs whenever a user installs a Stripe app. Sent to the app developer, embedding platform, and installing merchant.";
                }, {
                    readonly type: "apps.install.deleted";
                    readonly summary: "Occurs whenever a user uninstalls a Stripe app. Sent to the app developer, embedding platform, and installing merchant.";
                }, {
                    readonly type: "apps.install.updated";
                    readonly summary: "Occurs whenever a user updates a Stripe app. Sent to the app developer, embedding platform, and installing merchant.";
                }, {
                    readonly type: "balance.available";
                    readonly summary: "Occurs whenever your Stripe balance has been updated (e.g., when a charge is available to be paid out). By default, Stripe automatically transfers funds in your balance to your bank account on a daily basis. This event is not fired for negative transactions.";
                }, {
                    readonly type: "balance_settings.updated";
                    readonly summary: "Occurs whenever a balance settings status or property has changed.";
                }, {
                    readonly type: "billing.alert.triggered";
                    readonly summary: "Occurs whenever your custom alert threshold is met.";
                }, {
                    readonly type: "billing.credit_balance_transaction.created";
                    readonly summary: "Occurs when a credit balance transaction is created";
                }, {
                    readonly type: "billing.credit_grant.created";
                    readonly summary: "Occurs when a credit grant is created";
                }, {
                    readonly type: "billing.credit_grant.updated";
                    readonly summary: "Occurs when a credit grant is updated";
                }, {
                    readonly type: "billing.meter.created";
                    readonly summary: "Occurs when a meter is created";
                }, {
                    readonly type: "billing.meter.deactivated";
                    readonly summary: "Occurs when a meter is deactivated";
                }, {
                    readonly type: "billing.meter.reactivated";
                    readonly summary: "Occurs when a meter is reactivated";
                }, {
                    readonly type: "billing.meter.updated";
                    readonly summary: "Occurs when a meter is updated";
                }, {
                    readonly type: "billing_portal.configuration.created";
                    readonly summary: "Occurs whenever a portal configuration is created.";
                }, {
                    readonly type: "billing_portal.configuration.updated";
                    readonly summary: "Occurs whenever a portal configuration is updated.";
                }, {
                    readonly type: "billing_portal.session.created";
                    readonly summary: "Occurs whenever a portal session is created.";
                }, {
                    readonly type: "capability.updated";
                    readonly summary: "Occurs whenever a capability has new requirements or a new status.";
                }, {
                    readonly type: "cash_balance.funds_available";
                    readonly summary: "Occurs whenever there is a positive remaining cash balance after Stripe automatically reconciles new funds into the cash balance. If you enabled manual reconciliation, this webhook will fire whenever there are new funds into the cash balance.";
                }, {
                    readonly type: "charge.captured";
                    readonly summary: "Occurs whenever a previously uncaptured charge is captured.";
                }, {
                    readonly type: "charge.dispute.closed";
                    readonly summary: "Occurs when a dispute is closed and the dispute status changes to lost, warning_closed, or won.";
                }, {
                    readonly type: "charge.dispute.created";
                    readonly summary: "Occurs whenever a customer disputes a charge with their bank.";
                }, {
                    readonly type: "charge.dispute.funds_reinstated";
                    readonly summary: "Occurs when funds are reinstated to your account after a dispute is closed. This includes partially refunded payments.";
                }, {
                    readonly type: "charge.dispute.funds_withdrawn";
                    readonly summary: "Occurs when funds are removed from your account due to a dispute.";
                }, {
                    readonly type: "charge.dispute.updated";
                    readonly summary: "Occurs when the dispute is updated (usually with evidence).";
                }, {
                    readonly type: "charge.expired";
                    readonly summary: "Occurs whenever an uncaptured charge expires.";
                }, {
                    readonly type: "charge.failed";
                    readonly summary: "Occurs whenever a failed charge attempt occurs.";
                }, {
                    readonly type: "charge.pending";
                    readonly summary: "Occurs whenever a pending charge is created.";
                }, {
                    readonly type: "charge.refund.updated";
                    readonly summary: "Occurs whenever a refund is updated on selected payment methods. For updates on all refunds, listen to refund.updated instead.";
                }, {
                    readonly type: "charge.refunded";
                    readonly summary: "Occurs whenever a charge is refunded, including partial refunds. Listen to refund.created for information about the refund.";
                }, {
                    readonly type: "charge.succeeded";
                    readonly summary: "Occurs whenever a charge is successful.";
                }, {
                    readonly type: "charge.updated";
                    readonly summary: "Occurs whenever a charge description or metadata is updated, or upon an asynchronous capture.";
                }, {
                    readonly type: "checkout.session.async_payment_failed";
                    readonly summary: "Occurs when a payment intent using a delayed payment method fails.";
                }, {
                    readonly type: "checkout.session.async_payment_succeeded";
                    readonly summary: "Occurs when a payment intent using a delayed payment method finally succeeds.";
                }, {
                    readonly type: "checkout.session.completed";
                    readonly summary: "Occurs when a Checkout Session has been successfully completed.";
                }, {
                    readonly type: "checkout.session.expired";
                    readonly summary: "Occurs when a Checkout Session is expired.";
                }, {
                    readonly type: "climate.order.canceled";
                    readonly summary: "Occurs when a Climate order is canceled.";
                }, {
                    readonly type: "climate.order.created";
                    readonly summary: "Occurs when a Climate order is created.";
                }, {
                    readonly type: "climate.order.delayed";
                    readonly summary: "Occurs when a Climate order is delayed.";
                }, {
                    readonly type: "climate.order.delivered";
                    readonly summary: "Occurs when a Climate order is delivered.";
                }, {
                    readonly type: "climate.order.product_substituted";
                    readonly summary: "Occurs when a Climate order’s product is substituted for another.";
                }, {
                    readonly type: "climate.product.created";
                    readonly summary: "Occurs when a Climate product is created.";
                }, {
                    readonly type: "climate.product.pricing_updated";
                    readonly summary: "Occurs when a Climate product is updated.";
                }, {
                    readonly type: "coupon.created";
                    readonly summary: "Occurs whenever a coupon is created.";
                }, {
                    readonly type: "coupon.deleted";
                    readonly summary: "Occurs whenever a coupon is deleted.";
                }, {
                    readonly type: "coupon.updated";
                    readonly summary: "Occurs whenever a coupon is updated.";
                }, {
                    readonly type: "credit_note.created";
                    readonly summary: "Occurs whenever a credit note is created.";
                }, {
                    readonly type: "credit_note.updated";
                    readonly summary: "Occurs whenever a credit note is updated.";
                }, {
                    readonly type: "credit_note.voided";
                    readonly summary: "Occurs whenever a credit note is voided.";
                }, {
                    readonly type: "customer.created";
                    readonly summary: "Occurs whenever a new customer is created.";
                }, {
                    readonly type: "customer.deleted";
                    readonly summary: "Occurs whenever a customer is deleted.";
                }, {
                    readonly type: "customer.discount.created";
                    readonly summary: "Occurs whenever a coupon is attached to a customer.";
                }, {
                    readonly type: "customer.discount.deleted";
                    readonly summary: "Occurs whenever a coupon is removed from a customer.";
                }, {
                    readonly type: "customer.discount.updated";
                    readonly summary: "Occurs whenever a customer is switched from one coupon to another.";
                }, {
                    readonly type: "customer.source.created";
                    readonly summary: "Occurs whenever a new source is created for a customer.";
                }, {
                    readonly type: "customer.source.deleted";
                    readonly summary: "Occurs whenever a source is removed from a customer.";
                }, {
                    readonly type: "customer.source.expiring";
                    readonly summary: "Occurs whenever a card or source will expire at the end of the month. This event only works with legacy integrations using Card or Source objects. If you use the PaymentMethod API, this event won’t occur.";
                }, {
                    readonly type: "customer.source.updated";
                    readonly summary: "Occurs whenever a source’s details are changed.";
                }, {
                    readonly type: "customer.subscription.created";
                    readonly summary: "Occurs whenever a customer is signed up for a new plan.";
                }, {
                    readonly type: "customer.subscription.deleted";
                    readonly summary: "Occurs whenever a customer’s subscription ends.";
                }, {
                    readonly type: "customer.subscription.paused";
                    readonly summary: "Occurs whenever a customer’s subscription is paused. Only applies when subscriptions enter status=paused, not when payment collection is paused.";
                }, {
                    readonly type: "customer.subscription.pending_update_applied";
                    readonly summary: "Occurs whenever a customer’s subscription’s pending update is applied, and the subscription is updated.";
                }, {
                    readonly type: "customer.subscription.pending_update_expired";
                    readonly summary: "Occurs whenever a customer’s subscription’s pending update expires before the related invoice is paid.";
                }, {
                    readonly type: "customer.subscription.resumed";
                    readonly summary: "Occurs whenever a customer’s subscription is no longer paused. Only applies when a status=paused subscription is resumed, not when payment collection is resumed.";
                }, {
                    readonly type: "customer.subscription.trial_will_end";
                    readonly summary: "Occurs three days before a subscription’s trial period is scheduled to end, or immediately when a trial is ended early (for example, with trial_end=now or when a Customer Portal plan change ends a trial). If a trial is shortened so that fewer than three days remain, this event can fire immediately, including during the same transaction that collects payment. Before sending payment-reminder communications from this webhook, check the subscription status and latest invoice to determine whether payment has already been collected.";
                }, {
                    readonly type: "customer.subscription.updated";
                    readonly summary: "Occurs whenever a subscription changes (e.g., switching from one plan to another, or changing the status from trial to active).";
                }, {
                    readonly type: "customer.tax_id.created";
                    readonly summary: "Occurs whenever a tax ID is created for a customer.";
                }, {
                    readonly type: "customer.tax_id.deleted";
                    readonly summary: "Occurs whenever a tax ID is deleted from a customer.";
                }, {
                    readonly type: "customer.tax_id.updated";
                    readonly summary: "Occurs whenever a customer’s tax ID is updated.";
                }, {
                    readonly type: "customer.updated";
                    readonly summary: "Occurs whenever any property of a customer changes.";
                }, {
                    readonly type: "customer_cash_balance_transaction.created";
                    readonly summary: "Occurs whenever a new customer cash balance transactions is created.";
                }, {
                    readonly type: "entitlements.active_entitlement_summary.updated";
                    readonly summary: "Occurs whenever a customer’s entitlements change.";
                }, {
                    readonly type: "file.created";
                    readonly summary: "Occurs whenever a new Stripe-generated file is available for your account.";
                }, {
                    readonly type: "financial_connections.account.account_numbers_updated";
                    readonly summary: "Occurs when a Financial Connections account’s account numbers are updated.";
                }, {
                    readonly type: "financial_connections.account.created";
                    readonly summary: "Occurs when a new Financial Connections account is created.";
                }, {
                    readonly type: "financial_connections.account.deactivated";
                    readonly summary: "Occurs when a Financial Connections account’s status is updated from active to inactive.";
                }, {
                    readonly type: "financial_connections.account.disconnected";
                    readonly summary: "Occurs when a Financial Connections account is disconnected.";
                }, {
                    readonly type: "financial_connections.account.expected_deactivation_date_updated";
                    readonly summary: "Occurs when a Financial Connections account’s expected_deactivation_date changes.";
                }, {
                    readonly type: "financial_connections.account.reactivated";
                    readonly summary: "Occurs when a Financial Connections account’s status is updated from inactive to active.";
                }, {
                    readonly type: "financial_connections.account.refreshed_balance";
                    readonly summary: "Occurs when an Account’s balance_refresh status transitions from pending to either succeeded or failed.";
                }, {
                    readonly type: "financial_connections.account.refreshed_ownership";
                    readonly summary: "Occurs when an Account’s ownership_refresh status transitions from pending to either succeeded or failed.";
                }, {
                    readonly type: "financial_connections.account.refreshed_transactions";
                    readonly summary: "Occurs when an Account’s transaction_refresh status transitions from pending to either succeeded or failed.";
                }, {
                    readonly type: "financial_connections.account.supported_payment_method_types_updated";
                    readonly summary: "Occurs when the supported_payment_method_types array on a Financial Connections account changes.";
                }, {
                    readonly type: "financial_connections.account.upcoming_account_number_expiry";
                    readonly summary: "Occurs when an Account’s tokenized account number is about to expire.";
                }, {
                    readonly type: "financial_connections.account.upcoming_deactivation";
                    readonly summary: "Occurs when a Financial Connections account is about to become inactive.";
                }, {
                    readonly type: "financial_connections.authorization.expected_deactivation_date_updated";
                    readonly summary: "Occurs when a Financial Connections authorization’s expected_deactivation_date changes.";
                }, {
                    readonly type: "financial_connections.authorization.upcoming_deactivation";
                    readonly summary: "Occurs when a Financial Connections authorization is about to become inactive.";
                }, {
                    readonly type: "identity.verification_session.canceled";
                    readonly summary: "Occurs whenever a VerificationSession is canceled";
                }, {
                    readonly type: "identity.verification_session.created";
                    readonly summary: "Occurs whenever a VerificationSession is created";
                }, {
                    readonly type: "identity.verification_session.processing";
                    readonly summary: "Occurs whenever a VerificationSession transitions to processing";
                }, {
                    readonly type: "identity.verification_session.redacted";
                    readonly summary: "Occurs whenever a VerificationSession is redacted.";
                }, {
                    readonly type: "identity.verification_session.requires_input";
                    readonly summary: "Occurs whenever a VerificationSession transitions to require user input";
                }, {
                    readonly type: "identity.verification_session.verified";
                    readonly summary: "Occurs whenever a VerificationSession transitions to verified";
                }, {
                    readonly type: "invoice.created";
                    readonly summary: "Occurs whenever a new invoice is created. To learn how webhooks can be used with this event, and how they can affect it, see Using Webhooks with Subscriptions.";
                }, {
                    readonly type: "invoice.deleted";
                    readonly summary: "Occurs whenever a draft invoice is deleted. Note: This event is not sent for invoice previews.";
                }, {
                    readonly type: "invoice.finalization_failed";
                    readonly summary: "Occurs whenever a draft invoice cannot be finalized. See the invoice’s last finalization error for details.";
                }, {
                    readonly type: "invoice.finalized";
                    readonly summary: "Occurs whenever a draft invoice is finalized and updated to be an open invoice.";
                }, {
                    readonly type: "invoice.marked_uncollectible";
                    readonly summary: "Occurs whenever an invoice is marked uncollectible.";
                }, {
                    readonly type: "invoice.overdue";
                    readonly summary: "Occurs X number of days after an invoice becomes due—where X is determined by Automations";
                }, {
                    readonly type: "invoice.overpaid";
                    readonly summary: "Occurs when an invoice transitions to paid with a non-zero amount_overpaid.";
                }, {
                    readonly type: "invoice.paid";
                    readonly summary: "Occurs whenever an invoice payment attempt succeeds or an invoice is marked as paid out-of-band.";
                }, {
                    readonly type: "invoice.payment_action_required";
                    readonly summary: "Occurs whenever an invoice payment attempt requires further user action to complete.";
                }, {
                    readonly type: "invoice.payment_attempt_required";
                    readonly summary: "Occurs when an invoice requires a payment using a payment method that cannot be processed by Stripe.";
                }, {
                    readonly type: "invoice.payment_failed";
                    readonly summary: "Occurs whenever an invoice payment attempt fails, due to either a declined payment, including soft decline, or to the lack of a stored payment method.";
                }, {
                    readonly type: "invoice.payment_succeeded";
                    readonly summary: "Occurs whenever an invoice payment attempt succeeds.";
                }, {
                    readonly type: "invoice.sent";
                    readonly summary: "Occurs whenever an invoice email is sent out.";
                }, {
                    readonly type: "invoice.upcoming";
                    readonly summary: "Occurs X number of days before a subscription is scheduled to create an invoice that is automatically charged—where X is determined by your subscriptions settings. Note: The received Invoice object will not have an invoice ID.";
                }, {
                    readonly type: "invoice.updated";
                    readonly summary: "Occurs whenever an invoice changes (e.g., the invoice amount).";
                }, {
                    readonly type: "invoice.voided";
                    readonly summary: "Occurs whenever an invoice is voided.";
                }, {
                    readonly type: "invoice.will_be_due";
                    readonly summary: "Occurs X number of days before an invoice becomes due—where X is determined by Automations";
                }, {
                    readonly type: "invoice_payment.paid";
                    readonly summary: "Occurs when an InvoicePayment is successfully paid.";
                }, {
                    readonly type: "invoiceitem.created";
                    readonly summary: "Occurs whenever an invoice item is created.";
                }, {
                    readonly type: "invoiceitem.deleted";
                    readonly summary: "Occurs whenever an invoice item is deleted.";
                }, {
                    readonly type: "issuing_authorization.created";
                    readonly summary: "Occurs whenever an authorization is created. For verification authorizations, this event is only accessible via private preview.";
                }, {
                    readonly type: "issuing_authorization.request";
                    readonly summary: "Represents a synchronous request for authorization, see Using your integration to handle authorization requests.";
                }, {
                    readonly type: "issuing_authorization.updated";
                    readonly summary: "Occurs whenever an authorization is updated. For verification authorizations, this event is only accessible via private preview.";
                }, {
                    readonly type: "issuing_card.created";
                    readonly summary: "Occurs whenever a card is created.";
                }, {
                    readonly type: "issuing_card.updated";
                    readonly summary: "Occurs whenever a card is updated.";
                }, {
                    readonly type: "issuing_cardholder.created";
                    readonly summary: "Occurs whenever a cardholder is created.";
                }, {
                    readonly type: "issuing_cardholder.updated";
                    readonly summary: "Occurs whenever a cardholder is updated.";
                }, {
                    readonly type: "issuing_dispute.closed";
                    readonly summary: "Occurs whenever a dispute is won, lost or expired.";
                }, {
                    readonly type: "issuing_dispute.created";
                    readonly summary: "Occurs whenever a dispute is created.";
                }, {
                    readonly type: "issuing_dispute.funds_reinstated";
                    readonly summary: "Occurs whenever funds are reinstated to your account for an Issuing dispute.";
                }, {
                    readonly type: "issuing_dispute.funds_rescinded";
                    readonly summary: "Occurs whenever funds are deducted from your account for an Issuing dispute.";
                }, {
                    readonly type: "issuing_dispute.submitted";
                    readonly summary: "Occurs whenever a dispute is submitted.";
                }, {
                    readonly type: "issuing_dispute.updated";
                    readonly summary: "Occurs whenever a dispute is updated.";
                }, {
                    readonly type: "issuing_personalization_design.activated";
                    readonly summary: "Occurs whenever a personalization design is activated following the activation of the physical bundle that belongs to it.";
                }, {
                    readonly type: "issuing_personalization_design.deactivated";
                    readonly summary: "Occurs whenever a personalization design is deactivated following the deactivation of the physical bundle that belongs to it.";
                }, {
                    readonly type: "issuing_personalization_design.rejected";
                    readonly summary: "Occurs whenever a personalization design is rejected by design review.";
                }, {
                    readonly type: "issuing_personalization_design.updated";
                    readonly summary: "Occurs whenever a personalization design is updated.";
                }, {
                    readonly type: "issuing_token.created";
                    readonly summary: "Occurs whenever an issuing digital wallet token is created.";
                }, {
                    readonly type: "issuing_token.updated";
                    readonly summary: "Occurs whenever an issuing digital wallet token is updated.";
                }, {
                    readonly type: "issuing_transaction.created";
                    readonly summary: "Occurs whenever an issuing transaction is created.";
                }, {
                    readonly type: "issuing_transaction.purchase_details_receipt_updated";
                    readonly summary: "Occurs whenever an issuing transaction is updated with receipt data.";
                }, {
                    readonly type: "issuing_transaction.updated";
                    readonly summary: "Occurs whenever an issuing transaction is updated.";
                }, {
                    readonly type: "mandate.updated";
                    readonly summary: "Occurs whenever a Mandate is updated.";
                }, {
                    readonly type: "payment_intent.amount_capturable_updated";
                    readonly summary: "Occurs when a PaymentIntent has funds to be captured. Check the amount_capturable property on the PaymentIntent to determine the amount that can be captured. You may capture the PaymentIntent with an amount_to_capture value up to the specified amount. Learn more about capturing PaymentIntents.";
                }, {
                    readonly type: "payment_intent.canceled";
                    readonly summary: "Occurs when a PaymentIntent is canceled.";
                }, {
                    readonly type: "payment_intent.created";
                    readonly summary: "Occurs when a new PaymentIntent is created.";
                }, {
                    readonly type: "payment_intent.partially_funded";
                    readonly summary: "Occurs when funds are applied to a customer_balance PaymentIntent and the ‘amount_remaining’ changes.";
                }, {
                    readonly type: "payment_intent.payment_failed";
                    readonly summary: "Occurs when a PaymentIntent has failed the attempt to create a payment method or a payment.";
                }, {
                    readonly type: "payment_intent.processing";
                    readonly summary: "Occurs when a PaymentIntent has started processing.";
                }, {
                    readonly type: "payment_intent.requires_action";
                    readonly summary: "Occurs when a PaymentIntent transitions to requires_action state";
                }, {
                    readonly type: "payment_intent.succeeded";
                    readonly summary: "Occurs when a PaymentIntent has successfully completed payment.";
                }, {
                    readonly type: "payment_link.created";
                    readonly summary: "Occurs when a payment link is created.";
                }, {
                    readonly type: "payment_link.updated";
                    readonly summary: "Occurs when a payment link is updated.";
                }, {
                    readonly type: "payment_method.attached";
                    readonly summary: "Occurs whenever a new payment method is attached to a customer.";
                }, {
                    readonly type: "payment_method.automatically_updated";
                    readonly summary: "Occurs whenever a payment method’s details are automatically updated by the network.";
                }, {
                    readonly type: "payment_method.detached";
                    readonly summary: "Occurs whenever a payment method is detached from a customer.";
                }, {
                    readonly type: "payment_method.updated";
                    readonly summary: "Occurs whenever a payment method is updated via the PaymentMethod update API.";
                }, {
                    readonly type: "payout.canceled";
                    readonly summary: "Occurs whenever a payout is canceled.";
                }, {
                    readonly type: "payout.created";
                    readonly summary: "Occurs whenever a payout is created.";
                }, {
                    readonly type: "payout.failed";
                    readonly summary: "Occurs whenever a payout attempt fails.";
                }, {
                    readonly type: "payout.paid";
                    readonly summary: "Occurs whenever a payout is expected to be available in the destination account. If the payout fails, a payout.failed notification is also sent, at a later time.";
                }, {
                    readonly type: "payout.reconciliation_completed";
                    readonly summary: "Occurs whenever balance transactions paid out in an automatic payout can be queried.";
                }, {
                    readonly type: "payout.updated";
                    readonly summary: "Occurs whenever a payout is updated.";
                }, {
                    readonly type: "person.created";
                    readonly summary: "Occurs whenever a person associated with an account is created.";
                }, {
                    readonly type: "person.deleted";
                    readonly summary: "Occurs whenever a person associated with an account is deleted.";
                }, {
                    readonly type: "person.updated";
                    readonly summary: "Occurs whenever a person associated with an account is updated.";
                }, {
                    readonly type: "plan.created";
                    readonly summary: "Occurs whenever a plan is created.";
                }, {
                    readonly type: "plan.deleted";
                    readonly summary: "Occurs whenever a plan is deleted.";
                }, {
                    readonly type: "plan.updated";
                    readonly summary: "Occurs whenever a plan is updated.";
                }, {
                    readonly type: "price.created";
                    readonly summary: "Occurs whenever a price is created.";
                }, {
                    readonly type: "price.deleted";
                    readonly summary: "Occurs whenever a price is deleted.";
                }, {
                    readonly type: "price.updated";
                    readonly summary: "Occurs whenever a price is updated.";
                }, {
                    readonly type: "product.created";
                    readonly summary: "Occurs whenever a product is created.";
                }, {
                    readonly type: "product.deleted";
                    readonly summary: "Occurs whenever a product is deleted.";
                }, {
                    readonly type: "product.updated";
                    readonly summary: "Occurs whenever a product is updated.";
                }, {
                    readonly type: "promotion_code.created";
                    readonly summary: "Occurs whenever a promotion code is created.";
                }, {
                    readonly type: "promotion_code.updated";
                    readonly summary: "Occurs whenever a promotion code is updated.";
                }, {
                    readonly type: "quote.accepted";
                    readonly summary: "Occurs whenever a quote is accepted.";
                }, {
                    readonly type: "quote.canceled";
                    readonly summary: "Occurs whenever a quote is canceled.";
                }, {
                    readonly type: "quote.created";
                    readonly summary: "Occurs whenever a quote is created.";
                }, {
                    readonly type: "quote.finalized";
                    readonly summary: "Occurs whenever a quote is finalized.";
                }, {
                    readonly type: "radar.early_fraud_warning.created";
                    readonly summary: "Occurs whenever an early fraud warning is created.";
                }, {
                    readonly type: "radar.early_fraud_warning.updated";
                    readonly summary: "Occurs whenever an early fraud warning is updated.";
                }, {
                    readonly type: "refund.created";
                    readonly summary: "Occurs whenever a refund is created.";
                }, {
                    readonly type: "refund.failed";
                    readonly summary: "Occurs whenever a refund has failed.";
                }, {
                    readonly type: "refund.updated";
                    readonly summary: "Occurs whenever a refund is updated.";
                }, {
                    readonly type: "reporting.report_run.failed";
                    readonly summary: "Occurs whenever a requested ReportRun failed to complete.";
                }, {
                    readonly type: "reporting.report_run.succeeded";
                    readonly summary: "Occurs whenever a requested ReportRun completed successfully.";
                }, {
                    readonly type: "reporting.report_type.updated";
                    readonly summary: "Occurs whenever a ReportType is updated (typically to indicate that a new day’s data has come available).";
                }, {
                    readonly type: "reserve.hold.created";
                    readonly summary: "Occurs when a reserve hold is created.";
                }, {
                    readonly type: "reserve.hold.updated";
                    readonly summary: "Occurs when a reserve hold is updated.";
                }, {
                    readonly type: "reserve.plan.created";
                    readonly summary: "Occurs when a reserve plan is created.";
                }, {
                    readonly type: "reserve.plan.disabled";
                    readonly summary: "Occurs when a reserve plan is disabled.";
                }, {
                    readonly type: "reserve.plan.expired";
                    readonly summary: "Occurs when a reserve plan expires.";
                }, {
                    readonly type: "reserve.plan.updated";
                    readonly summary: "Occurs when a reserve plan is updated.";
                }, {
                    readonly type: "reserve.release.created";
                    readonly summary: "Occurs when a reserve release is created.";
                }, {
                    readonly type: "review.closed";
                    readonly summary: "Occurs whenever a review is closed. The review’s reason field indicates why: approved, disputed, refunded, refunded_as_fraud, or canceled.";
                }, {
                    readonly type: "review.opened";
                    readonly summary: "Occurs whenever a review is opened.";
                }, {
                    readonly type: "setup_intent.canceled";
                    readonly summary: "Occurs when a SetupIntent is canceled.";
                }, {
                    readonly type: "setup_intent.created";
                    readonly summary: "Occurs when a new SetupIntent is created.";
                }, {
                    readonly type: "setup_intent.requires_action";
                    readonly summary: "Occurs when a SetupIntent is in requires_action state.";
                }, {
                    readonly type: "setup_intent.setup_failed";
                    readonly summary: "Occurs when a SetupIntent has failed the attempt to setup a payment method.";
                }, {
                    readonly type: "setup_intent.succeeded";
                    readonly summary: "Occurs when a SetupIntent has successfully setup a payment method.";
                }, {
                    readonly type: "sigma.scheduled_query_run.created";
                    readonly summary: "Occurs whenever a Sigma scheduled query run finishes.";
                }, {
                    readonly type: "source.canceled";
                    readonly summary: "Occurs whenever a source is canceled.";
                }, {
                    readonly type: "source.chargeable";
                    readonly summary: "Occurs whenever a source transitions to chargeable.";
                }, {
                    readonly type: "source.failed";
                    readonly summary: "Occurs whenever a source fails.";
                }, {
                    readonly type: "source.mandate_notification";
                    readonly summary: "Occurs whenever a source mandate notification method is set to manual.";
                }, {
                    readonly type: "source.refund_attributes_required";
                    readonly summary: "Occurs whenever the refund attributes are required on a receiver source to process a refund or a mispayment.";
                }, {
                    readonly type: "source.transaction.created";
                    readonly summary: "Occurs whenever a source transaction is created.";
                }, {
                    readonly type: "source.transaction.updated";
                    readonly summary: "Occurs whenever a source transaction is updated.";
                }, {
                    readonly type: "subscription_schedule.aborted";
                    readonly summary: "Occurs whenever a subscription schedule is canceled due to the underlying subscription being canceled because of delinquency.";
                }, {
                    readonly type: "subscription_schedule.canceled";
                    readonly summary: "Occurs whenever a subscription schedule is canceled.";
                }, {
                    readonly type: "subscription_schedule.completed";
                    readonly summary: "Occurs whenever a new subscription schedule is completed.";
                }, {
                    readonly type: "subscription_schedule.created";
                    readonly summary: "Occurs whenever a new subscription schedule is created.";
                }, {
                    readonly type: "subscription_schedule.expiring";
                    readonly summary: "Occurs 7 days before a subscription schedule will expire.";
                }, {
                    readonly type: "subscription_schedule.released";
                    readonly summary: "Occurs whenever a new subscription schedule is released.";
                }, {
                    readonly type: "subscription_schedule.updated";
                    readonly summary: "Occurs whenever a subscription schedule is updated.";
                }, {
                    readonly type: "tax.settings.updated";
                    readonly summary: "Occurs whenever tax settings is updated.";
                }, {
                    readonly type: "tax_rate.created";
                    readonly summary: "Occurs whenever a new tax rate is created.";
                }, {
                    readonly type: "tax_rate.updated";
                    readonly summary: "Occurs whenever a tax rate is updated.";
                }, {
                    readonly type: "terminal.reader.action_failed";
                    readonly summary: "Occurs whenever an action sent to a Terminal reader failed.";
                }, {
                    readonly type: "terminal.reader.action_succeeded";
                    readonly summary: "Occurs whenever an action sent to a Terminal reader was successful.";
                }, {
                    readonly type: "terminal.reader.action_updated";
                    readonly summary: "Occurs whenever an action sent to a Terminal reader is updated.";
                }, {
                    readonly type: "test_helpers.test_clock.advancing";
                    readonly summary: "Occurs whenever a test clock starts advancing.";
                }, {
                    readonly type: "test_helpers.test_clock.created";
                    readonly summary: "Occurs whenever a test clock is created.";
                }, {
                    readonly type: "test_helpers.test_clock.deleted";
                    readonly summary: "Occurs whenever a test clock is deleted.";
                }, {
                    readonly type: "test_helpers.test_clock.internal_failure";
                    readonly summary: "Occurs whenever a test clock fails to advance its frozen time.";
                }, {
                    readonly type: "test_helpers.test_clock.ready";
                    readonly summary: "Occurs whenever a test clock transitions to a ready status.";
                }, {
                    readonly type: "three_d_secure.authentication.canceled";
                    readonly summary: "Occurs when a 3DS Authentication’s status transitions to ‘canceled’";
                }, {
                    readonly type: "three_d_secure.authentication.challenge_started";
                    readonly summary: "Occurs when a 3DS Authentication’s ‘challenge_url’ was loaded.";
                }, {
                    readonly type: "three_d_secure.authentication.errored";
                    readonly summary: "Occurs when a 3DS Authentication’s status transitions to ‘error’";
                }, {
                    readonly type: "three_d_secure.authentication.failed";
                    readonly summary: "Occurs when a 3DS Authentication’s status transitions to ‘failed’";
                }, {
                    readonly type: "three_d_secure.authentication.requires_challenge";
                    readonly summary: "Occurs when a 3DS Authentication’s status transitions to ‘requires_challenge’";
                }, {
                    readonly type: "three_d_secure.authentication.requires_submission";
                    readonly summary: "Occurs when a 3DS Authentication’s status transitions to ‘requires_submission’";
                }, {
                    readonly type: "three_d_secure.authentication.succeeded";
                    readonly summary: "Occurs when a 3DS Authentication’s status transitions to ‘succeeded’";
                }, {
                    readonly type: "topup.canceled";
                    readonly summary: "Occurs whenever a top-up is canceled.";
                }, {
                    readonly type: "topup.created";
                    readonly summary: "Occurs whenever a top-up is created.";
                }, {
                    readonly type: "topup.failed";
                    readonly summary: "Occurs whenever a top-up fails.";
                }, {
                    readonly type: "topup.reversed";
                    readonly summary: "Occurs whenever a top-up is reversed.";
                }, {
                    readonly type: "topup.succeeded";
                    readonly summary: "Occurs whenever a top-up succeeds.";
                }, {
                    readonly type: "transfer.created";
                    readonly summary: "Occurs whenever a transfer is created.";
                }, {
                    readonly type: "transfer.reversed";
                    readonly summary: "Occurs whenever a transfer is reversed, including partial reversals.";
                }, {
                    readonly type: "transfer.updated";
                    readonly summary: "Occurs whenever a transfer’s description or metadata is updated.";
                }, {
                    readonly type: "treasury.credit_reversal.created";
                    readonly summary: "Occurs whenever a CreditReversal is created.";
                }, {
                    readonly type: "treasury.credit_reversal.posted";
                    readonly summary: "Occurs whenever a CreditReversal post is posted.";
                }, {
                    readonly type: "treasury.debit_reversal.completed";
                    readonly summary: "Occurs whenever a DebitReversal is completed.";
                }, {
                    readonly type: "treasury.debit_reversal.created";
                    readonly summary: "Occurs whenever a DebitReversal is created.";
                }, {
                    readonly type: "treasury.debit_reversal.initial_credit_granted";
                    readonly summary: "Occurs whenever an initial credit is granted on a DebitReversal.";
                }, {
                    readonly type: "treasury.financial_account.closed";
                    readonly summary: "Occurs whenever the status of the FinancialAccount becomes closed.";
                }, {
                    readonly type: "treasury.financial_account.created";
                    readonly summary: "Occurs whenever a new FinancialAccount is created.";
                }, {
                    readonly type: "treasury.financial_account.features_status_updated";
                    readonly summary: "Occurs whenever the statuses of any features within an existing FinancialAccount are updated.";
                }, {
                    readonly type: "treasury.inbound_transfer.canceled";
                    readonly summary: "Occurs whenever an InboundTransfer is canceled.";
                }, {
                    readonly type: "treasury.inbound_transfer.created";
                    readonly summary: "Occurs whenever an InboundTransfer is created.";
                }, {
                    readonly type: "treasury.inbound_transfer.failed";
                    readonly summary: "Occurs whenever an InboundTransfer has failed.";
                }, {
                    readonly type: "treasury.inbound_transfer.succeeded";
                    readonly summary: "Occurs whenever an InboundTransfer has succeeded.";
                }, {
                    readonly type: "treasury.outbound_payment.canceled";
                    readonly summary: "Occurs whenever an OutboundPayment is canceled.";
                }, {
                    readonly type: "treasury.outbound_payment.created";
                    readonly summary: "Occurs whenever a new OutboundPayment is successfully created.";
                }, {
                    readonly type: "treasury.outbound_payment.expected_arrival_date_updated";
                    readonly summary: "Occurs whenever the arrival date on an OutboundPayment updates.";
                }, {
                    readonly type: "treasury.outbound_payment.failed";
                    readonly summary: "Occurs whenever an OutboundPayment fails.";
                }, {
                    readonly type: "treasury.outbound_payment.posted";
                    readonly summary: "Occurs whenever an OutboundPayment posts.";
                }, {
                    readonly type: "treasury.outbound_payment.returned";
                    readonly summary: "Occurs whenever an OutboundPayment is returned.";
                }, {
                    readonly type: "treasury.outbound_payment.tracking_details_updated";
                    readonly summary: "Occurs whenever tracking_details on an OutboundPayment is updated.";
                }, {
                    readonly type: "treasury.outbound_transfer.canceled";
                    readonly summary: "Occurs whenever an OutboundTransfer is canceled.";
                }, {
                    readonly type: "treasury.outbound_transfer.created";
                    readonly summary: "Occurs whenever an OutboundTransfer is created.";
                }, {
                    readonly type: "treasury.outbound_transfer.expected_arrival_date_updated";
                    readonly summary: "Occurs whenever the arrival date on an OutboundTransfer updates.";
                }, {
                    readonly type: "treasury.outbound_transfer.failed";
                    readonly summary: "Occurs whenever an OutboundTransfer has failed.";
                }, {
                    readonly type: "treasury.outbound_transfer.posted";
                    readonly summary: "Occurs whenever an OutboundTransfer is posted.";
                }, {
                    readonly type: "treasury.outbound_transfer.returned";
                    readonly summary: "Occurs whenever an OutboundTransfer is returned.";
                }, {
                    readonly type: "treasury.outbound_transfer.tracking_details_updated";
                    readonly summary: "Occurs whenever tracking_details on an OutboundTransfer is updated.";
                }, {
                    readonly type: "treasury.received_credit.created";
                    readonly summary: "Occurs whenever a received_credit is created as a result of funds being pushed by another account.";
                }, {
                    readonly type: "treasury.received_credit.failed";
                    readonly summary: "Occurs whenever a received_credit transitions to a failed state. Only applicable for check acceptance.";
                }, {
                    readonly type: "treasury.received_credit.succeeded";
                    readonly summary: "Occurs whenever a received_credit transitions to a succeeded state. Only applicable for check acceptance.";
                }, {
                    readonly type: "treasury.received_debit.created";
                    readonly summary: "Occurs whenever a received_debit is created as a result of funds being pulled by another account.";
                }];
            };
            readonly cli: readonly [{
                readonly name: "Stripe CLI";
                readonly command: "stripe";
                readonly install: readonly [{
                    readonly manager: "npm";
                    readonly package: "@stripe/cli";
                    readonly version: "1.55.15";
                }, {
                    readonly manager: "apt";
                    readonly package: "stripe";
                    readonly version: "1.55.15";
                }];
                readonly credential: "api_key";
                readonly env: "STRIPE_API_KEY";
                readonly hosts: readonly ["api.stripe.com"];
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Stripe";
                readonly permissions: "What you grant on Stripe's consent page: one or more live mode accounts or sandboxes, with permissions set for each. This sign-in works on the MCP server only, not on the API. Stripe ends the session 14 days after you sign in; after that you sign in again.";
                readonly discover: "https://mcp.stripe.com";
            };
            readonly agent_key: {
                readonly type: "secret";
                readonly label: "Agent API key";
                readonly permissions: "Only what was chosen for the key when it was created: no access, read or write for each kind of data. Because the key is tagged as an agent's, Stripe also applies the account's approval rules, which hold sensitive actions such as payouts and refunds for a reviewer.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Agent API key";
                    readonly secret: true;
                    readonly placeholder: "rk_live_...";
                    readonly help: "Create a restricted key at dashboard.stripe.com/apikeys and, when Stripe asks what the key is for, choose \"Authorizing agent access to your account\". A key made in a sandbox reaches test data only.";
                }];
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Restricted or secret API key";
                readonly permissions: "A restricted key (rk_...) can do only what was chosen for it: no access, read or write for each kind of data. A secret key (sk_...) can do everything on the account, which is why Stripe recommends a restricted key. This key works on the API only.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly placeholder: "rk_live_...";
                    readonly help: "Create a restricted key at dashboard.stripe.com/apikeys with only the permissions the agent needs. A key made in a sandbox reaches test data only.";
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Webhook signing secret";
                readonly permissions: "Proves an event came from Stripe. Grants no access to Stripe.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly placeholder: "whsec_...";
                    readonly help: "Shown on the event destination's page in Workbench after you create it. Choose Reveal secret. Each destination has its own, and a sandbox's differs from live mode's.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://stripe.com/newsroom/information", "https://stripe.com/legal/marks", "https://stripe.com"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.stripe.com/mcp", "https://mcp.stripe.com/.well-known/oauth-protected-resource", "https://access.stripe.com/.well-known/oauth-authorization-server/mcp", "https://docs.stripe.com/mcp.md"];
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.stripe.com/api", "https://docs.stripe.com/api/accounts/retrieve", "https://docs.stripe.com/api/customers/list", "https://docs.stripe.com/api/customers/retrieve", "https://docs.stripe.com/api/authentication", "https://docs.stripe.com/api.md", "https://docs.stripe.com/api/authentication.md", "https://docs.stripe.com/api-v2-overview.md", "https://raw.githubusercontent.com/stripe/openapi/master/README.md"];
            };
            readonly credentials: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://docs.stripe.com/keys", "https://docs.stripe.com/keys/restricted-api-keys", "https://docs.stripe.com/keys.md", "https://docs.stripe.com/keys/restricted-api-keys.md"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.stripe.com/webhooks", "https://docs.stripe.com/webhooks.md", "https://docs.stripe.com/events/how-events-work", "https://docs.stripe.com/api/events/object", "https://docs.stripe.com/api/v2/core/events/object", "https://docs.stripe.com/api/webhook_endpoints/create.md", "https://docs.stripe.com/api/webhook_endpoints/object.md", "https://docs.stripe.com/api/webhook_endpoints/delete.md", "https://docs.stripe.com/api/events/types.md", "https://docs.stripe.com/treasury/connect/legacy/v1/examples/webhooks.md"];
            };
            readonly cli: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.stripe.com/cli/install", "https://docs.stripe.com/cli/api_keys", "https://docs.stripe.com/cli/get", "https://raw.githubusercontent.com/stripe/stripe-cli/master/README.md", "https://docs.stripe.com/cli/api_keys.md", "https://docs.stripe.com/cli/install.md", "https://docs.stripe.com/cli/get.md"];
            };
        };
    };
};
export default _default;
