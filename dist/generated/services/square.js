export default {
    "format": 1,
    "id": "square",
    "name": "Square",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "squareup.com",
        "categories": [
            "payments"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.squareup.com/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/square/connect-api-specification/master/api.json",
                "document_operations": [
                    "ListLocations"
                ],
                "base_url": "https://connect.squareup.com",
                "headers": {
                    "Square-Version": "2026-11-18"
                },
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    },
                    {
                        "credential": "api_app"
                    }
                ],
                "check": {
                    "request": "GET /v2/locations"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signature_key"
                    }
                ],
                "requires": "A Square developer application, and a personal access token if the webhook is to be created through the API.",
                "setup": [
                    "In the Square Developer Console open your application and choose Open.",
                    "In the left pane, under Webhooks, choose Subscriptions, then Add subscription.",
                    "Enter a name and this as the notification URL: {events_url}",
                    "Pick an API version that includes the events you need, select those events and choose Save.",
                    "Open the subscription you created to see its Endpoint Details, choose Show in the Signature Key box, and copy the key into the box below."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "x-square-hmacsha256-signature",
                    "header_format": "{signature}",
                    "signed_content": "{url}{body}"
                },
                "event_type": "{body.type}",
                "event_id": "{body.event_id}",
                "occurred_at": {
                    "value": "{body.created_at}",
                    "unit": "iso"
                },
                "subscribe": {
                    "credential": "access_token",
                    "request": "POST /v2/webhooks/subscriptions",
                    "api_headers": [
                        "Square-Version"
                    ],
                    "inputs": [
                        {
                            "id": "name",
                            "label": "Subscription name",
                            "help": "Use a label that identifies the receiver in the Square Developer Console."
                        }
                    ],
                    "body": {
                        "subscription": {
                            "name": "{name}",
                            "event_types": "{types}",
                            "notification_url": "{events_url}",
                            "api_version": "2026-11-18",
                            "enabled": true
                        }
                    },
                    "secret": {
                        "from_response": "{subscription.signature_key}"
                    },
                    "expect": {
                        "subscription.enabled": true
                    },
                    "id": "{subscription.id}",
                    "unsubscribe": "DELETE /v2/webhooks/subscriptions/{subscription_id}",
                    "response_callback_url": "subscription.notification_url",
                    "response_events": "subscription.event_types",
                    "response_example": {
                        "source": "https://developer.squareup.com/reference/square/webhook-subscriptions-api/create-webhook-subscription",
                        "request_url": "https://example.com/webhooks",
                        "request_events": [
                            "invoice.published"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://connect.squareup.com/v2/webhooks/subscriptions",
                            "inputs": {
                                "name": "Invoices"
                            },
                            "headers": {
                                "Square-Version": "2026-11-18",
                                "Content-Type": "application/json"
                            },
                            "body": {
                                "subscription": {
                                    "name": "Invoices",
                                    "event_types": [
                                        "invoice.published"
                                    ],
                                    "notification_url": "https://example.com/webhooks",
                                    "api_version": "2026-11-18",
                                    "enabled": true
                                }
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://connect.squareup.com/v2/webhooks/subscriptions/fixture-subscription",
                            "headers": {
                                "Square-Version": "2026-11-18"
                            }
                        },
                        "body": {
                            "subscription": {
                                "id": "fixture-subscription",
                                "enabled": true,
                                "signature_key": "fixture-signing-key",
                                "notification_url": "https://example.com/webhooks",
                                "event_types": [
                                    "invoice.published"
                                ]
                            }
                        }
                    }
                },
                "types": [
                    {
                        "type": "bank_account.created",
                        "summary": "Published when you link a seller's or buyer's bank account to a Square account."
                    },
                    {
                        "type": "bank_account.disabled",
                        "summary": "Published when Square sets the status of a bank account to DISABLED."
                    },
                    {
                        "type": "bank_account.verified",
                        "summary": "Published when Square sets the status of a bank account to VERIFIED."
                    },
                    {
                        "type": "booking.created",
                        "summary": "A booking is created by calling CreateBooking."
                    },
                    {
                        "type": "booking.updated",
                        "summary": "An API-created booking is updated in the Square Dashboard, on the seller's online booking site, or by calling UpdateBooking."
                    },
                    {
                        "type": "card.automatically_updated",
                        "summary": "Published when Square automatically updates the expiration date or primary account number (PAN) of a card or adds or removes an issuer alert."
                    },
                    {
                        "type": "card.created",
                        "summary": "Published when a card is created or imported."
                    },
                    {
                        "type": "card.disabled",
                        "summary": "Published when a card is disabled."
                    },
                    {
                        "type": "card.forgotten",
                        "summary": "Published when a card is GDPR forgotten or vaulted."
                    },
                    {
                        "type": "card.updated",
                        "summary": "Published when a card is updated by the seller in the Square Dashboard."
                    },
                    {
                        "type": "catalog.version.updated",
                        "summary": "The catalog was updated."
                    },
                    {
                        "type": "online_checkout.location_settings.updated",
                        "summary": "Published when online checkout location settings are updated."
                    },
                    {
                        "type": "online_checkout.merchant_settings.updated",
                        "summary": "Published when online checkout merchant settings are updated."
                    },
                    {
                        "type": "customer.created",
                        "summary": "A customer profile is created, including when customer profiles are merged into a new customer profile."
                    },
                    {
                        "type": "customer.deleted",
                        "summary": "A customer profile is deleted, including when customer profiles are merged into a new customer profile."
                    },
                    {
                        "type": "customer.updated",
                        "summary": "An attribute on a customer profile is changed, except for the segment_ids field."
                    },
                    {
                        "type": "device.code.paired",
                        "summary": "A Square Terminal has been paired with a Terminal API client and the device_id of the paired Square Terminal is available."
                    },
                    {
                        "type": "device.created",
                        "summary": "A new Square Terminal was created."
                    },
                    {
                        "type": "dispute.created",
                        "summary": "A dispute was created."
                    },
                    {
                        "type": "dispute.state.updated",
                        "summary": "The state of a dispute changed."
                    },
                    {
                        "type": "gift_card.created",
                        "summary": "A digital gift card was created or a physical gift card was registered."
                    },
                    {
                        "type": "gift_card.updated",
                        "summary": "A gift card was updated."
                    },
                    {
                        "type": "gift_card.customer_linked",
                        "summary": "A customer was linked to a gift card."
                    },
                    {
                        "type": "gift_card.customer_unlinked",
                        "summary": "A customer was unlinked from a gift card."
                    },
                    {
                        "type": "gift_card.activity.created",
                        "summary": "A gift card activity was created."
                    },
                    {
                        "type": "gift_card.activity.updated",
                        "summary": "A REDEEM or IMPORT gift card activity was updated."
                    },
                    {
                        "type": "inventory.count.updated",
                        "summary": "The quantity was updated for a catalog item variation."
                    },
                    {
                        "type": "invoice.created",
                        "summary": "A draft invoice was created."
                    },
                    {
                        "type": "invoice.published",
                        "summary": "An invoice was published."
                    },
                    {
                        "type": "invoice.updated",
                        "summary": "An invoice was changed."
                    },
                    {
                        "type": "invoice.payment_made",
                        "summary": "A payment was made for an invoice."
                    },
                    {
                        "type": "invoice.scheduled_charge_failed",
                        "summary": "A scheduled automatic payment has failed."
                    },
                    {
                        "type": "invoice.canceled",
                        "summary": "An invoice was canceled."
                    },
                    {
                        "type": "invoice.refunded",
                        "summary": "A refund was processed for an invoice."
                    },
                    {
                        "type": "invoice.deleted",
                        "summary": "A draft invoice was deleted."
                    },
                    {
                        "type": "labor.scheduled_shift.created",
                        "summary": "A scheduled shift was created."
                    },
                    {
                        "type": "labor.scheduled_shift.updated",
                        "summary": "A scheduled shift was updated."
                    },
                    {
                        "type": "labor.scheduled_shift.published",
                        "summary": "A scheduled shift was published."
                    },
                    {
                        "type": "labor.scheduled_shift.deleted",
                        "summary": "A scheduled shift was permanently deleted (hard delete)."
                    },
                    {
                        "type": "labor.timecard.created",
                        "summary": "A timecard was created at the start of a shift."
                    },
                    {
                        "type": "labor.timecard.updated",
                        "summary": "A timecard was updated."
                    },
                    {
                        "type": "labor.timecard.deleted",
                        "summary": "A timecard was deleted."
                    },
                    {
                        "type": "labor.shift.created",
                        "summary": "A shift was started."
                    },
                    {
                        "type": "labor.shift.updated",
                        "summary": "A shift was updated."
                    },
                    {
                        "type": "labor.shift.deleted",
                        "summary": "A shift was deleted."
                    },
                    {
                        "type": "location.created",
                        "summary": "A Location was created."
                    },
                    {
                        "type": "location.updated",
                        "summary": "A Location was updated."
                    },
                    {
                        "type": "loyalty.account.created",
                        "summary": "A loyalty account was created for a buyer."
                    },
                    {
                        "type": "loyalty.account.updated",
                        "summary": "A loyalty account was updated."
                    },
                    {
                        "type": "loyalty.account.deleted",
                        "summary": "Published when a loyalty account is deleted."
                    },
                    {
                        "type": "loyalty.program.created",
                        "summary": "A loyalty program was created."
                    },
                    {
                        "type": "loyalty.program.updated",
                        "summary": "A loyalty program was updated."
                    },
                    {
                        "type": "loyalty.promotion.created",
                        "summary": "A loyalty promotion was created."
                    },
                    {
                        "type": "loyalty.promotion.updated",
                        "summary": "A loyalty promotion was canceled."
                    },
                    {
                        "type": "loyalty.event.created",
                        "summary": "A balance-changing event occurred."
                    },
                    {
                        "type": "oauth.authorization.revoked",
                        "summary": "Notifies an application whenever a seller revokes all access tokens and refresh tokens granted to the application."
                    },
                    {
                        "type": "order.created",
                        "summary": "An Order was created."
                    },
                    {
                        "type": "order.fulfillment.updated",
                        "summary": "An OrderFulfillment was created or updated."
                    },
                    {
                        "type": "order.updated",
                        "summary": "An Order was updated."
                    },
                    {
                        "type": "payment.created",
                        "summary": "A Payment was created."
                    },
                    {
                        "type": "payment.updated",
                        "summary": "A Payment field was updated."
                    },
                    {
                        "type": "payout.failed",
                        "summary": "A Payout has failed."
                    },
                    {
                        "type": "payout.paid",
                        "summary": "A Payout was completed."
                    },
                    {
                        "type": "payout.sent",
                        "summary": "A Payout was sent."
                    },
                    {
                        "type": "refund.created",
                        "summary": "A Refund was created."
                    },
                    {
                        "type": "refund.updated",
                        "summary": "A Refund was updated."
                    },
                    {
                        "type": "subscription.created",
                        "summary": "A `Subscription` object was created."
                    },
                    {
                        "type": "subscription.updated",
                        "summary": "A `Subscription` object was updated."
                    },
                    {
                        "type": "team_member.created",
                        "summary": "A team member was created."
                    },
                    {
                        "type": "team_member.updated",
                        "summary": "A team member was updated."
                    },
                    {
                        "type": "team_member.wage_setting.updated",
                        "summary": "A team member's wage setting was updated."
                    },
                    {
                        "type": "job.created",
                        "summary": "A job was created."
                    },
                    {
                        "type": "job.updated",
                        "summary": "A job was updated."
                    },
                    {
                        "type": "terminal.checkout.created",
                        "summary": "A `TerminalCheckout` request was created."
                    },
                    {
                        "type": "terminal.checkout.updated",
                        "summary": "A `TerminalCheckout` status was changed."
                    },
                    {
                        "type": "terminal.refund.created",
                        "summary": "A `TerminalRefund` request was created."
                    },
                    {
                        "type": "terminal.refund.updated",
                        "summary": "A `TerminalRefund` status was changed."
                    },
                    {
                        "type": "terminal.action.created",
                        "summary": "A `TerminalAction` request was created."
                    },
                    {
                        "type": "terminal.action.updated",
                        "summary": "A `TerminalAction` status was updated."
                    },
                    {
                        "type": "vendor.created",
                        "summary": "Published when a vendor is created by calling CreateVendor or BulkCreateVendors, as well as using the Square Dashboard."
                    },
                    {
                        "type": "vendor.updated",
                        "summary": "Published when a vendor is updated by calling UpdateVendor or BulkUpdateVendors, as well as using the Square Dashboard."
                    },
                    {
                        "type": "booking.custom_attribute_definition.owned.created",
                        "summary": "A custom attribute definition was created by your application."
                    },
                    {
                        "type": "booking.custom_attribute_definition.owned.updated",
                        "summary": "A custom attribute definition owned by your application was updated."
                    },
                    {
                        "type": "booking.custom_attribute_definition.owned.deleted",
                        "summary": "A custom attribute definition owned by your application was deleted."
                    },
                    {
                        "type": "booking.custom_attribute.owned.updated",
                        "summary": "A custom attribute owned by your application was created or updated for a booking."
                    },
                    {
                        "type": "booking.custom_attribute.owned.deleted",
                        "summary": "A custom attribute owned by your application was deleted from a booking."
                    },
                    {
                        "type": "booking.custom_attribute_definition.visible.created",
                        "summary": "A custom attribute definition that's visible to your application was created."
                    },
                    {
                        "type": "booking.custom_attribute_definition.visible.updated",
                        "summary": "A custom attribute definition that's visible to your application was updated."
                    },
                    {
                        "type": "booking.custom_attribute_definition.visible.deleted",
                        "summary": "A custom attribute definition that's visible to your application was deleted."
                    },
                    {
                        "type": "booking.custom_attribute.visible.updated",
                        "summary": "A custom attribute that's visible to your application was created or updated for a booking."
                    },
                    {
                        "type": "booking.custom_attribute.visible.deleted",
                        "summary": "A custom attribute that's visible to your application was deleted from a booking."
                    },
                    {
                        "type": "customer.custom_attribute_definition.owned.created",
                        "summary": "A custom attribute definition was created by your application."
                    },
                    {
                        "type": "customer.custom_attribute_definition.owned.updated",
                        "summary": "A custom attribute definition owned by your application was updated."
                    },
                    {
                        "type": "customer.custom_attribute_definition.owned.deleted",
                        "summary": "A custom attribute definition owned by your application was deleted."
                    },
                    {
                        "type": "customer.custom_attribute.owned.updated",
                        "summary": "A custom attribute owned by your application was created or updated for a customer profile."
                    },
                    {
                        "type": "customer.custom_attribute.owned.deleted",
                        "summary": "A custom attribute owned by your application was deleted from a customer profile."
                    },
                    {
                        "type": "customer.custom_attribute_definition.visible.created",
                        "summary": "A custom attribute definition that's visible to your application was created."
                    },
                    {
                        "type": "customer.custom_attribute_definition.visible.updated",
                        "summary": "A custom attribute definition that's visible to your application was updated."
                    },
                    {
                        "type": "customer.custom_attribute_definition.visible.deleted",
                        "summary": "A custom attribute definition that's visible to your application was deleted."
                    },
                    {
                        "type": "customer.custom_attribute.visible.updated",
                        "summary": "A custom attribute that's visible to your application was created or updated for a customer profile."
                    },
                    {
                        "type": "customer.custom_attribute.visible.deleted",
                        "summary": "A custom attribute that's visible to your application was deleted from a customer profile."
                    },
                    {
                        "type": "location.custom_attribute_definition.owned.created",
                        "summary": "A custom attribute definition was created by your application."
                    },
                    {
                        "type": "location.custom_attribute_definition.owned.updated",
                        "summary": "A custom attribute definition owned by your application was updated."
                    },
                    {
                        "type": "location.custom_attribute_definition.owned.deleted",
                        "summary": "A custom attribute definition owned by your application was deleted."
                    },
                    {
                        "type": "location.custom_attribute.owned.updated",
                        "summary": "A custom attribute owned by your application was created or updated for a location."
                    },
                    {
                        "type": "location.custom_attribute.owned.deleted",
                        "summary": "A custom attribute owned by your application was deleted from a location."
                    },
                    {
                        "type": "location.custom_attribute_definition.visible.created",
                        "summary": "A custom attribute definition that's visible to your application was created."
                    },
                    {
                        "type": "location.custom_attribute_definition.visible.updated",
                        "summary": "A custom attribute definition that's visible to your application was updated."
                    },
                    {
                        "type": "location.custom_attribute_definition.visible.deleted",
                        "summary": "A custom attribute definition that's visible to your application was deleted."
                    },
                    {
                        "type": "location.custom_attribute.visible.updated",
                        "summary": "A custom attribute that's visible to your application was created or updated for a location."
                    },
                    {
                        "type": "location.custom_attribute.visible.deleted",
                        "summary": "A custom attribute that's visible to your application was deleted from a location."
                    },
                    {
                        "type": "merchant.custom_attribute_definition.owned.created",
                        "summary": "A custom attribute definition was created by your application."
                    },
                    {
                        "type": "merchant.custom_attribute_definition.owned.updated",
                        "summary": "A custom attribute definition owned by your application was updated."
                    },
                    {
                        "type": "merchant.custom_attribute_definition.owned.deleted",
                        "summary": "A custom attribute definition owned by your application was deleted."
                    },
                    {
                        "type": "merchant.custom_attribute.owned.updated",
                        "summary": "A custom attribute owned by your application was created or updated for a merchant."
                    },
                    {
                        "type": "merchant.custom_attribute.owned.deleted",
                        "summary": "A custom attribute owned by your application was deleted from a merchant."
                    },
                    {
                        "type": "merchant.custom_attribute_definition.visible.created",
                        "summary": "A custom attribute definition that's visible to your application was created."
                    },
                    {
                        "type": "merchant.custom_attribute_definition.visible.updated",
                        "summary": "A custom attribute definition that's visible to your application was updated."
                    },
                    {
                        "type": "merchant.custom_attribute_definition.visible.deleted",
                        "summary": "A custom attribute definition that's visible to your application was deleted."
                    },
                    {
                        "type": "merchant.custom_attribute.visible.updated",
                        "summary": "A custom attribute that's visible to your application was created or updated for a merchant."
                    },
                    {
                        "type": "merchant.custom_attribute.visible.deleted",
                        "summary": "A custom attribute that's visible to your application was deleted from a merchant."
                    },
                    {
                        "type": "order.custom_attribute_definition.owned.created",
                        "summary": "A custom attribute definition was created by your application."
                    },
                    {
                        "type": "order.custom_attribute_definition.owned.updated",
                        "summary": "A custom attribute definition owned by your application was updated."
                    },
                    {
                        "type": "order.custom_attribute_definition.owned.deleted",
                        "summary": "A custom attribute definition owned by your application was deleted."
                    },
                    {
                        "type": "order.custom_attribute.owned.updated",
                        "summary": "A custom attribute owned by your application was created or updated for an order."
                    },
                    {
                        "type": "order.custom_attribute.owned.deleted",
                        "summary": "A custom attribute owned by your application was deleted from an order."
                    },
                    {
                        "type": "order.custom_attribute_definition.visible.created",
                        "summary": "A custom attribute definition that's visible to your application was created."
                    },
                    {
                        "type": "order.custom_attribute_definition.visible.updated",
                        "summary": "A custom attribute definition that's visible to your application was updated."
                    },
                    {
                        "type": "order.custom_attribute_definition.visible.deleted",
                        "summary": "A custom attribute definition that's visible to your application was deleted."
                    },
                    {
                        "type": "order.custom_attribute.visible.updated",
                        "summary": "A custom attribute that's visible to your application was created or updated for an order."
                    },
                    {
                        "type": "order.custom_attribute.visible.deleted",
                        "summary": "A custom attribute that's visible to your application was deleted from an order."
                    }
                ]
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Square",
                "permissions": "The Square permissions you approve on Square's sign-in page, for the seller account you sign in to. This sign-in works on the MCP server only, not on the API. Square's hosted server reaches production data only, never the sandbox.",
                "discover": "https://mcp.squareup.com/mcp",
                "registration": "dynamic"
            },
            "access_token": {
                "type": "secret",
                "label": "Personal access token",
                "permissions": "Full access to the resources of the Square account, as Square describes it: the token is unscoped, so it can perform any action on any resource in that account. It is also the only kind of credential Square's Webhook Subscriptions API accepts. Treat it like a password.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true,
                        "help": "In the Square Developer Console open your application, choose Credentials in the left pane, choose Production at the top, then choose Show in the Production Access token box. Each application also has a separate Sandbox token on the same page; a sandbox token does not work against the production address this entry uses."
                    }
                ]
            },
            "api_app": {
                "type": "oauth",
                "label": "Sign in with your Square application",
                "permissions": "The permissions listed for the application, for the seller who signs in, on the API. The access token lasts 30 days and is renewed for you with the refresh token. It cannot be used with Square's Webhook Subscriptions API.",
                "authorization_url": "https://connect.squareup.com/oauth2/authorize",
                "token_url": "https://connect.squareup.com/oauth2/token",
                "scopes": [
                    "MERCHANT_PROFILE_READ",
                    "PAYMENTS_READ",
                    "PAYMENTS_WRITE",
                    "ORDERS_READ",
                    "ORDERS_WRITE",
                    "CUSTOMERS_READ",
                    "CUSTOMERS_WRITE",
                    "ITEMS_READ",
                    "ITEMS_WRITE",
                    "INVENTORY_READ",
                    "INVENTORY_WRITE",
                    "INVOICES_READ",
                    "INVOICES_WRITE",
                    "SUBSCRIPTIONS_READ",
                    "SUBSCRIPTIONS_WRITE"
                ],
                "client": {
                    "setup": [
                        "In the Square Developer Console open your application (add one on the Applications page if needed) and choose Production at the top.",
                        "In the left pane choose OAuth. Under the redirect URL setting choose Update, enter this exact address, then choose Confirm. {redirect_url}",
                        "On the same page copy the Application ID, then choose Show in the Application Secret box and copy the secret. Enter both here."
                    ]
                }
            },
            "signature_key": {
                "type": "secret",
                "label": "Webhook signature key",
                "permissions": "Used here only to prove a notification came from Square. It belongs to one webhook subscription and cannot be used to call Square.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Signature key",
                        "secret": true,
                        "help": "In the Developer Console open your application, choose Subscriptions under Webhooks, open the subscription, and on its Endpoint Details page choose Show in the Signature Key box."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://squareup.com/gb/en/logo",
                    "https://squareup.com/us/en",
                    "https://developer.squareup.com/docs/brand-guidelines"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.squareup.com/docs/mcp"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://raw.githubusercontent.com/square/connect-api-specification/master/api.json",
                    "https://developer.squareup.com/docs/build-basics/access-tokens"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.squareup.com/docs/build-basics/access-tokens",
                    "https://developer.squareup.com/docs/oauth-api/overview",
                    "https://developer.squareup.com/docs/oauth-api/create-urls-for-square-authorization",
                    "https://developer.squareup.com/docs/webhooks/webhook-subscriptions-api",
                    "https://developer.squareup.com/docs/webhooks/step2subscribe",
                    "https://raw.githubusercontent.com/square/connect-api-specification/master/api.json"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.squareup.com/docs/webhooks/step3validate",
                    "https://developer.squareup.com/docs/webhooks/overview.md",
                    "https://developer.squareup.com/docs/webhooks/step2subscribe",
                    "https://developer.squareup.com/docs/webhooks/webhook-subscriptions-api",
                    "https://developer.squareup.com/reference/square/webhook-subscriptions-api/create-webhook-subscription",
                    "https://developer.squareup.com/reference/square/webhook-subscriptions-api/delete-webhook-subscription",
                    "https://developer.squareup.com/reference/square/objects/WebhookSubscription",
                    "https://developer.squareup.com/docs/webhooks/v2webhook-events-tech-ref.md",
                    "https://developer.squareup.com/reference/square/webhooks",
                    "https://raw.githubusercontent.com/square/square-python-sdk/master/src/square/utils/webhooks_helper.py",
                    "https://raw.githubusercontent.com/square/square-nodejs-sdk/master/tests/integration/webhooks.test.ts",
                    "https://raw.githubusercontent.com/square/connect-api-specification/master/api.json"
                ]
            }
        }
    }
};
