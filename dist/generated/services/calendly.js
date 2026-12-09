export default {
    "format": 1,
    "id": "calendly",
    "name": "Calendly",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "calendly.com",
        "categories": [
            "scheduling"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.calendly.com",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://developer.calendly.com/openapi/calendly-api.yaml",
                "document_operations": [
                    "users_get_current_user"
                ],
                "base_url": "https://api.calendly.com",
                "accepts": [
                    {
                        "credential": "token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    },
                    {
                        "credential": "oauth_app"
                    }
                ],
                "check": {
                    "request": "GET /users/me",
                    "account": "{resource.name}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "requires": "A webhook subscription made with the API (or an OAuth app, which has a signing key). The token or app needs the webhooks:write scope, and each event type needs its own read scope. Meeting recap and routing form submission events are paid plan features.",
                "setup": [
                    "Create the webhook with a POST to /webhook_subscriptions holding url ({events_url}), events, organization, scope (organization, user or group) and, for a personal access token, a signing_key you choose.",
                    "Copy the signing key (the one you sent, or the one shown when the OAuth app was created) into the box below."
                ],
                "by_hand": true,
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "Calendly-Webhook-Signature",
                    "header_format": "t={timestamp},v1={signature}",
                    "signed_content": "{timestamp}.{body}",
                    "timestamp": {
                        "unit": "s",
                        "tolerance_seconds": 180
                    }
                },
                "event_type": "{body.event}",
                "occurred_at": {
                    "value": "{body.created_at}",
                    "unit": "iso"
                },
                "examples": [
                    {
                        "name": "Invitee notification signed with a per-subscription key",
                        "source": "https://developer.calendly.com/docs/webhooks/overview.md",
                        "at": "2026-12-08T03:00:00Z",
                        "secret": "fixture-calendly-signing-secret",
                        "headers": {
                            "Calendly-Webhook-Signature": "t=1796698800,v1=b9633968a5932a31ce9c6baef583f41d6c6cd101ba566b63e042ee9649529ee7"
                        },
                        "body": "{\"event\":\"invitee.created\",\"created_at\":\"2026-12-08T03:00:00Z\",\"created_by\":\"https://api.calendly.com/users/00000000-0000-4000-8000-000000000001\",\"payload\":{\"uri\":\"https://api.calendly.com/scheduled_events/00000000-0000-4000-8000-000000000002/invitees/00000000-0000-4000-8000-000000000003\",\"name\":\"Café Example\",\"status\":\"active\"}}",
                        "expected": {
                            "proof": "signature",
                            "event": "invitee.created",
                            "id": null,
                            "account": null
                        }
                    }
                ],
                "types": [
                    {
                        "type": "invitee.created",
                        "summary": "An invitee schedules an event."
                    },
                    {
                        "type": "invitee.canceled",
                        "summary": "An invitee cancels an event."
                    },
                    {
                        "type": "invitee_no_show.created",
                        "summary": "An invitee is marked as a no-show."
                    },
                    {
                        "type": "invitee_no_show.deleted",
                        "summary": "An invitee's no-show mark is removed."
                    },
                    {
                        "type": "event_type.created",
                        "summary": "An event type is created."
                    },
                    {
                        "type": "event_type.updated",
                        "summary": "An event type is updated."
                    },
                    {
                        "type": "event_type.deleted",
                        "summary": "An event type is deleted."
                    },
                    {
                        "type": "meeting_recap.created",
                        "summary": "A meeting recap is created (user scope only; a paid plan feature)."
                    },
                    {
                        "type": "meeting_recap.updated",
                        "summary": "A meeting recap is updated (user scope only; a paid plan feature)."
                    },
                    {
                        "type": "meeting_recap.deleted",
                        "summary": "A meeting recap is deleted (user scope only; a paid plan feature)."
                    },
                    {
                        "type": "routing_form_submission.created",
                        "summary": "A routing form is submitted (organization scope only; a paid plan feature)."
                    },
                    {
                        "type": "contact.created",
                        "summary": "A contact is created."
                    },
                    {
                        "type": "contact.updated",
                        "summary": "A contact is updated."
                    },
                    {
                        "type": "contact.deleted",
                        "summary": "A contact is deleted."
                    }
                ]
            }
        },
        "credentials": {
            "mcp": {
                "type": "oauth_discovered",
                "label": "Sign in with Calendly",
                "permissions": "What the signed-in person can see and do in Calendly scheduling through the MCP tools, limited to the scopes mcp:scheduling:read and mcp:scheduling:write. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://mcp.calendly.com",
                "registration": "dynamic"
            },
            "token": {
                "type": "secret",
                "label": "Personal access token",
                "permissions": "Access to Calendly through the API as the person who created the token, within the scopes chosen when it was created. Calendly says an organization admin's token gives access to Calendly data for everyone in the organization, and that tokens are meant for internal or private applications. This works on the API only, not on the MCP server.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true,
                        "help": "In Calendly, open the Profile menu, then Developer, then Personal access tokens, choose Create personal access token, pick at least one scope and copy the token when it is shown (it is shown once). Creating webhooks needs the webhooks:write scope and the users:read scope is needed to connect."
                    }
                ]
            },
            "oauth_app": {
                "type": "oauth",
                "label": "Sign in with your own Calendly OAuth app",
                "permissions": "Access to Calendly through the API as the person who signs in, within the scopes chosen when the app was created. Calendly requires PKCE with S256 for every OAuth app.",
                "authorization_url": "https://auth.calendly.com/oauth/authorize",
                "token_url": "https://auth.calendly.com/oauth/token",
                "scopes": [],
                "client_auth": "client_secret_basic",
                "client": {
                    "setup": [
                        "In Calendly, open the Profile menu and choose Developer (or go to the developer site and sign in).",
                        "On the OAuth apps tab, choose Create OAuth app.",
                        "Enter a name (letters, numbers, hyphens and spaces only), an environment type and one redirect URI.",
                        "Use this as the redirect URI: {redirect_url}",
                        "Choose at least one scope (webhooks:write and users:read are needed for webhooks and to connect), then create the app.",
                        "Copy the client ID and client secret into the boxes below. Calendly shows the secret and the webhook signing key once, so save the signing key as well."
                    ]
                }
            },
            "signing_secret": {
                "type": "secret",
                "label": "Webhook signing key",
                "permissions": "Shows that an event came from your Calendly webhook. Grants no access to Calendly. Anyone who holds the key can send events that are accepted.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook signing key",
                        "secret": true,
                        "help": "For a webhook created through the API with a personal access token, this is the signing_key you sent when creating it. For an OAuth app, Calendly generates one when the app is created and shows it once."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://calendly.com",
                    "https://calendly.com/newsroom",
                    "https://calendly.com/legal",
                    "https://calendly.com/pricing",
                    "https://calendly.com/release-notes",
                    "https://developer.calendly.com/docs/getting-started/overview",
                    "https://calendlystatus.com/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.calendly.com/docs/authentication/creating-an-oauth-app.md",
                    "https://developer.calendly.com/docs/authentication/how-to-authenticate-with-personal-access-tokens.md",
                    "https://developer.calendly.com/docs/authentication/scopes.md",
                    "https://developer.calendly.com/api-docs/calendly-o-auth/o-auth/post-oauth-refresh-token.md",
                    "https://developer.calendly.com/api-docs/calendly-api/users/get-current-user.md"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.calendly.com/docs/mcp/calendly-mcp-server.md"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.calendly.com/openapi/calendly-api.yaml",
                    "https://developer.calendly.com/api-docs/calendly-api/users/get-current-user.md"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "quote": "Hash the raw bytes, exactly as received",
                "from": [
                    "https://developer.calendly.com/docs/webhooks/overview.md",
                    "https://developer.calendly.com/api-docs/calendly-api/webhooks/create-webhook-subscription.md",
                    "https://developer.calendly.com/api-docs/calendly-api/webhooks/delete-webhook-subscription.md",
                    "https://developer.calendly.com/api-docs/calendly-api/webhooks/get-sample-webhook-data.md"
                ]
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.calendly_scoped_delivery",
                "detail": "Verify signed delivery and registration with an eligible account. The creator URI identifies the subscription creator. The payload identity differs by event family."
            }
        ]
    }
};
