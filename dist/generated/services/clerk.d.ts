declare const _default: {
    readonly format: 1;
    readonly id: "clerk";
    readonly name: "Clerk";
    readonly surfaces: {
        readonly webhook: {
            readonly protocol: "svix-hmac";
            readonly setup: "import";
            readonly secretPrefixes: readonly ["whsec_"];
        };
    };
    readonly reference: {
        readonly domain: "clerk.com";
        readonly categories: readonly ["authentication"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.clerk.com/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/clerk/openapi-specs/main/bapi/2025-11-10.yml";
                readonly document_base_url: "https://api.clerk.com/v1";
                readonly document_operations: readonly ["GetInstance"];
                readonly base_url: "https://api.clerk.com";
                readonly accepts: readonly [{
                    readonly credential: "secret_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/instance";
                    readonly account: "{id}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly setup: readonly ["In the Clerk Dashboard, open the Webhooks page and choose Add Endpoint.", "Enter this as the endpoint URL: {events_url}", "Under the subscribed events, select the event types to send, then choose Create.", "Copy the Signing Secret from the endpoint's settings page into the box below."];
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "svix-signature";
                    readonly header_format: "v1,{signature}";
                    readonly header_separator: " ";
                    readonly signed_content: "{header.svix-id}.{header.svix-timestamp}.{body}";
                    readonly secret: {
                        readonly strip_prefix: "whsec_";
                        readonly decode: "base64";
                    };
                    readonly timestamp: {
                        readonly value: "{header.svix-timestamp}";
                        readonly unit: "s";
                        readonly tolerance_seconds: 300;
                    };
                };
                readonly event_type: "{body.type}";
                readonly event_id: "{header.svix-id}";
                readonly field_formats: {
                    readonly id: "opaque_id";
                };
                readonly occurred_at: {
                    readonly value: "{body.timestamp}";
                    readonly unit: "ms";
                };
                readonly types: readonly [{
                    readonly type: "directoryGroup.created";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "directoryGroup.deleted";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "directoryGroup.synced";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "directoryGroup.updated";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "directoryGroupMembership.created";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "directoryGroupMembership.deleted";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "email.bounced";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "email.complained";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "email.created";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "email.delivered";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "email.delivery_delayed";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "email.failed";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "email.suppressed";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "organization.created";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "organization.deleted";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "organization.updated";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "organizationDomain.created";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "organizationDomain.deleted";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "organizationDomain.updated";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "organizationInvitation.accepted";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "organizationInvitation.created";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "organizationInvitation.revoked";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "organizationMembership.created";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "organizationMembership.deleted";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "organizationMembership.updated";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "paymentAttempt.created";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "paymentAttempt.updated";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "permission.created";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "permission.deleted";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "permission.updated";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "role.created";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "role.deleted";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "role.updated";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "session.created";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "session.ended";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "session.removed";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "session.revoked";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "sms.created";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "subscription.active";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "subscription.created";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "subscription.pastDue";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "subscription.updated";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "subscriptionItem.abandoned";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "subscriptionItem.active";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "subscriptionItem.canceled";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "subscriptionItem.created";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "subscriptionItem.ended";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "subscriptionItem.freeTrialEnding";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "subscriptionItem.incomplete";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "subscriptionItem.pastDue";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "subscriptionItem.upcoming";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "subscriptionItem.updated";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "user.created";
                    readonly summary: "A new user is registered or created through the Dashboard or the Backend API.";
                }, {
                    readonly type: "user.deleted";
                    readonly summary: "A user is deleted.";
                }, {
                    readonly type: "user.merged";
                    readonly summary: "One user is merged into another; data.user is the remaining user and data.deleted_user the removed one.";
                }, {
                    readonly type: "user.updated";
                    readonly summary: "A user's information changes.";
                }, {
                    readonly type: "waitlistEntry.created";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }, {
                    readonly type: "waitlistEntry.updated";
                    readonly summary: "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it.";
                }];
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Clerk";
                readonly permissions: "You sign in with the Clerk account you use for the Dashboard and choose the workspace the agent can reach. The server acts as you, so it can do only what your role in that workspace allows, including reading and managing applications, users, Organizations and domains. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.clerk.com/mcp";
            };
            readonly secret_key: {
                readonly type: "secret";
                readonly label: "Secret key";
                readonly permissions: "Full access to the Backend API for the one Clerk instance it belongs to, which can read and change its users, Organizations and settings. Keep it on the server.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Secret key";
                    readonly secret: true;
                    readonly placeholder: "sk_live_...";
                    readonly help: "Copy it from API Keys in the Clerk Dashboard. A key belongs to one instance, development or production.";
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Webhook signing secret";
                readonly permissions: "Proves an event came from Clerk. Grants no access to Clerk.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly placeholder: "whsec_...";
                    readonly help: "Shown as Signing Secret on the endpoint's page on the Webhooks page of the Clerk Dashboard. Each endpoint has its own.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://clerk.com", "https://clerk.com/brand-assets", "https://clerk.com/docs.md", "https://clerk.com/pricing.md", "https://clerk.com/changelog.md", "https://status.clerk.com", "https://clerk.com/legal/standard-terms.md"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://clerk.com/docs/guides/ai/mcp/clerk-mcp-server"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://raw.githubusercontent.com/clerk/openapi-specs/main/bapi/2025-11-10.yml"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://raw.githubusercontent.com/clerk/openapi-specs/main/bapi/2025-11-10.yml", "https://clerk.com/docs/guides/development/webhooks/syncing"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://clerk.com/docs/guides/development/webhooks/overview", "https://clerk.com/docs/guides/development/webhooks/syncing", "https://docs.svix.com/receiving/verifying-payloads/how-manual", "https://docs.svix.com/receiving/verifying-payloads/why", "https://raw.githubusercontent.com/clerk/javascript/main/packages/backend/src/api/resources/Webhooks.ts"];
            };
        };
    };
};
export default _default;
