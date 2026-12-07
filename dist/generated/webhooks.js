export const webhooks = {
    "checkr": {
        "name": "Checkr",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-Checkr-Signature",
                "header_format": "{signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{body.type}",
            "id": "{body.id}"
        }
    },
    "clerk": {
        "name": "Clerk",
        "protocol": "svix-hmac",
        "setup": "import",
        "secretPrefixes": [
            "whsec_"
        ],
        "verify": [
            {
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
            }
        ],
        "fields": {
            "event": "{body.type}",
            "id": "{header.svix-id}"
        },
        "fieldFormats": {
            "id": "opaque_id"
        }
    },
    "github": {
        "name": "GitHub",
        "protocol": "github-hmac",
        "setup": "generate",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-Hub-Signature-256",
                "header_format": "sha256={signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "claimedEvent": "{header.X-GitHub-Event}",
            "claimedId": "{header.X-GitHub-Delivery}"
        }
    },
    "linear": {
        "name": "Linear",
        "protocol": "linear-hmac",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "Linear-Signature",
                "header_format": "{signature}",
                "signed_content": "{body}",
                "timestamp": {
                    "value": "{body.webhookTimestamp}",
                    "unit": "ms",
                    "tolerance_seconds": 60
                }
            }
        ],
        "fields": {
            "claimedEvent": "{header.Linear-Event}.{body.action}",
            "claimedId": "{header.Linear-Delivery}"
        }
    },
    "notion": {
        "name": "Notion",
        "protocol": "notion-hmac",
        "setup": "challenge",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-Notion-Signature",
                "header_format": "sha256={signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{body.type}",
            "id": "{body.id}",
            "account": "{body.workspace_id}"
        },
        "fieldFormats": {
            "id": "uuid",
            "account": "uuid"
        }
    },
    "paddle": {
        "name": "Paddle",
        "protocol": "paddle-hmac",
        "setup": "import",
        "secretPrefixes": [
            "pdl_ntfset_"
        ],
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "Paddle-Signature",
                "header_format": "ts={timestamp};h1={signature}",
                "header_separator": ";",
                "signed_content": "{timestamp}:{body}",
                "timestamp": {
                    "unit": "s",
                    "tolerance_seconds": 5
                }
            }
        ],
        "fields": {
            "event": "{body.event_type}",
            "id": "{body.event_id}"
        },
        "fieldFormats": {
            "id": "opaque_id"
        }
    },
    "polar": {
        "name": "Polar",
        "protocol": "polar-hmac",
        "setup": "import",
        "secretPrefixes": [
            "whsec_",
            "polar_whs_"
        ],
        "verify": [
            {
                "name": "standard",
                "type": "standard_webhooks",
                "tolerance_seconds": 300
            },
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
        "fields": {
            "event": "{body.type}",
            "id": "{header.webhook-id}"
        },
        "fieldFormats": {
            "id": "opaque_id"
        }
    },
    "resend": {
        "name": "Resend",
        "protocol": "svix-hmac",
        "setup": "import",
        "secretPrefixes": [
            "whsec_"
        ],
        "verify": [
            {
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
            }
        ],
        "fields": {
            "event": "{body.type}",
            "id": "{header.svix-id}"
        },
        "fieldFormats": {
            "id": "opaque_id"
        }
    },
    "shopify": {
        "name": "Shopify",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "base64",
                "header": "X-Shopify-Hmac-Sha256",
                "header_format": "{signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "claimedEvent": "{header.X-Shopify-Topic}",
            "claimedId": "{header.X-Shopify-Webhook-Id}"
        }
    },
    "slack": {
        "name": "Slack",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-Slack-Signature",
                "header_format": "v0={signature}",
                "signed_content": "v0:{timestamp}:{body}",
                "timestamp": {
                    "value": "{header.X-Slack-Request-Timestamp}",
                    "unit": "s",
                    "tolerance_seconds": 300
                }
            }
        ],
        "fields": {
            "event": "{body.event.type}",
            "id": "{body.event_id}"
        },
        "bodyFormats": [
            "json",
            "form"
        ]
    },
    "stripe": {
        "name": "Stripe",
        "protocol": "stripe-hmac",
        "setup": "import",
        "secretPrefixes": [
            "whsec_"
        ],
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "Stripe-Signature",
                "header_format": "t={timestamp},v1={signature}",
                "signed_content": "{timestamp}.{body}",
                "timestamp": {
                    "unit": "s",
                    "tolerance_seconds": 300
                }
            }
        ],
        "fields": {
            "event": "{body.type}",
            "id": "{body.id}"
        },
        "fieldFormats": {
            "id": "opaque_id"
        }
    }
};
