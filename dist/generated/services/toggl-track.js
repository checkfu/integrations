export default {
    "format": 1,
    "id": "toggl-track",
    "name": "Toggl Track",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "toggl.com",
        "categories": [
            "productivity",
            "project-management"
        ],
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Toggl Track API token",
                "permissions": "The personal token acts as the Toggl Track user. The user's workspace role also limits which events a subscription can receive.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Toggl Track API token",
                        "secret": true,
                        "help": "Copy the API token at the bottom of your Toggl Track Profile page."
                    }
                ]
            },
            "signing_secret": {
                "type": "secret",
                "label": "Toggl Track webhook signing secret",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook signing secret",
                        "secret": true,
                        "help": "Use the signing secret for this subscription. Use a different secret for each webhook endpoint."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.track.toggl.com/api/v9",
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "basic": {
                                "username": "{token}",
                                "password": "api_token"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /me?with_related_data=false",
                    "account": "{id}"
                },
                "actions": [
                    {
                        "name": "read_current_time_entry",
                        "request": "GET /me/time_entries/current",
                        "summary": "Read the authenticated user's single running time entry when one exists."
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
                    "In Toggl Track, open Integrations → Webhooks and select the workspace and events for the subscription.",
                    "Use this callback URL: {events_url}",
                    "Enter a signing secret or copy the generated Signing Secret for this subscription.",
                    "Complete Toggl Track's asynchronous validation using the validation code from the PING delivery."
                ],
                "by_hand": true,
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-Webhook-Signature-256",
                    "header_format": "sha256={signature}",
                    "signed_content": "{body}"
                },
                "examples": [
                    {
                        "name": "Toggl Track published signed PING code example",
                        "source": "https://engineering.toggl.com/docs/track/webhooks_start/validating_received_events/",
                        "at": "2022-06-25T03:58:10.207Z",
                        "secret": "PGuRrhCFajIyEvFlreKL",
                        "headers": {
                            "Content-Type": "application/json",
                            "X-Webhook-Signature-256": "sha256=bf829606cda0ca6923defb5ca70a43135adc7e8887486a201a19cb50ca6006b1"
                        },
                        "body": "{\"event_id\":0,\"created_at\":\"2022-06-25T03:58:10.207820267Z\",\"creator_id\":6,\"metadata\":{\"request_type\":\"POST\",\"event_user_id\":6},\"payload\":\"ping\",\"subscription_id\":6,\"timestamp\":\"2022-06-25T03:58:10.207820267Z\",\"url_callback\":\"https://callback-url.com\"}",
                        "expected": {
                            "proof": "signature",
                            "event": null,
                            "id": null,
                            "account": null
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://engineering.toggl.com/docs/authentication/",
                    "https://engineering.toggl.com/docs/track/webhooks_start/authentication/",
                    "https://support.toggl.com/en-us/article/where-is-my-api-key-located-e9ki6p/"
                ],
                "quote": "Authorization: Basic base64_encode(<user api token>:api_token)"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://engineering.toggl.com/docs/track/api/me/",
                    "https://engineering.toggl.com/docs/track/api/time_entries/",
                    "https://engineering.toggl.com/docs/track/openapi/",
                    "https://engineering.toggl.com/assets/files/api-414f9f190521537886c5a022ac20b92d.json"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://engineering.toggl.com/docs/track/webhooks_start/validating_received_events/"
                ],
                "quote": "Signature has the form of sha256={value} where value is a HMAC hash based on SHA256 algorithm + secret + full body."
            },
            "registration": {
                "read": "2026-12-07",
                "from": [
                    "https://engineering.toggl.com/docs/track/webhooks_start/authentication/",
                    "https://engineering.toggl.com/docs/track/webhooks/subscriptions/",
                    "https://engineering.toggl.com/docs/track/webhooks_start/request_examples/",
                    "https://engineering.toggl.com/docs/track/webhooks_start/event_filters/",
                    "https://engineering.toggl.com/assets/files/webhooks-479d375ba167e9f885df9356e34a7c4e.json",
                    "https://support.toggl.com/en-us/article/toggl-track-webhooks-115x8oi/"
                ],
                "quote": "You must authenticate to the Webhooks API using the HTTP Basic Auth mechanism."
            },
            "activation": {
                "read": "2026-12-07",
                "from": [
                    "https://engineering.toggl.com/docs/track/webhooks_start/url_endpoint_validation/",
                    "https://engineering.toggl.com/docs/track/webhooks/validate/"
                ],
                "quote": "{\"validation_code\": \"<validation_code>\"}"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.toggl.com/toggl-mcp-and-cli",
                    "https://docs.toggl.com/which-toggl-app-should-i-use"
                ],
                "quote": "Toggl Track is a separate product."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.toggl_swagger_import",
                "detail": "Toggl publishes Swagger 2.0 for Track and webhooks. The current importer expects OpenAPI 3.0 or 3.1. The check and action use the documented Track API host."
            },
            {
                "surface": "events",
                "needs": "events.toggl_callback_validation",
                "detail": "POST /webhooks/api/v1/subscriptions/{workspace_id} creates a subscription and DELETE on its subscription ID removes it. Activation requires a JSON response echoing validation_code or a separate validation request with the code from the PING. The catalog verifies delivery signatures and documents activation by hand."
            },
            {
                "surface": "events",
                "needs": "events.toggl_delivery_metadata",
                "detail": "The signed payload carries a numeric event ID and an ISO 8601 delivery timestamp. The current verifier does not normalize that ID or apply a freshness window to that timestamp. The signed PING fixture does not identify a business event."
            },
            {
                "surface": "mcp",
                "needs": "mcp.toggl_track_endpoint",
                "detail": "The vendor's remote MCP connects to the newer Toggl product. Toggl Track has a separate workspace and API."
            }
        ]
    }
};
