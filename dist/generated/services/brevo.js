export default {
    "format": 1,
    "id": "brevo",
    "name": "Brevo",
    "reference": {
        "domain": "brevo.com",
        "categories": [
            "marketing"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.brevo.com/v1/brevo/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://developers.brevo.com/openapi/accounts-and-settings.json",
                "more_descriptions": [
                    "https://developers.brevo.com/openapi/email-api.json",
                    "https://developers.brevo.com/openapi/transactional-sms.json",
                    "https://developers.brevo.com/openapi/transactional-whatsapp.json",
                    "https://developers.brevo.com/openapi/marketing-campaigns.json",
                    "https://developers.brevo.com/openapi/contact-management.json",
                    "https://developers.brevo.com/openapi/events.json",
                    "https://developers.brevo.com/openapi/object-management.json",
                    "https://developers.brevo.com/openapi/sales-crm.json",
                    "https://developers.brevo.com/openapi/conversations.json",
                    "https://developers.brevo.com/openapi/ecommerce.json",
                    "https://developers.brevo.com/openapi/loyalty.json",
                    "https://developers.brevo.com/openapi/wallet.json"
                ],
                "base_url": "https://api.brevo.com",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "api-key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v3/account",
                    "name": "{companyName}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_token"
                    }
                ],
                "requires": "A Brevo account. A webhook is limited by Brevo to 40 in all, marketing and transactional together.",
                "setup": [
                    "In Brevo create a webhook, either in the dashboard or with the Create a webhook request (POST /v3/webhooks), of type transactional or marketing, with this URL: {events_url}",
                    "Choose the events to send.",
                    "Give the webhook a custom header, an entry in its headers list with a key and a value. Use the key X-Webhook-Token and a long random value you choose, then paste the same value in the box below."
                ],
                "verify": {
                    "type": "token",
                    "header": "X-Webhook-Token"
                },
                "event_type": "{body.event}",
                "types": [
                    {
                        "type": "request",
                        "summary": "Transactional: the message was sent."
                    },
                    {
                        "type": "delivered",
                        "summary": "The email was delivered (transactional and marketing)."
                    },
                    {
                        "type": "click",
                        "summary": "A recipient clicked a link (transactional and marketing)."
                    },
                    {
                        "type": "opened",
                        "summary": "A recipient opened the email (transactional and marketing)."
                    },
                    {
                        "type": "unique_opened",
                        "summary": "Transactional: the first opening of the email."
                    },
                    {
                        "type": "deferred",
                        "summary": "Transactional: the message was deferred, with a reason."
                    },
                    {
                        "type": "soft_bounce",
                        "summary": "Temporary delivery failure (transactional and marketing)."
                    },
                    {
                        "type": "hard_bounce",
                        "summary": "Permanent delivery failure (transactional and marketing)."
                    },
                    {
                        "type": "spam",
                        "summary": "The recipient marked the email as spam (transactional and marketing)."
                    },
                    {
                        "type": "invalid_email",
                        "summary": "Transactional: the email address is invalid."
                    },
                    {
                        "type": "blocked",
                        "summary": "Transactional: the email was blocked."
                    },
                    {
                        "type": "error",
                        "summary": "Transactional: an error event, listed on the transactional page."
                    },
                    {
                        "type": "unsubscribed",
                        "summary": "Transactional: the recipient unsubscribed."
                    },
                    {
                        "type": "proxy_open",
                        "summary": "A proxy-related open event (transactional and marketing)."
                    },
                    {
                        "type": "unique_proxy_open",
                        "summary": "Transactional: a unique proxy open."
                    },
                    {
                        "type": "unsubscribe",
                        "summary": "Marketing: the recipient unsubscribed."
                    },
                    {
                        "type": "contact_deleted",
                        "summary": "Marketing: a contact was deleted."
                    },
                    {
                        "type": "contact_updated",
                        "summary": "Marketing: contact details were changed."
                    },
                    {
                        "type": "list_addition",
                        "summary": "Marketing: a contact was added to one or more lists."
                    }
                ]
            }
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Brevo API key",
                "permissions": "Acts on the whole Brevo account through the REST API: the key is not limited to a subset of operations. This key works on the API only; the MCP server takes a separate MCP key.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "In Brevo open SMTP & API, then the API keys tab, and click Generate a new API key. Give it a name. The key is shown once, so copy it then."
                    }
                ]
            },
            "mcp_key": {
                "type": "secret",
                "label": "Brevo MCP key",
                "permissions": "Brevo says this key grants full read and write access to your account through the MCP server. It works on the MCP server only.",
                "fields": [
                    {
                        "id": "token",
                        "label": "MCP key",
                        "secret": true,
                        "help": "In Brevo go to Account, then SMTP & API, then API Keys. Click Generate a new API key and turn on Create MCP server API key. Copy the key right away."
                    }
                ]
            },
            "webhook_token": {
                "type": "secret",
                "label": "Webhook shared token",
                "permissions": "Proves a delivery came from your Brevo webhook. Grants no access to Brevo.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Shared token",
                        "secret": true,
                        "help": "A long random value you choose. Put the same value in the webhook's custom headers in Brevo, under the header name given in the setup steps."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.brevo.com",
                    "https://www.brevo.com/press/",
                    "https://developers.brevo.com/docs/how-it-works",
                    "https://developers.brevo.com/reference/get-account"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.brevo.com/docs/api-key-authentication",
                    "https://developers.brevo.com/docs/integration-guide"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.brevo.com/docs/how-it-works",
                    "https://developers.brevo.com/openapi.json",
                    "https://developers.brevo.com/openapi/accounts-and-settings.json",
                    "https://developers.brevo.com/reference/get-account.md"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.brevo.com/docs/secured-webhooks",
                    "https://developers.brevo.com/docs/transactional-webhooks",
                    "https://developers.brevo.com/docs/marketing-webhooks.md",
                    "https://developers.brevo.com/docs/how-to-use-webhooks"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.brevo.com/docs/mcp-protocol",
                    "https://developers.brevo.com/docs/integration-guide"
                ]
            }
        }
    }
};
