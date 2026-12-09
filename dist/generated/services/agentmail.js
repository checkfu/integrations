export default {
    "format": 1,
    "id": "agentmail",
    "name": "AgentMail",
    "surfaces": {
        "webhook": {
            "setup": "import",
            "secretPrefixes": [
                "whsec_"
            ]
        }
    },
    "reference": {
        "domain": "agentmail.to",
        "categories": [
            "email"
        ],
        "settings": [
            {
                "id": "region",
                "label": "AgentMail API region",
                "help": "Choose the region that issued your API key. AgentMail offers the EU region on its Enterprise plan. Use https://api.agentmail.eu/v0 with an EU key.",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "United States",
                        "hosts": {
                            "api": "api.agentmail.to"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "European Union",
                        "hosts": {
                            "api": "api.agentmail.eu"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "AgentMail API key",
                "permissions": "Use an organization-scoped API key with permission to read organization metadata and the required inbox. The inbox action reads one inbox record.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Create an organization-scoped key from API Keys in the AgentMail Console."
                    }
                ]
            },
            "mcp_login": {
                "type": "oauth_discovered",
                "label": "Sign in to AgentMail",
                "discover": "https://mcp.agentmail.to/mcp",
                "registration": "dynamic",
                "permissions": "OAuth uses your console identity and asks you to select an organization if you belong to several. Review the selected organization and the read and write tools granted to the client."
            },
            "signing_secret": {
                "type": "secret",
                "label": "AgentMail webhook signing secret",
                "permissions": "Verifies callbacks for the configured webhook subscription.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "help": "Copy the whsec_ signing secret from the AgentMail webhook details."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{region.api}/v0",
                "url": "https://docs.agentmail.to/api-reference/organizations/get",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /organizations",
                    "account": "{organization_id}",
                    "response_fields": [
                        "inbox_count",
                        "domain_count"
                    ]
                },
                "actions": [
                    {
                        "name": "get_inbox",
                        "request": "GET /inboxes/{inbox_id}",
                        "summary": "Read one AgentMail inbox record by ID without fetching its messages.",
                        "input": {
                            "inbox_id": {
                                "type": "string",
                                "required": true,
                                "description": "AgentMail inbox ID, such as the address shown in the console."
                            }
                        }
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.agentmail.to/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_login"
                    },
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "x-api-key",
                            "value": "{token}"
                        }
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "setup": [
                    "In the AgentMail Console, select the webhook in its organization or inbox.",
                    "Use this callback URL: {events_url}",
                    "Choose the events and copy the webhook signing secret."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "svix-signature",
                    "header_format": "v1,{signature}",
                    "header_separator": " ",
                    "signing_id": "{header.svix-id}",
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
                "event_type": "{body.event_type}",
                "event_id": "{body.event_id}",
                "field_formats": {
                    "id": "opaque_id"
                },
                "subscribe": {
                    "credential": "api_key",
                    "request": "POST /webhooks",
                    "require_events": true,
                    "body": {
                        "url": "{events_url}",
                        "event_types": "{types}"
                    },
                    "secret": {
                        "from_response": "{secret}"
                    },
                    "expect": {
                        "enabled": true
                    },
                    "id": "{webhook_id}",
                    "unsubscribe": "DELETE /webhooks/{subscription_id}",
                    "response_example": {
                        "source": "https://docs.agentmail.to/api-reference/webhooks/create.md",
                        "request_url": "https://example.com/webhooks",
                        "request_events": [
                            "message.received",
                            "message.sent"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.agentmail.eu/v0/webhooks",
                            "settings": {
                                "region": "eu"
                            },
                            "headers": {
                                "Content-Type": "application/json"
                            },
                            "body": {
                                "url": "https://example.com/webhooks",
                                "event_types": [
                                    "message.received",
                                    "message.sent"
                                ]
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.agentmail.eu/v0/webhooks/webhook_id"
                        },
                        "body": {
                            "webhook_id": "webhook_id",
                            "url": "url",
                            "secret": "secret",
                            "enabled": true,
                            "updated_at": "2024-01-15T09:30:00Z",
                            "created_at": "2024-01-15T09:30:00Z",
                            "event_types": [
                                "message.received",
                                "message.received"
                            ],
                            "pod_ids": [
                                "pod_ids",
                                "pod_ids"
                            ],
                            "inbox_ids": [
                                "inbox_ids",
                                "inbox_ids"
                            ],
                            "pod_id": "pod_id",
                            "inbox_id": "inbox_id",
                            "client_id": "client_id"
                        }
                    }
                },
                "types": [
                    {
                        "type": "message.received",
                        "summary": "New inbound message."
                    },
                    {
                        "type": "message.sent",
                        "summary": "Outbound message accepted for sending."
                    },
                    {
                        "type": "message.delivered",
                        "summary": "Outbound email reported as delivered."
                    },
                    {
                        "type": "message.bounced",
                        "summary": "Outbound email bounced."
                    },
                    {
                        "type": "message.complained",
                        "summary": "Recipient reported an email as spam."
                    },
                    {
                        "type": "message.rejected",
                        "summary": "Outbound email was rejected."
                    },
                    {
                        "type": "message.opened",
                        "summary": "Recipient opened an email that has open tracking enabled."
                    },
                    {
                        "type": "domain.verified",
                        "summary": "AgentMail verified a domain."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.agentmail.to/api-reference/organizations/get.md",
                    "https://docs.agentmail.to/api-reference/inboxes/get.md",
                    "https://docs.agentmail.to/openapi.json"
                ],
                "quote": "Returns the organization for the authenticated API key"
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.agentmail.to/agent-onboarding",
                    "https://docs.agentmail.to/multi-tenancy",
                    "https://docs.agentmail.to/permissions",
                    "https://docs.agentmail.to/knowledge-base/security-compliance",
                    "https://docs.agentmail.to/integrations/mcp"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.agentmail.to/integrations/mcp",
                    "https://mcp.agentmail.to/.well-known/oauth-protected-resource/mcp",
                    "https://clerk.console.agentmail.to/.well-known/oauth-authorization-server",
                    "https://docs.agentmail.to/integrations/mcp-events"
                ],
                "quote": "Pass the key as an `x-api-key` header"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.agentmail.to/webhooks-overview",
                    "https://docs.agentmail.to/webhook-verification",
                    "https://docs.agentmail.to/api-reference/webhooks/events/message-opened.md"
                ],
                "quote": "Signature verification requires the exact request body."
            },
            "subscription": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.agentmail.to/api-reference/webhooks/create.md",
                    "https://docs.agentmail.to/api-reference/webhooks/delete.md",
                    "https://docs.agentmail.to/webhooks-overview#scoping-a-webhook-to-a-pod-or-inbox",
                    "https://docs.agentmail.to/permissions#webhooks"
                ],
                "quote": "omitting it or sending an empty array returns a `400`"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.agentmail_owner_key_and_openapi",
                "detail": "Both regional organization routes returned 401 without credentials. Verify an organization-scoped key and its inbox access. Inbox-scoped keys cannot pass the current organization check. The vendor's OpenAPI also contains writes. The named read only exposes one inbox record."
            },
            {
                "surface": "mcp",
                "needs": "mcp.agentmail_live_consent_and_events",
                "detail": "Anonymous discovery matched the resource and returned an issuer with S256 and a registration endpoint. A real consent, scoped tool call, and MCP Events subscription are pending."
            },
            {
                "surface": "events",
                "needs": "events.agentmail_registration_and_live_delivery",
                "detail": "The HTTP builders model organization-wide registration and removal for selected events. Live creation and removal require an organization-scoped key with webhook_create and webhook_delete. Live creation, signed delivery, removal, and AgentMail's separate queued polling transport remain unverified."
            }
        ]
    }
};
