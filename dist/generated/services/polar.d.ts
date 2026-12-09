declare const _default: {
    readonly format: 1;
    readonly id: "polar";
    readonly name: "Polar";
    readonly surfaces: {
        readonly webhook: {
            readonly protocol: "polar-hmac";
            readonly setup: "import";
            readonly secretPrefixes: readonly ["whsec_", "polar_whs_"];
        };
    };
    readonly reference: {
        readonly domain: "polar.sh";
        readonly categories: readonly ["payments"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.polar.sh/mcp/polar-mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }, {
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://polar.sh/docs/openapi/2026-10.openapi.json";
                readonly document_operations: readonly ["organizations_list"];
                readonly base_url: "https://api.polar.sh";
                readonly headers: {
                    readonly "Polar-Version": "2026-10";
                };
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/organizations/";
                    readonly account: "{items.0.name}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly setup: readonly ["In Polar, open Settings, Webhooks and click Add Endpoint.", "Enter this as the URL: {events_url}", "Leave the delivery format on Raw, which sends JSON.", "Select the events you want to receive and click Create webhook.", "Open the endpoint and click Copy Secret. Polar generates the secret when it creates the endpoint; you cannot set your own. Secrets generated on or after 8 September 2026, 00:00 UTC follow Standard Webhooks; the endpoint page in the dashboard shows which scheme applies.", "Paste the secret into the box below."];
                readonly verify: {
                    readonly name: "standard";
                    readonly type: "standard_webhooks";
                    readonly tolerance_seconds: 300;
                };
                readonly more_verify: readonly [{
                    readonly name: "original";
                    readonly credential: "signing_secret";
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "webhook-signature";
                    readonly header_format: "v1,{signature}";
                    readonly header_separator: " ";
                    readonly signed_content: "{header.webhook-id}.{header.webhook-timestamp}.{body}";
                    readonly timestamp: {
                        readonly value: "{header.webhook-timestamp}";
                        readonly unit: "s";
                        readonly tolerance_seconds: 300;
                    };
                }];
                readonly event_type: "{body.type}";
                readonly event_id: "{header.webhook-id}";
                readonly field_formats: {
                    readonly id: "opaque_id";
                };
                readonly subscribe: {
                    readonly credential: "access_token";
                    readonly request: "POST /v1/webhooks/endpoints";
                    readonly body: {
                        readonly url: "{events_url}";
                        readonly format: "raw";
                        readonly events: "{types}";
                    };
                    readonly secret: {
                        readonly from_response: "{secret}";
                    };
                    readonly id: "{id}";
                    readonly unsubscribe: "DELETE /v1/webhooks/endpoints/{subscription_id}";
                    readonly response_callback_url: "url";
                    readonly response_events: "events";
                    readonly expect: {
                        readonly enabled: true;
                        readonly format: "raw";
                    };
                    readonly response_example: {
                        readonly source: "https://polar.sh/docs/api-reference/2026-10/webhooks/create-webhook-endpoint.md";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["checkout.created"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.polar.sh/v1/webhooks/endpoints";
                            readonly body: {
                                readonly url: "https://example.com/webhooks";
                                readonly format: "raw";
                                readonly events: readonly ["checkout.created"];
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.polar.sh/v1/webhooks/endpoints/1dbfc517-0bbf-4301-9ba8-555ca42b9737";
                        };
                        readonly body: {
                            readonly id: "1dbfc517-0bbf-4301-9ba8-555ca42b9737";
                            readonly url: "https://example.com/webhooks";
                            readonly events: readonly ["checkout.created"];
                            readonly enabled: true;
                            readonly format: "raw";
                            readonly secret: "whsec_ZXhhbXBsZS1zaWduaW5nLWtleQ==";
                            readonly uses_standard_webhook_signature: true;
                        };
                    };
                };
                readonly types: readonly [{
                    readonly type: "checkout.created";
                    readonly summary: "Sent when a Checkout Session is created.";
                }, {
                    readonly type: "checkout.updated";
                    readonly summary: "Sent when a Checkout Session changes, including when its status becomes succeeded.";
                }, {
                    readonly type: "checkout.expired";
                    readonly summary: "Sent when a Checkout Session expires without being completed.";
                }, {
                    readonly type: "customer.created";
                    readonly summary: "Sent when a customer is created.";
                }, {
                    readonly type: "customer.updated";
                    readonly summary: "Sent when a customer is updated.";
                }, {
                    readonly type: "customer.deleted";
                    readonly summary: "Sent when a customer is deleted.";
                }, {
                    readonly type: "customer.state_changed";
                    readonly summary: "Sent when a customer's state changes. Includes active subscriptions, granted benefits and active meters.";
                }, {
                    readonly type: "customer_seat.assigned";
                    readonly summary: "Sent when you assign a seat. The customer gets an email invitation to claim it.";
                }, {
                    readonly type: "customer_seat.claimed";
                    readonly summary: "Sent when a customer accepts the invitation and claims the seat.";
                }, {
                    readonly type: "customer_seat.revoked";
                    readonly summary: "Sent when a seat is revoked, by you or automatically when the subscription is canceled.";
                }, {
                    readonly type: "member.created";
                    readonly summary: "Sent when a member is added to a customer, through the API or as the owner of a new customer.";
                }, {
                    readonly type: "member.updated";
                    readonly summary: "Sent when a member's details change, such as their name or role.";
                }, {
                    readonly type: "member.deleted";
                    readonly summary: "Sent when a member is removed from a customer, and their active seats are revoked.";
                }, {
                    readonly type: "order.created";
                    readonly summary: "Sent when an order is created for a purchase, new subscription, renewal, or upgrade with an immediate proration invoice.";
                }, {
                    readonly type: "order.updated";
                    readonly summary: "Sent when an order changes, for example from pending to paid, or when it is refunded.";
                }, {
                    readonly type: "order.paid";
                    readonly summary: "Sent when an order is paid.";
                }, {
                    readonly type: "order.refunded";
                    readonly summary: "Sent when an order is fully or partially refunded.";
                }, {
                    readonly type: "subscription.created";
                    readonly summary: "Sent when a subscription is created. Its status might not be active yet while the first payment is processed.";
                }, {
                    readonly type: "subscription.updated";
                    readonly summary: "Sent alongside the active, canceled, uncanceled, cycled, past_due, revoked, paused, resumed and migrated events.";
                }, {
                    readonly type: "subscription.active";
                    readonly summary: "Sent when a subscription becomes active, for a new paid subscription or after a payment is recovered.";
                }, {
                    readonly type: "subscription.canceled";
                    readonly summary: "Sent when a subscription is canceled. The customer might keep access until the end of the current period.";
                }, {
                    readonly type: "subscription.uncanceled";
                    readonly summary: "Sent when a customer undoes a cancellation scheduled for the end of the period.";
                }, {
                    readonly type: "subscription.cycled";
                    readonly summary: "Sent when a subscription starts a new billing period, before the renewal order exists, whatever the payment outcome.";
                }, {
                    readonly type: "subscription.revoked";
                    readonly summary: "Sent when a subscription ends and the customer loses access.";
                }, {
                    readonly type: "subscription.past_due";
                    readonly summary: "Sent when a subscription payment fails. The customer can recover by updating their payment method.";
                }, {
                    readonly type: "subscription.paused";
                    readonly summary: "Sent when a scheduled pause takes effect at the end of the period.";
                }, {
                    readonly type: "subscription.resumed";
                    readonly summary: "Sent when a paused subscription resumes. A new billing period starts and the customer is charged immediately.";
                }, {
                    readonly type: "subscription.migrated";
                    readonly summary: "Sent when Polar takes over billing of a subscription migrated from another provider.";
                }, {
                    readonly type: "refund.created";
                    readonly summary: "Sent when a refund is created, whatever its status.";
                }, {
                    readonly type: "refund.updated";
                    readonly summary: "Sent when a refund is updated.";
                }, {
                    readonly type: "product.created";
                    readonly summary: "Sent when a product is created.";
                }, {
                    readonly type: "product.updated";
                    readonly summary: "Sent when a product is updated.";
                }, {
                    readonly type: "discount.created";
                    readonly summary: "Sent when a discount is created.";
                }, {
                    readonly type: "discount.updated";
                    readonly summary: "Sent when a discount is updated.";
                }, {
                    readonly type: "discount.deleted";
                    readonly summary: "Sent when a discount is deleted.";
                }, {
                    readonly type: "benefit.created";
                    readonly summary: "Sent when a benefit is created.";
                }, {
                    readonly type: "benefit.updated";
                    readonly summary: "Sent when a benefit is updated.";
                }, {
                    readonly type: "benefit_grant.created";
                    readonly summary: "Sent when a customer is granted a benefit.";
                }, {
                    readonly type: "benefit_grant.cycled";
                    readonly summary: "Sent when a grant renews because its subscription started a new period.";
                }, {
                    readonly type: "benefit_grant.updated";
                    readonly summary: "Sent when a grant is updated.";
                }, {
                    readonly type: "benefit_grant.revoked";
                    readonly summary: "Sent when a grant is revoked.";
                }, {
                    readonly type: "organization.updated";
                    readonly summary: "Sent when your organization's details or settings change.";
                }];
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Polar";
                readonly permissions: "What the signed-in person authorizes for one Polar organization, within the scopes the server asks for. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.polar.sh/mcp/polar-mcp";
            };
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Organization access token";
                readonly permissions: "Only the scopes chosen when the token was created, on one organization. Creating or deleting a webhook endpoint needs the webhooks:write scope; the connection check needs organizations:read. A token belongs to either production or the sandbox and works only there.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Organization access token";
                    readonly secret: true;
                    readonly placeholder: "polar_oat_...";
                    readonly help: "Create one in your organization's settings in Polar. A sandbox token is separate from a production token; this entry covers production.";
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Webhook endpoint secret";
                readonly permissions: "Proves an event came from Polar. Grants no access to Polar.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Endpoint secret";
                    readonly secret: true;
                    readonly placeholder: "whsec_...";
                    readonly help: "Shown on the endpoint's page in Polar, or returned as secret when the endpoint is created through the API. Use the secret exactly as shown. Older endpoints can have a polar_whs_ prefix.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://polar.sh", "https://polar.sh/docs/introduction", "https://polar.sh/legal/master-services-terms"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://polar.sh/docs/integrate/mcp.md", "https://polar.sh/docs/api-reference/2026-10/introduction.md", "https://polar.sh/docs/integrate/webhooks/delivery.md"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://polar.sh/docs/integrate/mcp.md"];
            };
            readonly api: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://polar.sh/docs/openapi/2026-10.openapi.json", "https://polar.sh/docs/api-reference/2026-10/introduction.md", "https://polar.sh/docs/api-reference/2026-10/organizations/list-organizations.md", "https://polar.sh/docs/api-reference/2026-10/webhooks/create-webhook-endpoint.md", "https://polar.sh/docs/api-reference/2026-10/webhooks/delete-webhook-endpoint.md", "https://polar.sh/docs/api-reference/2026-10/versioning.md", "https://polar.sh/docs/changelog/api.md"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://polar.sh/docs/integrate/webhooks/delivery.md", "https://polar.sh/docs/integrate/webhooks/endpoints.md", "https://polar.sh/docs/integrate/webhooks/events.md", "https://polar.sh/docs/api-reference/2026-10/webhooks/create-webhook-endpoint.md"];
            };
        };
    };
};
export default _default;
