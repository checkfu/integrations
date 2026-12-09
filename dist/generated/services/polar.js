export default {
    "format": 1,
    "id": "polar",
    "name": "Polar",
    "surfaces": {
        "webhook": {
            "protocol": "polar-hmac",
            "setup": "import",
            "secretPrefixes": [
                "whsec_",
                "polar_whs_"
            ]
        }
    },
    "reference": {
        "domain": "polar.sh",
        "categories": [
            "payments"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.polar.sh/mcp/polar-mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "sign_in"
                    },
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://polar.sh/docs/openapi/2026-10.openapi.json",
                "document_operations": [
                    "organizations_list"
                ],
                "base_url": "https://api.polar.sh",
                "headers": {
                    "Polar-Version": "2026-10"
                },
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v1/organizations/",
                    "account": "{items.0.name}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "setup": [
                    "In Polar, open Settings, Webhooks and click Add Endpoint.",
                    "Enter this as the URL: {events_url}",
                    "Leave the delivery format on Raw, which sends JSON.",
                    "Select the events you want to receive and click Create webhook.",
                    "Open the endpoint and click Copy Secret. Polar generates the secret when it creates the endpoint; you cannot set your own. Secrets generated on or after 8 September 2026, 00:00 UTC follow Standard Webhooks; the endpoint page in the dashboard shows which scheme applies.",
                    "Paste the secret into the box below."
                ],
                "verify": {
                    "name": "standard",
                    "type": "standard_webhooks",
                    "tolerance_seconds": 300
                },
                "more_verify": [
                    {
                        "name": "original",
                        "credential": "signing_secret",
                        "type": "hmac_sha256",
                        "encoding": "base64",
                        "header": "webhook-signature",
                        "header_format": "v1,{signature}",
                        "header_separator": " ",
                        "signed_content": "{header.webhook-id}.{header.webhook-timestamp}.{body}",
                        "timestamp": {
                            "value": "{header.webhook-timestamp}",
                            "unit": "s",
                            "tolerance_seconds": 300
                        }
                    }
                ],
                "event_type": "{body.type}",
                "event_id": "{header.webhook-id}",
                "field_formats": {
                    "id": "opaque_id"
                },
                "subscribe": {
                    "credential": "access_token",
                    "request": "POST /v1/webhooks/endpoints",
                    "body": {
                        "url": "{events_url}",
                        "format": "raw",
                        "events": "{types}"
                    },
                    "secret": {
                        "from_response": "{secret}"
                    },
                    "id": "{id}",
                    "unsubscribe": "DELETE /v1/webhooks/endpoints/{subscription_id}",
                    "response_callback_url": "url",
                    "response_events": "events",
                    "expect": {
                        "enabled": true,
                        "format": "raw"
                    },
                    "response_example": {
                        "source": "https://polar.sh/docs/api-reference/2026-10/webhooks/create-webhook-endpoint.md",
                        "request_url": "https://example.com/webhooks",
                        "request_events": [
                            "checkout.created"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.polar.sh/v1/webhooks/endpoints",
                            "body": {
                                "url": "https://example.com/webhooks",
                                "format": "raw",
                                "events": [
                                    "checkout.created"
                                ]
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.polar.sh/v1/webhooks/endpoints/1dbfc517-0bbf-4301-9ba8-555ca42b9737"
                        },
                        "body": {
                            "id": "1dbfc517-0bbf-4301-9ba8-555ca42b9737",
                            "url": "https://example.com/webhooks",
                            "events": [
                                "checkout.created"
                            ],
                            "enabled": true,
                            "format": "raw",
                            "secret": "whsec_ZXhhbXBsZS1zaWduaW5nLWtleQ==",
                            "uses_standard_webhook_signature": true
                        }
                    }
                },
                "types": [
                    {
                        "type": "checkout.created",
                        "summary": "Sent when a Checkout Session is created."
                    },
                    {
                        "type": "checkout.updated",
                        "summary": "Sent when a Checkout Session changes, including when its status becomes succeeded."
                    },
                    {
                        "type": "checkout.expired",
                        "summary": "Sent when a Checkout Session expires without being completed."
                    },
                    {
                        "type": "customer.created",
                        "summary": "Sent when a customer is created."
                    },
                    {
                        "type": "customer.updated",
                        "summary": "Sent when a customer is updated."
                    },
                    {
                        "type": "customer.deleted",
                        "summary": "Sent when a customer is deleted."
                    },
                    {
                        "type": "customer.state_changed",
                        "summary": "Sent when a customer's state changes. Includes active subscriptions, granted benefits and active meters."
                    },
                    {
                        "type": "customer_seat.assigned",
                        "summary": "Sent when you assign a seat. The customer gets an email invitation to claim it."
                    },
                    {
                        "type": "customer_seat.claimed",
                        "summary": "Sent when a customer accepts the invitation and claims the seat."
                    },
                    {
                        "type": "customer_seat.revoked",
                        "summary": "Sent when a seat is revoked, by you or automatically when the subscription is canceled."
                    },
                    {
                        "type": "member.created",
                        "summary": "Sent when a member is added to a customer, through the API or as the owner of a new customer."
                    },
                    {
                        "type": "member.updated",
                        "summary": "Sent when a member's details change, such as their name or role."
                    },
                    {
                        "type": "member.deleted",
                        "summary": "Sent when a member is removed from a customer, and their active seats are revoked."
                    },
                    {
                        "type": "order.created",
                        "summary": "Sent when an order is created for a purchase, new subscription, renewal, or upgrade with an immediate proration invoice."
                    },
                    {
                        "type": "order.updated",
                        "summary": "Sent when an order changes, for example from pending to paid, or when it is refunded."
                    },
                    {
                        "type": "order.paid",
                        "summary": "Sent when an order is paid."
                    },
                    {
                        "type": "order.refunded",
                        "summary": "Sent when an order is fully or partially refunded."
                    },
                    {
                        "type": "subscription.created",
                        "summary": "Sent when a subscription is created. Its status might not be active yet while the first payment is processed."
                    },
                    {
                        "type": "subscription.updated",
                        "summary": "Sent alongside the active, canceled, uncanceled, cycled, past_due, revoked, paused, resumed and migrated events."
                    },
                    {
                        "type": "subscription.active",
                        "summary": "Sent when a subscription becomes active, for a new paid subscription or after a payment is recovered."
                    },
                    {
                        "type": "subscription.canceled",
                        "summary": "Sent when a subscription is canceled. The customer might keep access until the end of the current period."
                    },
                    {
                        "type": "subscription.uncanceled",
                        "summary": "Sent when a customer undoes a cancellation scheduled for the end of the period."
                    },
                    {
                        "type": "subscription.cycled",
                        "summary": "Sent when a subscription starts a new billing period, before the renewal order exists, whatever the payment outcome."
                    },
                    {
                        "type": "subscription.revoked",
                        "summary": "Sent when a subscription ends and the customer loses access."
                    },
                    {
                        "type": "subscription.past_due",
                        "summary": "Sent when a subscription payment fails. The customer can recover by updating their payment method."
                    },
                    {
                        "type": "subscription.paused",
                        "summary": "Sent when a scheduled pause takes effect at the end of the period."
                    },
                    {
                        "type": "subscription.resumed",
                        "summary": "Sent when a paused subscription resumes. A new billing period starts and the customer is charged immediately."
                    },
                    {
                        "type": "subscription.migrated",
                        "summary": "Sent when Polar takes over billing of a subscription migrated from another provider."
                    },
                    {
                        "type": "refund.created",
                        "summary": "Sent when a refund is created, whatever its status."
                    },
                    {
                        "type": "refund.updated",
                        "summary": "Sent when a refund is updated."
                    },
                    {
                        "type": "product.created",
                        "summary": "Sent when a product is created."
                    },
                    {
                        "type": "product.updated",
                        "summary": "Sent when a product is updated."
                    },
                    {
                        "type": "discount.created",
                        "summary": "Sent when a discount is created."
                    },
                    {
                        "type": "discount.updated",
                        "summary": "Sent when a discount is updated."
                    },
                    {
                        "type": "discount.deleted",
                        "summary": "Sent when a discount is deleted."
                    },
                    {
                        "type": "benefit.created",
                        "summary": "Sent when a benefit is created."
                    },
                    {
                        "type": "benefit.updated",
                        "summary": "Sent when a benefit is updated."
                    },
                    {
                        "type": "benefit_grant.created",
                        "summary": "Sent when a customer is granted a benefit."
                    },
                    {
                        "type": "benefit_grant.cycled",
                        "summary": "Sent when a grant renews because its subscription started a new period."
                    },
                    {
                        "type": "benefit_grant.updated",
                        "summary": "Sent when a grant is updated."
                    },
                    {
                        "type": "benefit_grant.revoked",
                        "summary": "Sent when a grant is revoked."
                    },
                    {
                        "type": "organization.updated",
                        "summary": "Sent when your organization's details or settings change."
                    }
                ]
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Polar",
                "permissions": "What the signed-in person authorizes for one Polar organization, within the scopes the server asks for. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://mcp.polar.sh/mcp/polar-mcp"
            },
            "access_token": {
                "type": "secret",
                "label": "Organization access token",
                "permissions": "Only the scopes chosen when the token was created, on one organization. Creating or deleting a webhook endpoint needs the webhooks:write scope; the connection check needs organizations:read. A token belongs to either production or the sandbox and works only there.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Organization access token",
                        "secret": true,
                        "placeholder": "polar_oat_...",
                        "help": "Create one in your organization's settings in Polar. A sandbox token is separate from a production token; this entry covers production."
                    }
                ]
            },
            "signing_secret": {
                "type": "secret",
                "label": "Webhook endpoint secret",
                "permissions": "Proves an event came from Polar. Grants no access to Polar.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Endpoint secret",
                        "secret": true,
                        "placeholder": "whsec_...",
                        "help": "Shown on the endpoint's page in Polar, or returned as secret when the endpoint is created through the API. Use the secret exactly as shown. Older endpoints can have a polar_whs_ prefix."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://polar.sh",
                    "https://polar.sh/docs/introduction",
                    "https://polar.sh/legal/master-services-terms"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://polar.sh/docs/integrate/mcp.md",
                    "https://polar.sh/docs/api-reference/2026-10/introduction.md",
                    "https://polar.sh/docs/integrate/webhooks/delivery.md"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://polar.sh/docs/integrate/mcp.md"
                ]
            },
            "api": {
                "read": "2026-11-30",
                "from": [
                    "https://polar.sh/docs/openapi/2026-10.openapi.json",
                    "https://polar.sh/docs/api-reference/2026-10/introduction.md",
                    "https://polar.sh/docs/api-reference/2026-10/organizations/list-organizations.md",
                    "https://polar.sh/docs/api-reference/2026-10/webhooks/create-webhook-endpoint.md",
                    "https://polar.sh/docs/api-reference/2026-10/webhooks/delete-webhook-endpoint.md",
                    "https://polar.sh/docs/api-reference/2026-10/versioning.md",
                    "https://polar.sh/docs/changelog/api.md"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://polar.sh/docs/integrate/webhooks/delivery.md",
                    "https://polar.sh/docs/integrate/webhooks/endpoints.md",
                    "https://polar.sh/docs/integrate/webhooks/events.md",
                    "https://polar.sh/docs/api-reference/2026-10/webhooks/create-webhook-endpoint.md"
                ]
            }
        }
    }
};
