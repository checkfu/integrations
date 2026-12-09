export default {
    "format": 1,
    "id": "mailgun",
    "name": "Mailgun",
    "reference": {
        "domain": "mailgun.com",
        "categories": [
            "email"
        ],
        "surfaces": {
            "api": {
                "type": "openapi",
                "description": "https://documentation.mailgun.com/_bundle/docs/mailgun/api-reference/send/mailgun.yaml",
                "document_operations": [
                    "GET_v3_domains_name_tracking"
                ],
                "base_url": "https://{region.api}",
                "body": "form",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "basic": {
                                "username": "api",
                                "password": "{key}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /v4/domains"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_key"
                    }
                ],
                "setup": [
                    "In Mailgun, open the webhook settings of your sending domain, or of the account, and add the following URL for each event type you want to receive.",
                    "Enter this as the webhook URL: {events_url}",
                    "The URL must use a trusted, CA-signed SSL certificate, not a self-signed one. US and EU regions are isolated, so create the webhook in the region your domain is in.",
                    "Copy the HTTP webhook signing key (Control Panel, Settings, API Security) into the box below."
                ],
                "by_hand": true,
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "body_field": "signature.signature",
                    "signed_content": "{body.signature.timestamp}{body.signature.token}",
                    "timestamp": {
                        "value": "{body.signature.timestamp}",
                        "unit": "s",
                        "tolerance_seconds": "host"
                    }
                },
                "event_type": "{body.event-data.event}",
                "event_id": "{body.signature.token}",
                "types": [
                    {
                        "type": "accepted",
                        "summary": "Mailgun accepted the request to send/forward the email and the message has been placed in queue."
                    },
                    {
                        "type": "delivered",
                        "summary": "Mailgun sent the email, and it was accepted by the recipient email server."
                    },
                    {
                        "type": "failed",
                        "summary": "Mailgun could not deliver the email to the recipient email server. The severity field says whether it was temporary (Mailgun will retry) or permanent (the message is dropped)."
                    },
                    {
                        "type": "opened",
                        "summary": "The email recipient opened the email and enabled image viewing. Open tracking must be enabled in the Mailgun control panel."
                    },
                    {
                        "type": "clicked",
                        "summary": "The email recipient clicked on a link in the email. Click tracking must be enabled in the Mailgun control panel."
                    },
                    {
                        "type": "unsubscribed",
                        "summary": "The email recipient clicked on the unsubscribe link. Unsubscribe tracking must be enabled in the Mailgun control panel."
                    },
                    {
                        "type": "complained",
                        "summary": "The email recipient clicked on the spam complaint button within their email client."
                    }
                ]
            }
        },
        "settings": [
            {
                "id": "region",
                "label": "Mailgun region",
                "choices": [
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "api": "api.mailgun.net"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "api": "api.eu.mailgun.net"
                        }
                    },
                    {
                        "value": "au",
                        "label": "AU (Contract only)",
                        "hosts": {
                            "api": "api.au.mailgun.net"
                        }
                    }
                ]
            }
        ],
        "credentials": {
            "signing_key": {
                "type": "secret",
                "label": "Webhook signing key",
                "permissions": "Proves an event came from Mailgun. Grants no access to Mailgun.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook signing key",
                        "secret": true,
                        "help": "In the Mailgun Control Panel under Settings, API Security, in the HTTP webhook signing key section. The key is account-wide and separate from your API key."
                    }
                ]
            },
            "api_key": {
                "type": "secret",
                "label": "Mailgun API key",
                "permissions": "The primary account API key can perform all create, read, update and delete operations on the API, for any of your sending domains. A Domain Sending Key is limited to sending messages through POST requests to /messages and /messages.mime for the domain it was created for.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Use the primary account API key. A Domain Sending Key can only send messages, so the connection check, which lists domains, fails with it."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.mailgun.com",
                    "https://www.mailgun.com/about/",
                    "https://www.mailgun.com/legal/terms/",
                    "https://documentation.mailgun.com/llms.txt",
                    "https://status.mailgun.com/",
                    "https://www.mailgun.com/pricing.md",
                    "https://www.mailgun.com/contact/support/",
                    "https://www.mailgun.com/releases/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://documentation.mailgun.com/docs/mailgun/api-reference/mg-auth.md",
                    "https://documentation.mailgun.com/docs/mailgun/user-manual/webhooks/securing-webhooks"
                ]
            },
            "api": {
                "read": "2026-12-09",
                "from": [
                    "https://documentation.mailgun.com/docs/mailgun/api-reference/mg-auth.md",
                    "https://documentation.mailgun.com/docs/mailgun/api-reference/api-overview.md",
                    "https://documentation.mailgun.com/docs/mailgun/api-reference/send/mailgun",
                    "https://documentation.mailgun.com/_bundle/docs/mailgun/api-reference/send/mailgun.yaml",
                    "https://documentation.mailgun.com/docs/mailgun/api-reference/send/mailgun/domains/get-v4-domains.md",
                    "https://documentation.mailgun.com/docs/mailgun/api-reference/send/mailgun/domain-tracking"
                ]
            },
            "settings": {
                "read": "2026-11-30",
                "from": [
                    "https://documentation.mailgun.com/docs/mailgun/api-reference/api-overview.md"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://documentation.mailgun.com/docs/mailgun/mcp"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://documentation.mailgun.com/docs/mailgun/user-manual/webhooks/securing-webhooks",
                    "https://documentation.mailgun.com/docs/mailgun/user-manual/webhooks/webhooks",
                    "https://documentation.mailgun.com/docs/mailgun/user-manual/webhooks/webhook-payloads.md",
                    "https://documentation.mailgun.com/docs/mailgun/user-manual/webhooks/configuring-webhooks",
                    "https://documentation.mailgun.com/docs/mailgun/user-manual/events/events.md",
                    "https://documentation.mailgun.com/_bundle/docs/mailgun/api-reference/send/mailgun.yaml?download",
                    "https://www.mailgun.com/blog/product/same-api-new-tricks-get-event-notifications-just-in-time-with-webhooks/"
                ]
            }
        }
    }
};
