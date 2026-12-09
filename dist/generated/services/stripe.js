export default {
    "format": 1,
    "id": "stripe",
    "name": "Stripe",
    "surfaces": {
        "webhook": {
            "protocol": "stripe-hmac",
            "setup": "import",
            "secretPrefixes": [
                "whsec_"
            ]
        }
    },
    "reference": {
        "domain": "stripe.com",
        "categories": [
            "payments"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.stripe.com",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "sign_in"
                    },
                    {
                        "credential": "agent_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {key}"
                        }
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/stripe/openapi/master/openapi/spec3.json",
                "document_operations": [
                    "GetBalance"
                ],
                "base_url": "https://api.stripe.com",
                "body": "form",
                "reads": [
                    "PostInvoicesCreatePreview"
                ],
                "accepts": [
                    {
                        "credential": "agent_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {key}"
                        }
                    },
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v1/account",
                    "account": "{id}",
                    "expect": {
                        "object": "account"
                    }
                },
                "actions": [
                    {
                        "name": "list_customers",
                        "request": "GET /v1/customers",
                        "summary": "List the first ten customers, newest first."
                    },
                    {
                        "name": "get_customer",
                        "request": "GET /v1/customers/{customer}",
                        "summary": "Read the customer with the given ID."
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "requires": "Access to Workbench in the Stripe Dashboard for the account or sandbox that sends the events. Stripe allows 16 event destinations for each.",
                "setup": [
                    "In the Stripe Dashboard, open the Webhooks tab in Workbench (dashboard.stripe.com/webhooks) and choose Create an event destination.",
                    "Select Your account to receive events from your own account.",
                    "Choose the payload format, Thin or Snapshot. For Snapshot, also select the API version.",
                    "Select the event types to send, then Continue, and choose Webhook endpoint as the destination type.",
                    "Continue, and enter this as the Endpoint URL: {events_url}",
                    "On the destination's page, choose Reveal secret and copy the signing secret (it begins whsec_) into the box below."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "Stripe-Signature",
                    "header_format": "t={timestamp},v1={signature}",
                    "signed_content": "{timestamp}.{body}",
                    "timestamp": {
                        "unit": "s",
                        "tolerance_seconds": 300
                    }
                },
                "event_type": "{body.type}",
                "event_id": "{body.id}",
                "field_formats": {
                    "id": "opaque_id"
                },
                "subscribe": {
                    "credential": "api_key",
                    "request": "POST /v1/webhook_endpoints",
                    "body_encoding": "form",
                    "body": {
                        "url": "{events_url}",
                        "enabled_events": "{types}"
                    },
                    "secret": {
                        "from_response": "{secret}"
                    },
                    "id": "{id}",
                    "unsubscribe": "DELETE /v1/webhook_endpoints/{subscription_id}",
                    "response_callback_url": "url",
                    "response_events": "enabled_events",
                    "expect": {
                        "object": "webhook_endpoint",
                        "status": "enabled"
                    },
                    "response_example": {
                        "source": "https://docs.stripe.com/api/webhook_endpoints/create?lang=curl",
                        "request_url": "https://example.com/webhooks",
                        "request_events": [
                            "charge.succeeded",
                            "charge.failed"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.stripe.com/v1/webhook_endpoints",
                            "headers": {
                                "Content-Type": "application/x-www-form-urlencoded"
                            },
                            "body": "url=https%3A%2F%2Fexample.com%2Fwebhooks&enabled_events%5B0%5D=charge.succeeded&enabled_events%5B1%5D=charge.failed"
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.stripe.com/v1/webhook_endpoints/we_example"
                        },
                        "body": {
                            "id": "we_example",
                            "object": "webhook_endpoint",
                            "enabled_events": [
                                "charge.succeeded",
                                "charge.failed"
                            ],
                            "secret": "whsec_ZXhhbXBsZS1zaWduaW5nLWtleQ==",
                            "status": "enabled",
                            "url": "https://example.com/webhooks"
                        }
                    }
                },
                "types": [
                    {
                        "type": "account.application.authorized",
                        "summary": "Occurs whenever a user authorizes an application. Sent to the related application only."
                    },
                    {
                        "type": "account.application.deauthorized",
                        "summary": "Occurs whenever a user deauthorizes an application. Sent to the related application only."
                    },
                    {
                        "type": "account.external_account.created",
                        "summary": "Occurs whenever an external account is created."
                    },
                    {
                        "type": "account.external_account.deleted",
                        "summary": "Occurs whenever an external account is deleted."
                    },
                    {
                        "type": "account.external_account.updated",
                        "summary": "Occurs whenever an external account is updated."
                    },
                    {
                        "type": "account.updated",
                        "summary": "Occurs whenever an account status or property has changed."
                    },
                    {
                        "type": "application_fee.created",
                        "summary": "Occurs whenever an application fee is created on a charge."
                    },
                    {
                        "type": "application_fee.refund.updated",
                        "summary": "Occurs whenever an application fee refund is updated."
                    },
                    {
                        "type": "application_fee.refunded",
                        "summary": "Occurs whenever an application fee is refunded, whether from refunding a charge or from refunding the application fee directly. This includes partial refunds."
                    },
                    {
                        "type": "apps.install.created",
                        "summary": "Occurs whenever a user installs a Stripe app. Sent to the app developer, embedding platform, and installing merchant."
                    },
                    {
                        "type": "apps.install.deleted",
                        "summary": "Occurs whenever a user uninstalls a Stripe app. Sent to the app developer, embedding platform, and installing merchant."
                    },
                    {
                        "type": "apps.install.updated",
                        "summary": "Occurs whenever a user updates a Stripe app. Sent to the app developer, embedding platform, and installing merchant."
                    },
                    {
                        "type": "balance.available",
                        "summary": "Occurs whenever your Stripe balance has been updated (e.g., when a charge is available to be paid out). By default, Stripe automatically transfers funds in your balance to your bank account on a daily basis. This event is not fired for negative transactions."
                    },
                    {
                        "type": "balance_settings.updated",
                        "summary": "Occurs whenever a balance settings status or property has changed."
                    },
                    {
                        "type": "billing.alert.triggered",
                        "summary": "Occurs whenever your custom alert threshold is met."
                    },
                    {
                        "type": "billing.credit_balance_transaction.created",
                        "summary": "Occurs when a credit balance transaction is created"
                    },
                    {
                        "type": "billing.credit_grant.created",
                        "summary": "Occurs when a credit grant is created"
                    },
                    {
                        "type": "billing.credit_grant.updated",
                        "summary": "Occurs when a credit grant is updated"
                    },
                    {
                        "type": "billing.meter.created",
                        "summary": "Occurs when a meter is created"
                    },
                    {
                        "type": "billing.meter.deactivated",
                        "summary": "Occurs when a meter is deactivated"
                    },
                    {
                        "type": "billing.meter.reactivated",
                        "summary": "Occurs when a meter is reactivated"
                    },
                    {
                        "type": "billing.meter.updated",
                        "summary": "Occurs when a meter is updated"
                    },
                    {
                        "type": "billing_portal.configuration.created",
                        "summary": "Occurs whenever a portal configuration is created."
                    },
                    {
                        "type": "billing_portal.configuration.updated",
                        "summary": "Occurs whenever a portal configuration is updated."
                    },
                    {
                        "type": "billing_portal.session.created",
                        "summary": "Occurs whenever a portal session is created."
                    },
                    {
                        "type": "capability.updated",
                        "summary": "Occurs whenever a capability has new requirements or a new status."
                    },
                    {
                        "type": "cash_balance.funds_available",
                        "summary": "Occurs whenever there is a positive remaining cash balance after Stripe automatically reconciles new funds into the cash balance. If you enabled manual reconciliation, this webhook will fire whenever there are new funds into the cash balance."
                    },
                    {
                        "type": "charge.captured",
                        "summary": "Occurs whenever a previously uncaptured charge is captured."
                    },
                    {
                        "type": "charge.dispute.closed",
                        "summary": "Occurs when a dispute is closed and the dispute status changes to lost, warning_closed, or won."
                    },
                    {
                        "type": "charge.dispute.created",
                        "summary": "Occurs whenever a customer disputes a charge with their bank."
                    },
                    {
                        "type": "charge.dispute.funds_reinstated",
                        "summary": "Occurs when funds are reinstated to your account after a dispute is closed. This includes partially refunded payments."
                    },
                    {
                        "type": "charge.dispute.funds_withdrawn",
                        "summary": "Occurs when funds are removed from your account due to a dispute."
                    },
                    {
                        "type": "charge.dispute.updated",
                        "summary": "Occurs when the dispute is updated (usually with evidence)."
                    },
                    {
                        "type": "charge.expired",
                        "summary": "Occurs whenever an uncaptured charge expires."
                    },
                    {
                        "type": "charge.failed",
                        "summary": "Occurs whenever a failed charge attempt occurs."
                    },
                    {
                        "type": "charge.pending",
                        "summary": "Occurs whenever a pending charge is created."
                    },
                    {
                        "type": "charge.refund.updated",
                        "summary": "Occurs whenever a refund is updated on selected payment methods. For updates on all refunds, listen to refund.updated instead."
                    },
                    {
                        "type": "charge.refunded",
                        "summary": "Occurs whenever a charge is refunded, including partial refunds. Listen to refund.created for information about the refund."
                    },
                    {
                        "type": "charge.succeeded",
                        "summary": "Occurs whenever a charge is successful."
                    },
                    {
                        "type": "charge.updated",
                        "summary": "Occurs whenever a charge description or metadata is updated, or upon an asynchronous capture."
                    },
                    {
                        "type": "checkout.session.async_payment_failed",
                        "summary": "Occurs when a payment intent using a delayed payment method fails."
                    },
                    {
                        "type": "checkout.session.async_payment_succeeded",
                        "summary": "Occurs when a payment intent using a delayed payment method finally succeeds."
                    },
                    {
                        "type": "checkout.session.completed",
                        "summary": "Occurs when a Checkout Session has been successfully completed."
                    },
                    {
                        "type": "checkout.session.expired",
                        "summary": "Occurs when a Checkout Session is expired."
                    },
                    {
                        "type": "climate.order.canceled",
                        "summary": "Occurs when a Climate order is canceled."
                    },
                    {
                        "type": "climate.order.created",
                        "summary": "Occurs when a Climate order is created."
                    },
                    {
                        "type": "climate.order.delayed",
                        "summary": "Occurs when a Climate order is delayed."
                    },
                    {
                        "type": "climate.order.delivered",
                        "summary": "Occurs when a Climate order is delivered."
                    },
                    {
                        "type": "climate.order.product_substituted",
                        "summary": "Occurs when a Climate order’s product is substituted for another."
                    },
                    {
                        "type": "climate.product.created",
                        "summary": "Occurs when a Climate product is created."
                    },
                    {
                        "type": "climate.product.pricing_updated",
                        "summary": "Occurs when a Climate product is updated."
                    },
                    {
                        "type": "coupon.created",
                        "summary": "Occurs whenever a coupon is created."
                    },
                    {
                        "type": "coupon.deleted",
                        "summary": "Occurs whenever a coupon is deleted."
                    },
                    {
                        "type": "coupon.updated",
                        "summary": "Occurs whenever a coupon is updated."
                    },
                    {
                        "type": "credit_note.created",
                        "summary": "Occurs whenever a credit note is created."
                    },
                    {
                        "type": "credit_note.updated",
                        "summary": "Occurs whenever a credit note is updated."
                    },
                    {
                        "type": "credit_note.voided",
                        "summary": "Occurs whenever a credit note is voided."
                    },
                    {
                        "type": "customer.created",
                        "summary": "Occurs whenever a new customer is created."
                    },
                    {
                        "type": "customer.deleted",
                        "summary": "Occurs whenever a customer is deleted."
                    },
                    {
                        "type": "customer.discount.created",
                        "summary": "Occurs whenever a coupon is attached to a customer."
                    },
                    {
                        "type": "customer.discount.deleted",
                        "summary": "Occurs whenever a coupon is removed from a customer."
                    },
                    {
                        "type": "customer.discount.updated",
                        "summary": "Occurs whenever a customer is switched from one coupon to another."
                    },
                    {
                        "type": "customer.source.created",
                        "summary": "Occurs whenever a new source is created for a customer."
                    },
                    {
                        "type": "customer.source.deleted",
                        "summary": "Occurs whenever a source is removed from a customer."
                    },
                    {
                        "type": "customer.source.expiring",
                        "summary": "Occurs whenever a card or source will expire at the end of the month. This event only works with legacy integrations using Card or Source objects. If you use the PaymentMethod API, this event won’t occur."
                    },
                    {
                        "type": "customer.source.updated",
                        "summary": "Occurs whenever a source’s details are changed."
                    },
                    {
                        "type": "customer.subscription.created",
                        "summary": "Occurs whenever a customer is signed up for a new plan."
                    },
                    {
                        "type": "customer.subscription.deleted",
                        "summary": "Occurs whenever a customer’s subscription ends."
                    },
                    {
                        "type": "customer.subscription.paused",
                        "summary": "Occurs whenever a customer’s subscription is paused. Only applies when subscriptions enter status=paused, not when payment collection is paused."
                    },
                    {
                        "type": "customer.subscription.pending_update_applied",
                        "summary": "Occurs whenever a customer’s subscription’s pending update is applied, and the subscription is updated."
                    },
                    {
                        "type": "customer.subscription.pending_update_expired",
                        "summary": "Occurs whenever a customer’s subscription’s pending update expires before the related invoice is paid."
                    },
                    {
                        "type": "customer.subscription.resumed",
                        "summary": "Occurs whenever a customer’s subscription is no longer paused. Only applies when a status=paused subscription is resumed, not when payment collection is resumed."
                    },
                    {
                        "type": "customer.subscription.trial_will_end",
                        "summary": "Occurs three days before a subscription’s trial period is scheduled to end, or immediately when a trial is ended early (for example, with trial_end=now or when a Customer Portal plan change ends a trial). If a trial is shortened so that fewer than three days remain, this event can fire immediately, including during the same transaction that collects payment. Before sending payment-reminder communications from this webhook, check the subscription status and latest invoice to determine whether payment has already been collected."
                    },
                    {
                        "type": "customer.subscription.updated",
                        "summary": "Occurs whenever a subscription changes (e.g., switching from one plan to another, or changing the status from trial to active)."
                    },
                    {
                        "type": "customer.tax_id.created",
                        "summary": "Occurs whenever a tax ID is created for a customer."
                    },
                    {
                        "type": "customer.tax_id.deleted",
                        "summary": "Occurs whenever a tax ID is deleted from a customer."
                    },
                    {
                        "type": "customer.tax_id.updated",
                        "summary": "Occurs whenever a customer’s tax ID is updated."
                    },
                    {
                        "type": "customer.updated",
                        "summary": "Occurs whenever any property of a customer changes."
                    },
                    {
                        "type": "customer_cash_balance_transaction.created",
                        "summary": "Occurs whenever a new customer cash balance transactions is created."
                    },
                    {
                        "type": "entitlements.active_entitlement_summary.updated",
                        "summary": "Occurs whenever a customer’s entitlements change."
                    },
                    {
                        "type": "file.created",
                        "summary": "Occurs whenever a new Stripe-generated file is available for your account."
                    },
                    {
                        "type": "financial_connections.account.account_numbers_updated",
                        "summary": "Occurs when a Financial Connections account’s account numbers are updated."
                    },
                    {
                        "type": "financial_connections.account.created",
                        "summary": "Occurs when a new Financial Connections account is created."
                    },
                    {
                        "type": "financial_connections.account.deactivated",
                        "summary": "Occurs when a Financial Connections account’s status is updated from active to inactive."
                    },
                    {
                        "type": "financial_connections.account.disconnected",
                        "summary": "Occurs when a Financial Connections account is disconnected."
                    },
                    {
                        "type": "financial_connections.account.expected_deactivation_date_updated",
                        "summary": "Occurs when a Financial Connections account’s expected_deactivation_date changes."
                    },
                    {
                        "type": "financial_connections.account.reactivated",
                        "summary": "Occurs when a Financial Connections account’s status is updated from inactive to active."
                    },
                    {
                        "type": "financial_connections.account.refreshed_balance",
                        "summary": "Occurs when an Account’s balance_refresh status transitions from pending to either succeeded or failed."
                    },
                    {
                        "type": "financial_connections.account.refreshed_ownership",
                        "summary": "Occurs when an Account’s ownership_refresh status transitions from pending to either succeeded or failed."
                    },
                    {
                        "type": "financial_connections.account.refreshed_transactions",
                        "summary": "Occurs when an Account’s transaction_refresh status transitions from pending to either succeeded or failed."
                    },
                    {
                        "type": "financial_connections.account.supported_payment_method_types_updated",
                        "summary": "Occurs when the supported_payment_method_types array on a Financial Connections account changes."
                    },
                    {
                        "type": "financial_connections.account.upcoming_account_number_expiry",
                        "summary": "Occurs when an Account’s tokenized account number is about to expire."
                    },
                    {
                        "type": "financial_connections.account.upcoming_deactivation",
                        "summary": "Occurs when a Financial Connections account is about to become inactive."
                    },
                    {
                        "type": "financial_connections.authorization.expected_deactivation_date_updated",
                        "summary": "Occurs when a Financial Connections authorization’s expected_deactivation_date changes."
                    },
                    {
                        "type": "financial_connections.authorization.upcoming_deactivation",
                        "summary": "Occurs when a Financial Connections authorization is about to become inactive."
                    },
                    {
                        "type": "identity.verification_session.canceled",
                        "summary": "Occurs whenever a VerificationSession is canceled"
                    },
                    {
                        "type": "identity.verification_session.created",
                        "summary": "Occurs whenever a VerificationSession is created"
                    },
                    {
                        "type": "identity.verification_session.processing",
                        "summary": "Occurs whenever a VerificationSession transitions to processing"
                    },
                    {
                        "type": "identity.verification_session.redacted",
                        "summary": "Occurs whenever a VerificationSession is redacted."
                    },
                    {
                        "type": "identity.verification_session.requires_input",
                        "summary": "Occurs whenever a VerificationSession transitions to require user input"
                    },
                    {
                        "type": "identity.verification_session.verified",
                        "summary": "Occurs whenever a VerificationSession transitions to verified"
                    },
                    {
                        "type": "invoice.created",
                        "summary": "Occurs whenever a new invoice is created. To learn how webhooks can be used with this event, and how they can affect it, see Using Webhooks with Subscriptions."
                    },
                    {
                        "type": "invoice.deleted",
                        "summary": "Occurs whenever a draft invoice is deleted. Note: This event is not sent for invoice previews."
                    },
                    {
                        "type": "invoice.finalization_failed",
                        "summary": "Occurs whenever a draft invoice cannot be finalized. See the invoice’s last finalization error for details."
                    },
                    {
                        "type": "invoice.finalized",
                        "summary": "Occurs whenever a draft invoice is finalized and updated to be an open invoice."
                    },
                    {
                        "type": "invoice.marked_uncollectible",
                        "summary": "Occurs whenever an invoice is marked uncollectible."
                    },
                    {
                        "type": "invoice.overdue",
                        "summary": "Occurs X number of days after an invoice becomes due—where X is determined by Automations"
                    },
                    {
                        "type": "invoice.overpaid",
                        "summary": "Occurs when an invoice transitions to paid with a non-zero amount_overpaid."
                    },
                    {
                        "type": "invoice.paid",
                        "summary": "Occurs whenever an invoice payment attempt succeeds or an invoice is marked as paid out-of-band."
                    },
                    {
                        "type": "invoice.payment_action_required",
                        "summary": "Occurs whenever an invoice payment attempt requires further user action to complete."
                    },
                    {
                        "type": "invoice.payment_attempt_required",
                        "summary": "Occurs when an invoice requires a payment using a payment method that cannot be processed by Stripe."
                    },
                    {
                        "type": "invoice.payment_failed",
                        "summary": "Occurs whenever an invoice payment attempt fails, due to either a declined payment, including soft decline, or to the lack of a stored payment method."
                    },
                    {
                        "type": "invoice.payment_succeeded",
                        "summary": "Occurs whenever an invoice payment attempt succeeds."
                    },
                    {
                        "type": "invoice.sent",
                        "summary": "Occurs whenever an invoice email is sent out."
                    },
                    {
                        "type": "invoice.upcoming",
                        "summary": "Occurs X number of days before a subscription is scheduled to create an invoice that is automatically charged—where X is determined by your subscriptions settings. Note: The received Invoice object will not have an invoice ID."
                    },
                    {
                        "type": "invoice.updated",
                        "summary": "Occurs whenever an invoice changes (e.g., the invoice amount)."
                    },
                    {
                        "type": "invoice.voided",
                        "summary": "Occurs whenever an invoice is voided."
                    },
                    {
                        "type": "invoice.will_be_due",
                        "summary": "Occurs X number of days before an invoice becomes due—where X is determined by Automations"
                    },
                    {
                        "type": "invoice_payment.paid",
                        "summary": "Occurs when an InvoicePayment is successfully paid."
                    },
                    {
                        "type": "invoiceitem.created",
                        "summary": "Occurs whenever an invoice item is created."
                    },
                    {
                        "type": "invoiceitem.deleted",
                        "summary": "Occurs whenever an invoice item is deleted."
                    },
                    {
                        "type": "issuing_authorization.created",
                        "summary": "Occurs whenever an authorization is created. For verification authorizations, this event is only accessible via private preview."
                    },
                    {
                        "type": "issuing_authorization.request",
                        "summary": "Represents a synchronous request for authorization, see Using your integration to handle authorization requests."
                    },
                    {
                        "type": "issuing_authorization.updated",
                        "summary": "Occurs whenever an authorization is updated. For verification authorizations, this event is only accessible via private preview."
                    },
                    {
                        "type": "issuing_card.created",
                        "summary": "Occurs whenever a card is created."
                    },
                    {
                        "type": "issuing_card.updated",
                        "summary": "Occurs whenever a card is updated."
                    },
                    {
                        "type": "issuing_cardholder.created",
                        "summary": "Occurs whenever a cardholder is created."
                    },
                    {
                        "type": "issuing_cardholder.updated",
                        "summary": "Occurs whenever a cardholder is updated."
                    },
                    {
                        "type": "issuing_dispute.closed",
                        "summary": "Occurs whenever a dispute is won, lost or expired."
                    },
                    {
                        "type": "issuing_dispute.created",
                        "summary": "Occurs whenever a dispute is created."
                    },
                    {
                        "type": "issuing_dispute.funds_reinstated",
                        "summary": "Occurs whenever funds are reinstated to your account for an Issuing dispute."
                    },
                    {
                        "type": "issuing_dispute.funds_rescinded",
                        "summary": "Occurs whenever funds are deducted from your account for an Issuing dispute."
                    },
                    {
                        "type": "issuing_dispute.submitted",
                        "summary": "Occurs whenever a dispute is submitted."
                    },
                    {
                        "type": "issuing_dispute.updated",
                        "summary": "Occurs whenever a dispute is updated."
                    },
                    {
                        "type": "issuing_personalization_design.activated",
                        "summary": "Occurs whenever a personalization design is activated following the activation of the physical bundle that belongs to it."
                    },
                    {
                        "type": "issuing_personalization_design.deactivated",
                        "summary": "Occurs whenever a personalization design is deactivated following the deactivation of the physical bundle that belongs to it."
                    },
                    {
                        "type": "issuing_personalization_design.rejected",
                        "summary": "Occurs whenever a personalization design is rejected by design review."
                    },
                    {
                        "type": "issuing_personalization_design.updated",
                        "summary": "Occurs whenever a personalization design is updated."
                    },
                    {
                        "type": "issuing_token.created",
                        "summary": "Occurs whenever an issuing digital wallet token is created."
                    },
                    {
                        "type": "issuing_token.updated",
                        "summary": "Occurs whenever an issuing digital wallet token is updated."
                    },
                    {
                        "type": "issuing_transaction.created",
                        "summary": "Occurs whenever an issuing transaction is created."
                    },
                    {
                        "type": "issuing_transaction.purchase_details_receipt_updated",
                        "summary": "Occurs whenever an issuing transaction is updated with receipt data."
                    },
                    {
                        "type": "issuing_transaction.updated",
                        "summary": "Occurs whenever an issuing transaction is updated."
                    },
                    {
                        "type": "mandate.updated",
                        "summary": "Occurs whenever a Mandate is updated."
                    },
                    {
                        "type": "payment_intent.amount_capturable_updated",
                        "summary": "Occurs when a PaymentIntent has funds to be captured. Check the amount_capturable property on the PaymentIntent to determine the amount that can be captured. You may capture the PaymentIntent with an amount_to_capture value up to the specified amount. Learn more about capturing PaymentIntents."
                    },
                    {
                        "type": "payment_intent.canceled",
                        "summary": "Occurs when a PaymentIntent is canceled."
                    },
                    {
                        "type": "payment_intent.created",
                        "summary": "Occurs when a new PaymentIntent is created."
                    },
                    {
                        "type": "payment_intent.partially_funded",
                        "summary": "Occurs when funds are applied to a customer_balance PaymentIntent and the ‘amount_remaining’ changes."
                    },
                    {
                        "type": "payment_intent.payment_failed",
                        "summary": "Occurs when a PaymentIntent has failed the attempt to create a payment method or a payment."
                    },
                    {
                        "type": "payment_intent.processing",
                        "summary": "Occurs when a PaymentIntent has started processing."
                    },
                    {
                        "type": "payment_intent.requires_action",
                        "summary": "Occurs when a PaymentIntent transitions to requires_action state"
                    },
                    {
                        "type": "payment_intent.succeeded",
                        "summary": "Occurs when a PaymentIntent has successfully completed payment."
                    },
                    {
                        "type": "payment_link.created",
                        "summary": "Occurs when a payment link is created."
                    },
                    {
                        "type": "payment_link.updated",
                        "summary": "Occurs when a payment link is updated."
                    },
                    {
                        "type": "payment_method.attached",
                        "summary": "Occurs whenever a new payment method is attached to a customer."
                    },
                    {
                        "type": "payment_method.automatically_updated",
                        "summary": "Occurs whenever a payment method’s details are automatically updated by the network."
                    },
                    {
                        "type": "payment_method.detached",
                        "summary": "Occurs whenever a payment method is detached from a customer."
                    },
                    {
                        "type": "payment_method.updated",
                        "summary": "Occurs whenever a payment method is updated via the PaymentMethod update API."
                    },
                    {
                        "type": "payout.canceled",
                        "summary": "Occurs whenever a payout is canceled."
                    },
                    {
                        "type": "payout.created",
                        "summary": "Occurs whenever a payout is created."
                    },
                    {
                        "type": "payout.failed",
                        "summary": "Occurs whenever a payout attempt fails."
                    },
                    {
                        "type": "payout.paid",
                        "summary": "Occurs whenever a payout is expected to be available in the destination account. If the payout fails, a payout.failed notification is also sent, at a later time."
                    },
                    {
                        "type": "payout.reconciliation_completed",
                        "summary": "Occurs whenever balance transactions paid out in an automatic payout can be queried."
                    },
                    {
                        "type": "payout.updated",
                        "summary": "Occurs whenever a payout is updated."
                    },
                    {
                        "type": "person.created",
                        "summary": "Occurs whenever a person associated with an account is created."
                    },
                    {
                        "type": "person.deleted",
                        "summary": "Occurs whenever a person associated with an account is deleted."
                    },
                    {
                        "type": "person.updated",
                        "summary": "Occurs whenever a person associated with an account is updated."
                    },
                    {
                        "type": "plan.created",
                        "summary": "Occurs whenever a plan is created."
                    },
                    {
                        "type": "plan.deleted",
                        "summary": "Occurs whenever a plan is deleted."
                    },
                    {
                        "type": "plan.updated",
                        "summary": "Occurs whenever a plan is updated."
                    },
                    {
                        "type": "price.created",
                        "summary": "Occurs whenever a price is created."
                    },
                    {
                        "type": "price.deleted",
                        "summary": "Occurs whenever a price is deleted."
                    },
                    {
                        "type": "price.updated",
                        "summary": "Occurs whenever a price is updated."
                    },
                    {
                        "type": "product.created",
                        "summary": "Occurs whenever a product is created."
                    },
                    {
                        "type": "product.deleted",
                        "summary": "Occurs whenever a product is deleted."
                    },
                    {
                        "type": "product.updated",
                        "summary": "Occurs whenever a product is updated."
                    },
                    {
                        "type": "promotion_code.created",
                        "summary": "Occurs whenever a promotion code is created."
                    },
                    {
                        "type": "promotion_code.updated",
                        "summary": "Occurs whenever a promotion code is updated."
                    },
                    {
                        "type": "quote.accepted",
                        "summary": "Occurs whenever a quote is accepted."
                    },
                    {
                        "type": "quote.canceled",
                        "summary": "Occurs whenever a quote is canceled."
                    },
                    {
                        "type": "quote.created",
                        "summary": "Occurs whenever a quote is created."
                    },
                    {
                        "type": "quote.finalized",
                        "summary": "Occurs whenever a quote is finalized."
                    },
                    {
                        "type": "radar.early_fraud_warning.created",
                        "summary": "Occurs whenever an early fraud warning is created."
                    },
                    {
                        "type": "radar.early_fraud_warning.updated",
                        "summary": "Occurs whenever an early fraud warning is updated."
                    },
                    {
                        "type": "refund.created",
                        "summary": "Occurs whenever a refund is created."
                    },
                    {
                        "type": "refund.failed",
                        "summary": "Occurs whenever a refund has failed."
                    },
                    {
                        "type": "refund.updated",
                        "summary": "Occurs whenever a refund is updated."
                    },
                    {
                        "type": "reporting.report_run.failed",
                        "summary": "Occurs whenever a requested ReportRun failed to complete."
                    },
                    {
                        "type": "reporting.report_run.succeeded",
                        "summary": "Occurs whenever a requested ReportRun completed successfully."
                    },
                    {
                        "type": "reporting.report_type.updated",
                        "summary": "Occurs whenever a ReportType is updated (typically to indicate that a new day’s data has come available)."
                    },
                    {
                        "type": "reserve.hold.created",
                        "summary": "Occurs when a reserve hold is created."
                    },
                    {
                        "type": "reserve.hold.updated",
                        "summary": "Occurs when a reserve hold is updated."
                    },
                    {
                        "type": "reserve.plan.created",
                        "summary": "Occurs when a reserve plan is created."
                    },
                    {
                        "type": "reserve.plan.disabled",
                        "summary": "Occurs when a reserve plan is disabled."
                    },
                    {
                        "type": "reserve.plan.expired",
                        "summary": "Occurs when a reserve plan expires."
                    },
                    {
                        "type": "reserve.plan.updated",
                        "summary": "Occurs when a reserve plan is updated."
                    },
                    {
                        "type": "reserve.release.created",
                        "summary": "Occurs when a reserve release is created."
                    },
                    {
                        "type": "review.closed",
                        "summary": "Occurs whenever a review is closed. The review’s reason field indicates why: approved, disputed, refunded, refunded_as_fraud, or canceled."
                    },
                    {
                        "type": "review.opened",
                        "summary": "Occurs whenever a review is opened."
                    },
                    {
                        "type": "setup_intent.canceled",
                        "summary": "Occurs when a SetupIntent is canceled."
                    },
                    {
                        "type": "setup_intent.created",
                        "summary": "Occurs when a new SetupIntent is created."
                    },
                    {
                        "type": "setup_intent.requires_action",
                        "summary": "Occurs when a SetupIntent is in requires_action state."
                    },
                    {
                        "type": "setup_intent.setup_failed",
                        "summary": "Occurs when a SetupIntent has failed the attempt to setup a payment method."
                    },
                    {
                        "type": "setup_intent.succeeded",
                        "summary": "Occurs when a SetupIntent has successfully setup a payment method."
                    },
                    {
                        "type": "sigma.scheduled_query_run.created",
                        "summary": "Occurs whenever a Sigma scheduled query run finishes."
                    },
                    {
                        "type": "source.canceled",
                        "summary": "Occurs whenever a source is canceled."
                    },
                    {
                        "type": "source.chargeable",
                        "summary": "Occurs whenever a source transitions to chargeable."
                    },
                    {
                        "type": "source.failed",
                        "summary": "Occurs whenever a source fails."
                    },
                    {
                        "type": "source.mandate_notification",
                        "summary": "Occurs whenever a source mandate notification method is set to manual."
                    },
                    {
                        "type": "source.refund_attributes_required",
                        "summary": "Occurs whenever the refund attributes are required on a receiver source to process a refund or a mispayment."
                    },
                    {
                        "type": "source.transaction.created",
                        "summary": "Occurs whenever a source transaction is created."
                    },
                    {
                        "type": "source.transaction.updated",
                        "summary": "Occurs whenever a source transaction is updated."
                    },
                    {
                        "type": "subscription_schedule.aborted",
                        "summary": "Occurs whenever a subscription schedule is canceled due to the underlying subscription being canceled because of delinquency."
                    },
                    {
                        "type": "subscription_schedule.canceled",
                        "summary": "Occurs whenever a subscription schedule is canceled."
                    },
                    {
                        "type": "subscription_schedule.completed",
                        "summary": "Occurs whenever a new subscription schedule is completed."
                    },
                    {
                        "type": "subscription_schedule.created",
                        "summary": "Occurs whenever a new subscription schedule is created."
                    },
                    {
                        "type": "subscription_schedule.expiring",
                        "summary": "Occurs 7 days before a subscription schedule will expire."
                    },
                    {
                        "type": "subscription_schedule.released",
                        "summary": "Occurs whenever a new subscription schedule is released."
                    },
                    {
                        "type": "subscription_schedule.updated",
                        "summary": "Occurs whenever a subscription schedule is updated."
                    },
                    {
                        "type": "tax.settings.updated",
                        "summary": "Occurs whenever tax settings is updated."
                    },
                    {
                        "type": "tax_rate.created",
                        "summary": "Occurs whenever a new tax rate is created."
                    },
                    {
                        "type": "tax_rate.updated",
                        "summary": "Occurs whenever a tax rate is updated."
                    },
                    {
                        "type": "terminal.reader.action_failed",
                        "summary": "Occurs whenever an action sent to a Terminal reader failed."
                    },
                    {
                        "type": "terminal.reader.action_succeeded",
                        "summary": "Occurs whenever an action sent to a Terminal reader was successful."
                    },
                    {
                        "type": "terminal.reader.action_updated",
                        "summary": "Occurs whenever an action sent to a Terminal reader is updated."
                    },
                    {
                        "type": "test_helpers.test_clock.advancing",
                        "summary": "Occurs whenever a test clock starts advancing."
                    },
                    {
                        "type": "test_helpers.test_clock.created",
                        "summary": "Occurs whenever a test clock is created."
                    },
                    {
                        "type": "test_helpers.test_clock.deleted",
                        "summary": "Occurs whenever a test clock is deleted."
                    },
                    {
                        "type": "test_helpers.test_clock.internal_failure",
                        "summary": "Occurs whenever a test clock fails to advance its frozen time."
                    },
                    {
                        "type": "test_helpers.test_clock.ready",
                        "summary": "Occurs whenever a test clock transitions to a ready status."
                    },
                    {
                        "type": "three_d_secure.authentication.canceled",
                        "summary": "Occurs when a 3DS Authentication’s status transitions to ‘canceled’"
                    },
                    {
                        "type": "three_d_secure.authentication.challenge_started",
                        "summary": "Occurs when a 3DS Authentication’s ‘challenge_url’ was loaded."
                    },
                    {
                        "type": "three_d_secure.authentication.errored",
                        "summary": "Occurs when a 3DS Authentication’s status transitions to ‘error’"
                    },
                    {
                        "type": "three_d_secure.authentication.failed",
                        "summary": "Occurs when a 3DS Authentication’s status transitions to ‘failed’"
                    },
                    {
                        "type": "three_d_secure.authentication.requires_challenge",
                        "summary": "Occurs when a 3DS Authentication’s status transitions to ‘requires_challenge’"
                    },
                    {
                        "type": "three_d_secure.authentication.requires_submission",
                        "summary": "Occurs when a 3DS Authentication’s status transitions to ‘requires_submission’"
                    },
                    {
                        "type": "three_d_secure.authentication.succeeded",
                        "summary": "Occurs when a 3DS Authentication’s status transitions to ‘succeeded’"
                    },
                    {
                        "type": "topup.canceled",
                        "summary": "Occurs whenever a top-up is canceled."
                    },
                    {
                        "type": "topup.created",
                        "summary": "Occurs whenever a top-up is created."
                    },
                    {
                        "type": "topup.failed",
                        "summary": "Occurs whenever a top-up fails."
                    },
                    {
                        "type": "topup.reversed",
                        "summary": "Occurs whenever a top-up is reversed."
                    },
                    {
                        "type": "topup.succeeded",
                        "summary": "Occurs whenever a top-up succeeds."
                    },
                    {
                        "type": "transfer.created",
                        "summary": "Occurs whenever a transfer is created."
                    },
                    {
                        "type": "transfer.reversed",
                        "summary": "Occurs whenever a transfer is reversed, including partial reversals."
                    },
                    {
                        "type": "transfer.updated",
                        "summary": "Occurs whenever a transfer’s description or metadata is updated."
                    },
                    {
                        "type": "treasury.credit_reversal.created",
                        "summary": "Occurs whenever a CreditReversal is created."
                    },
                    {
                        "type": "treasury.credit_reversal.posted",
                        "summary": "Occurs whenever a CreditReversal post is posted."
                    },
                    {
                        "type": "treasury.debit_reversal.completed",
                        "summary": "Occurs whenever a DebitReversal is completed."
                    },
                    {
                        "type": "treasury.debit_reversal.created",
                        "summary": "Occurs whenever a DebitReversal is created."
                    },
                    {
                        "type": "treasury.debit_reversal.initial_credit_granted",
                        "summary": "Occurs whenever an initial credit is granted on a DebitReversal."
                    },
                    {
                        "type": "treasury.financial_account.closed",
                        "summary": "Occurs whenever the status of the FinancialAccount becomes closed."
                    },
                    {
                        "type": "treasury.financial_account.created",
                        "summary": "Occurs whenever a new FinancialAccount is created."
                    },
                    {
                        "type": "treasury.financial_account.features_status_updated",
                        "summary": "Occurs whenever the statuses of any features within an existing FinancialAccount are updated."
                    },
                    {
                        "type": "treasury.inbound_transfer.canceled",
                        "summary": "Occurs whenever an InboundTransfer is canceled."
                    },
                    {
                        "type": "treasury.inbound_transfer.created",
                        "summary": "Occurs whenever an InboundTransfer is created."
                    },
                    {
                        "type": "treasury.inbound_transfer.failed",
                        "summary": "Occurs whenever an InboundTransfer has failed."
                    },
                    {
                        "type": "treasury.inbound_transfer.succeeded",
                        "summary": "Occurs whenever an InboundTransfer has succeeded."
                    },
                    {
                        "type": "treasury.outbound_payment.canceled",
                        "summary": "Occurs whenever an OutboundPayment is canceled."
                    },
                    {
                        "type": "treasury.outbound_payment.created",
                        "summary": "Occurs whenever a new OutboundPayment is successfully created."
                    },
                    {
                        "type": "treasury.outbound_payment.expected_arrival_date_updated",
                        "summary": "Occurs whenever the arrival date on an OutboundPayment updates."
                    },
                    {
                        "type": "treasury.outbound_payment.failed",
                        "summary": "Occurs whenever an OutboundPayment fails."
                    },
                    {
                        "type": "treasury.outbound_payment.posted",
                        "summary": "Occurs whenever an OutboundPayment posts."
                    },
                    {
                        "type": "treasury.outbound_payment.returned",
                        "summary": "Occurs whenever an OutboundPayment is returned."
                    },
                    {
                        "type": "treasury.outbound_payment.tracking_details_updated",
                        "summary": "Occurs whenever tracking_details on an OutboundPayment is updated."
                    },
                    {
                        "type": "treasury.outbound_transfer.canceled",
                        "summary": "Occurs whenever an OutboundTransfer is canceled."
                    },
                    {
                        "type": "treasury.outbound_transfer.created",
                        "summary": "Occurs whenever an OutboundTransfer is created."
                    },
                    {
                        "type": "treasury.outbound_transfer.expected_arrival_date_updated",
                        "summary": "Occurs whenever the arrival date on an OutboundTransfer updates."
                    },
                    {
                        "type": "treasury.outbound_transfer.failed",
                        "summary": "Occurs whenever an OutboundTransfer has failed."
                    },
                    {
                        "type": "treasury.outbound_transfer.posted",
                        "summary": "Occurs whenever an OutboundTransfer is posted."
                    },
                    {
                        "type": "treasury.outbound_transfer.returned",
                        "summary": "Occurs whenever an OutboundTransfer is returned."
                    },
                    {
                        "type": "treasury.outbound_transfer.tracking_details_updated",
                        "summary": "Occurs whenever tracking_details on an OutboundTransfer is updated."
                    },
                    {
                        "type": "treasury.received_credit.created",
                        "summary": "Occurs whenever a received_credit is created as a result of funds being pushed by another account."
                    },
                    {
                        "type": "treasury.received_credit.failed",
                        "summary": "Occurs whenever a received_credit transitions to a failed state. Only applicable for check acceptance."
                    },
                    {
                        "type": "treasury.received_credit.succeeded",
                        "summary": "Occurs whenever a received_credit transitions to a succeeded state. Only applicable for check acceptance."
                    },
                    {
                        "type": "treasury.received_debit.created",
                        "summary": "Occurs whenever a received_debit is created as a result of funds being pulled by another account."
                    }
                ]
            },
            "cli": [
                {
                    "name": "Stripe CLI",
                    "command": "stripe",
                    "install": [
                        {
                            "manager": "npm",
                            "package": "@stripe/cli",
                            "version": "1.55.15"
                        },
                        {
                            "manager": "apt",
                            "package": "stripe",
                            "version": "1.55.15"
                        }
                    ],
                    "credential": "api_key",
                    "env": "STRIPE_API_KEY",
                    "hosts": [
                        "api.stripe.com"
                    ]
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Stripe",
                "permissions": "What you grant on Stripe's consent page: one or more live mode accounts or sandboxes, with permissions set for each. This sign-in works on the MCP server only, not on the API. Stripe ends the session 14 days after you sign in; after that you sign in again.",
                "discover": "https://mcp.stripe.com"
            },
            "agent_key": {
                "type": "secret",
                "label": "Agent API key",
                "permissions": "Only what was chosen for the key when it was created: no access, read or write for each kind of data. Because the key is tagged as an agent's, Stripe also applies the account's approval rules, which hold sensitive actions such as payouts and refunds for a reviewer.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Agent API key",
                        "secret": true,
                        "placeholder": "rk_live_...",
                        "help": "Create a restricted key at dashboard.stripe.com/apikeys and, when Stripe asks what the key is for, choose \"Authorizing agent access to your account\". A key made in a sandbox reaches test data only."
                    }
                ]
            },
            "api_key": {
                "type": "secret",
                "label": "Restricted or secret API key",
                "permissions": "A restricted key (rk_...) can do only what was chosen for it: no access, read or write for each kind of data. A secret key (sk_...) can do everything on the account, which is why Stripe recommends a restricted key. This key works on the API only.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "placeholder": "rk_live_...",
                        "help": "Create a restricted key at dashboard.stripe.com/apikeys with only the permissions the agent needs. A key made in a sandbox reaches test data only."
                    }
                ]
            },
            "signing_secret": {
                "type": "secret",
                "label": "Webhook signing secret",
                "permissions": "Proves an event came from Stripe. Grants no access to Stripe.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "placeholder": "whsec_...",
                        "help": "Shown on the event destination's page in Workbench after you create it. Choose Reveal secret. Each destination has its own, and a sandbox's differs from live mode's."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://stripe.com/newsroom/information",
                    "https://stripe.com/legal/marks",
                    "https://stripe.com"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.stripe.com/mcp",
                    "https://mcp.stripe.com/.well-known/oauth-protected-resource",
                    "https://access.stripe.com/.well-known/oauth-authorization-server/mcp",
                    "https://docs.stripe.com/mcp.md"
                ]
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.stripe.com/api",
                    "https://docs.stripe.com/api/accounts/retrieve",
                    "https://docs.stripe.com/api/customers/list",
                    "https://docs.stripe.com/api/customers/retrieve",
                    "https://docs.stripe.com/api/authentication",
                    "https://docs.stripe.com/api.md",
                    "https://docs.stripe.com/api/authentication.md",
                    "https://docs.stripe.com/api-v2-overview.md",
                    "https://raw.githubusercontent.com/stripe/openapi/master/README.md"
                ]
            },
            "credentials": {
                "read": "2026-11-28",
                "from": [
                    "https://docs.stripe.com/keys",
                    "https://docs.stripe.com/keys/restricted-api-keys",
                    "https://docs.stripe.com/keys.md",
                    "https://docs.stripe.com/keys/restricted-api-keys.md"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.stripe.com/webhooks",
                    "https://docs.stripe.com/webhooks.md",
                    "https://docs.stripe.com/events/how-events-work",
                    "https://docs.stripe.com/api/events/object",
                    "https://docs.stripe.com/api/v2/core/events/object",
                    "https://docs.stripe.com/api/webhook_endpoints/create.md",
                    "https://docs.stripe.com/api/webhook_endpoints/object.md",
                    "https://docs.stripe.com/api/webhook_endpoints/delete.md",
                    "https://docs.stripe.com/api/events/types.md",
                    "https://docs.stripe.com/treasury/connect/legacy/v1/examples/webhooks.md"
                ]
            },
            "cli": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.stripe.com/cli/install",
                    "https://docs.stripe.com/cli/api_keys",
                    "https://docs.stripe.com/cli/get",
                    "https://raw.githubusercontent.com/stripe/stripe-cli/master/README.md",
                    "https://docs.stripe.com/cli/api_keys.md",
                    "https://docs.stripe.com/cli/install.md",
                    "https://docs.stripe.com/cli/get.md"
                ]
            }
        }
    }
};
