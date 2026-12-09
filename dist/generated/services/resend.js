export default {
    "format": 1,
    "id": "resend",
    "name": "Resend",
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
        "domain": "resend.com",
        "categories": [
            "email"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.resend.com/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "sign_in"
                    },
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {key}"
                        }
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/resend/resend-openapi/main/resend.yaml",
                "document_operations": [
                    "domains_list"
                ],
                "base_url": "https://api.resend.com",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {key}"
                        }
                    }
                ],
                "refused": [
                    {
                        "status": 400
                    }
                ],
                "check": {
                    "request": "GET /domains"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "setup": [
                    "In the Resend dashboard, open the Webhooks page (resend.com/webhooks) and choose Add Webhook.",
                    "Enter this as the endpoint URL: {events_url}",
                    "Select the events you want to receive, then create the webhook.",
                    "On the webhook's details page, copy the signing secret (it begins whsec_) into the box below."
                ],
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
                    "value": "{body.created_at}",
                    "unit": "iso"
                },
                "subscribe": {
                    "credential": "api_key",
                    "request": "POST /webhooks",
                    "body": {
                        "endpoint": "{events_url}",
                        "events": "{types}"
                    },
                    "secret": {
                        "from_response": "{signing_secret}"
                    },
                    "id": "{id}",
                    "unsubscribe": "DELETE /webhooks/{subscription_id}",
                    "response_example": {
                        "source": "https://resend.com/docs/api-reference/webhooks/create-webhook",
                        "request_url": "https://checks.example.com/received",
                        "request_events": [
                            "email.received"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.resend.com/webhooks",
                            "body": {
                                "endpoint": "https://checks.example.com/received",
                                "events": [
                                    "email.received"
                                ]
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.resend.com/webhooks/4dd369bc-aa82-4ff3-97de-514ae3000ee0"
                        },
                        "body": {
                            "id": "4dd369bc-aa82-4ff3-97de-514ae3000ee0",
                            "signing_secret": "whsec_xxxxxxxxxx"
                        }
                    }
                },
                "types": [
                    {
                        "type": "email.sent",
                        "summary": "Occurs whenever the API request was successful. Resend will attempt to deliver the message to the recipient's mail server."
                    },
                    {
                        "type": "email.delivered",
                        "summary": "Occurs whenever Resend successfully delivered the email to the recipient's mail server."
                    },
                    {
                        "type": "email.delivery_delayed",
                        "summary": "Occurs whenever the email couldn't be delivered due to a temporary issue, such as the recipient's inbox being full or the receiving server experiencing a transient issue."
                    },
                    {
                        "type": "email.bounced",
                        "summary": "Occurs whenever the recipient's mail server permanently rejected the email."
                    },
                    {
                        "type": "email.complained",
                        "summary": "Occurs whenever the email was successfully delivered, but the recipient marked it as spam."
                    },
                    {
                        "type": "email.opened",
                        "summary": "Occurs whenever the recipient opened the email. Requires open tracking to be enabled."
                    },
                    {
                        "type": "email.clicked",
                        "summary": "Occurs whenever the recipient clicks on an email link."
                    },
                    {
                        "type": "email.failed",
                        "summary": "Occurs whenever the email failed to send due to an error."
                    },
                    {
                        "type": "email.scheduled",
                        "summary": "Occurs whenever the email is scheduled to be sent."
                    },
                    {
                        "type": "email.suppressed",
                        "summary": "Occurs whenever the email is suppressed by Resend."
                    },
                    {
                        "type": "email.received",
                        "summary": "Occurs whenever Resend successfully receives an email."
                    },
                    {
                        "type": "domain.created",
                        "summary": "Occurs when a domain was successfully created."
                    },
                    {
                        "type": "domain.updated",
                        "summary": "Occurs when a domain was successfully updated."
                    },
                    {
                        "type": "domain.deleted",
                        "summary": "Occurs when a domain was successfully deleted."
                    },
                    {
                        "type": "contact.created",
                        "summary": "Occurs whenever a contact was successfully created."
                    },
                    {
                        "type": "contact.updated",
                        "summary": "Occurs whenever a contact was successfully updated."
                    },
                    {
                        "type": "contact.deleted",
                        "summary": "Occurs whenever a contact was successfully deleted."
                    },
                    {
                        "type": "contact.topics.updated",
                        "summary": "Occurs whenever a contact's topic subscriptions change."
                    },
                    {
                        "type": "suppression.added",
                        "summary": "Occurs whenever an email address was added to the suppression list."
                    },
                    {
                        "type": "suppression.removed",
                        "summary": "Occurs whenever an email address is removed from your suppression list."
                    },
                    {
                        "type": "topic.created",
                        "summary": "Occurs whenever a topic is created."
                    },
                    {
                        "type": "topic.updated",
                        "summary": "Occurs whenever a topic is updated."
                    },
                    {
                        "type": "topic.deleted",
                        "summary": "Occurs whenever a topic is deleted."
                    },
                    {
                        "type": "inbox.created",
                        "summary": "Occurs whenever an inbox is created."
                    },
                    {
                        "type": "inbox.updated",
                        "summary": "Occurs whenever an inbox's settings change."
                    },
                    {
                        "type": "inbox.deleted",
                        "summary": "Occurs whenever an inbox is deleted."
                    },
                    {
                        "type": "inbox.thread.created",
                        "summary": "Occurs whenever the first email of a thread lands in the inbox, inbound or outbound."
                    },
                    {
                        "type": "inbox.thread.folder.updated",
                        "summary": "Occurs whenever a thread moves between folders."
                    },
                    {
                        "type": "inbox.thread.assigned",
                        "summary": "Occurs whenever a thread is assigned or reassigned."
                    },
                    {
                        "type": "inbox.thread.unassigned",
                        "summary": "Occurs whenever a thread is unassigned."
                    },
                    {
                        "type": "inbox.thread.labels.updated",
                        "summary": "Occurs whenever a label is applied to or removed from a thread."
                    },
                    {
                        "type": "inbox.email.received",
                        "summary": "Occurs whenever an inbound email is added to a thread."
                    },
                    {
                        "type": "inbox.email.sent",
                        "summary": "Occurs whenever an outbound email is accepted for delivery and added to a thread."
                    },
                    {
                        "type": "inbox.draft.created",
                        "summary": "Occurs whenever a draft is created, standalone or reply."
                    },
                    {
                        "type": "inbox.draft.updated",
                        "summary": "Occurs whenever a draft is edited."
                    },
                    {
                        "type": "inbox.draft.sent",
                        "summary": "Occurs whenever a draft is sent."
                    },
                    {
                        "type": "inbox.draft.deleted",
                        "summary": "Occurs whenever a draft is discarded."
                    }
                ]
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Resend",
                "permissions": "Whatever the Resend account you sign in to allows through the hosted MCP server. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://mcp.resend.com/mcp"
            },
            "api_key": {
                "type": "secret",
                "label": "Resend API key",
                "permissions": "A key with full access can manage everything on the account (emails, domains, contacts, webhooks and more); a key limited to sending can only send email. Resend's MCP page says the hosted server also accepts a key as a bearer token.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "placeholder": "re_...",
                        "help": "Create a key under API Keys in the Resend dashboard. Listing domains, which the connection check does, needs a key that is not limited to sending."
                    }
                ]
            },
            "signing_secret": {
                "type": "secret",
                "label": "Webhook signing secret",
                "permissions": "Proves an event came from Resend. Grants no access to Resend.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "placeholder": "whsec_...",
                        "help": "Shown on the webhook's details page in the Resend dashboard. Each webhook has its own."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://resend.com/brand",
                    "https://resend.com"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://resend.com/docs/mcp-server",
                    "https://raw.githubusercontent.com/resend/resend-openapi/main/resend.yaml"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://resend.com/docs/mcp-server"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://raw.githubusercontent.com/resend/resend-openapi/main/resend.yaml",
                    "https://resend.com/docs/api-reference/errors"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://resend.com/docs/webhooks/verify-webhooks-requests.md",
                    "https://resend.com/docs/webhooks/create-webhook",
                    "https://resend.com/docs/webhooks/event-types",
                    "https://raw.githubusercontent.com/resend/resend-openapi/main/resend.yaml",
                    "https://docs.svix.com/receiving/verifying-payloads/how-manual",
                    "https://docs.svix.com/receiving/verifying-payloads/why"
                ]
            }
        }
    }
};
