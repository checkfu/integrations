export default {
    "format": 1,
    "id": "brex",
    "name": "Brex",
    "reference": {
        "domain": "brex.com",
        "categories": [
            "payments"
        ],
        "surfaces": {
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "setup": [
                    "Register the endpoint with the Brex Webhooks API: send a request to register a webhook (POST /v1/webhooks) with the URL {events_url} and the event types you want. Brex allows one webhook endpoint per customer, which may subscribe to several event types.",
                    "Request the webhook signing secrets from the Webhooks API (GET /v1/webhooks/secrets) and copy the secret into the box below."
                ],
                "by_hand": true,
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "Webhook-Signature",
                    "header_format": "v1,{signature}",
                    "header_separator": " ",
                    "signed_content": "{header.Webhook-Id}.{header.Webhook-Timestamp}.{body}",
                    "secret": {
                        "decode": "base64"
                    },
                    "timestamp": {
                        "value": "{header.Webhook-Timestamp}",
                        "unit": "s",
                        "tolerance_seconds": "host"
                    }
                },
                "event_type": "{body.event_type}",
                "event_id": "{header.Webhook-Id}",
                "types": [
                    {
                        "type": "REFERRAL_CREATED",
                        "summary": "Triggered once a referral is created, whether by API or mobile/web."
                    },
                    {
                        "type": "REFERRAL_ACTIVATED",
                        "summary": "Triggered when a referred contact signs up for Brex using your referral link."
                    },
                    {
                        "type": "REFERRAL_APPLICATION_STATUS_CHANGED",
                        "summary": "Triggered when the product application status is changed."
                    },
                    {
                        "type": "TRANSFER_PROCESSED",
                        "summary": "Triggered when a transfer is successfully received."
                    },
                    {
                        "type": "TRANSFER_FAILED",
                        "summary": "Triggered when a transfer fails."
                    },
                    {
                        "type": "USER_UPDATED",
                        "summary": "Triggered when a user is updated."
                    }
                ]
            }
        },
        "credentials": {
            "signing_secret": {
                "type": "secret",
                "label": "Webhook signing secret",
                "permissions": "Proves an event came from Brex. Grants no access to Brex.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "placeholder": "base64...",
                        "pattern": "^[A-Za-z0-9+/]+={0,2}$",
                        "help": "Returned by the Brex Webhooks API in a request for the webhook secrets (GET /v1/webhooks/secrets). During key rotation two secrets are returned; paste the one in use."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.brex.com",
                    "https://www.brex.com/journal/press",
                    "https://www.brex.com/pricing.md",
                    "https://www.brex.com/legal/platform-agreement",
                    "https://developer.brex.com/llms.txt",
                    "https://status.brex.com"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.brex.com/guides/webhooks.md"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.brex.com/guides/webhooks.md"
                ]
            }
        }
    }
};
