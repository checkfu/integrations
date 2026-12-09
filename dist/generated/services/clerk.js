export default {
    "format": 1,
    "id": "clerk",
    "name": "Clerk",
    "surfaces": {
        "webhook": {
            "protocol": "svix-hmac",
            "setup": "import",
            "secretPrefixes": [
                "whsec_"
            ]
        }
    },
    "reference": {
        "domain": "clerk.com",
        "categories": [
            "authentication"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.clerk.com/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/clerk/openapi-specs/main/bapi/2025-11-10.yml",
                "document_base_url": "https://api.clerk.com/v1",
                "document_operations": [
                    "GetInstance"
                ],
                "base_url": "https://api.clerk.com",
                "accepts": [
                    {
                        "credential": "secret_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v1/instance",
                    "account": "{id}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "setup": [
                    "In the Clerk Dashboard, open the Webhooks page and choose Add Endpoint.",
                    "Enter this as the endpoint URL: {events_url}",
                    "Under the subscribed events, select the event types to send, then choose Create.",
                    "Copy the Signing Secret from the endpoint's settings page into the box below."
                ],
                "by_hand": true,
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "svix-signature",
                    "header_format": "v1,{signature}",
                    "header_separator": " ",
                    "signed_content": "{header.svix-id}.{header.svix-timestamp}.{body}",
                    "secret": {
                        "strip_prefix": "whsec_",
                        "decode": "base64"
                    },
                    "timestamp": {
                        "value": "{header.svix-timestamp}",
                        "unit": "s",
                        "tolerance_seconds": 300
                    }
                },
                "event_type": "{body.type}",
                "event_id": "{header.svix-id}",
                "field_formats": {
                    "id": "opaque_id"
                },
                "occurred_at": {
                    "value": "{body.timestamp}",
                    "unit": "ms"
                },
                "types": [
                    {
                        "type": "directoryGroup.created",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "directoryGroup.deleted",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "directoryGroup.synced",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "directoryGroup.updated",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "directoryGroupMembership.created",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "directoryGroupMembership.deleted",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "email.bounced",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "email.complained",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "email.created",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "email.delivered",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "email.delivery_delayed",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "email.failed",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "email.suppressed",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "organization.created",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "organization.deleted",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "organization.updated",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "organizationDomain.created",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "organizationDomain.deleted",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "organizationDomain.updated",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "organizationInvitation.accepted",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "organizationInvitation.created",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "organizationInvitation.revoked",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "organizationMembership.created",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "organizationMembership.deleted",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "organizationMembership.updated",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "paymentAttempt.created",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "paymentAttempt.updated",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "permission.created",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "permission.deleted",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "permission.updated",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "role.created",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "role.deleted",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "role.updated",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "session.created",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "session.ended",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "session.removed",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "session.revoked",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "sms.created",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "subscription.active",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "subscription.created",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "subscription.pastDue",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "subscription.updated",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "subscriptionItem.abandoned",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "subscriptionItem.active",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "subscriptionItem.canceled",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "subscriptionItem.created",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "subscriptionItem.ended",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "subscriptionItem.freeTrialEnding",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "subscriptionItem.incomplete",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "subscriptionItem.pastDue",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "subscriptionItem.upcoming",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "subscriptionItem.updated",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "user.created",
                        "summary": "A new user is registered or created through the Dashboard or the Backend API."
                    },
                    {
                        "type": "user.deleted",
                        "summary": "A user is deleted."
                    },
                    {
                        "type": "user.merged",
                        "summary": "One user is merged into another; data.user is the remaining user and data.deleted_user the removed one."
                    },
                    {
                        "type": "user.updated",
                        "summary": "A user's information changes."
                    },
                    {
                        "type": "waitlistEntry.created",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    },
                    {
                        "type": "waitlistEntry.updated",
                        "summary": "Named in the WebhookEvent types of Clerk's JavaScript SDK; Clerk publishes no description of it."
                    }
                ]
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Clerk",
                "permissions": "You sign in with the Clerk account you use for the Dashboard and choose the workspace the agent can reach. The server acts as you, so it can do only what your role in that workspace allows, including reading and managing applications, users, Organizations and domains. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://mcp.clerk.com/mcp"
            },
            "secret_key": {
                "type": "secret",
                "label": "Secret key",
                "permissions": "Full access to the Backend API for the one Clerk instance it belongs to, which can read and change its users, Organizations and settings. Keep it on the server.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Secret key",
                        "secret": true,
                        "placeholder": "sk_live_...",
                        "help": "Copy it from API Keys in the Clerk Dashboard. A key belongs to one instance, development or production."
                    }
                ]
            },
            "signing_secret": {
                "type": "secret",
                "label": "Webhook signing secret",
                "permissions": "Proves an event came from Clerk. Grants no access to Clerk.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "placeholder": "whsec_...",
                        "help": "Shown as Signing Secret on the endpoint's page on the Webhooks page of the Clerk Dashboard. Each endpoint has its own."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://clerk.com",
                    "https://clerk.com/brand-assets",
                    "https://clerk.com/docs.md",
                    "https://clerk.com/pricing.md",
                    "https://clerk.com/changelog.md",
                    "https://status.clerk.com",
                    "https://clerk.com/legal/standard-terms.md"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://clerk.com/docs/guides/ai/mcp/clerk-mcp-server"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://raw.githubusercontent.com/clerk/openapi-specs/main/bapi/2025-11-10.yml"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://raw.githubusercontent.com/clerk/openapi-specs/main/bapi/2025-11-10.yml",
                    "https://clerk.com/docs/guides/development/webhooks/syncing"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://clerk.com/docs/guides/development/webhooks/overview",
                    "https://clerk.com/docs/guides/development/webhooks/syncing",
                    "https://docs.svix.com/receiving/verifying-payloads/how-manual",
                    "https://docs.svix.com/receiving/verifying-payloads/why",
                    "https://raw.githubusercontent.com/clerk/javascript/main/packages/backend/src/api/resources/Webhooks.ts"
                ]
            }
        }
    }
};
