export default {
    "format": 1,
    "id": "heygen",
    "name": "HeyGen",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "heygen.com",
        "categories": [
            "video"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "HeyGen API key",
                "permissions": "The key can be full, read-only or restricted to selected scopes. Reading the current key works with any active key. Managing webhook endpoints requires webhooks:write.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Create or rotate the key in the HeyGen developer platform API keys page."
                    }
                ]
            },
            "signing_secret": {
                "type": "secret",
                "label": "Webhook endpoint signing secret",
                "permissions": "Verifies an endpoint’s notifications and grants no API access.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "help": "Save the endpoint secret from the create or rotate response."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.heygen.com",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-Api-Key",
                            "value": "{key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v3/api_keys/self",
                    "response_fields": [
                        "data.scope_mode"
                    ],
                    "expect": {
                        "data.status": "active"
                    }
                },
                "actions": [
                    {
                        "name": "get_key_permissions",
                        "request": "GET /v3/api_keys/self",
                        "summary": "Read the current API key’s status, name, scope mode, permissions and expiry metadata."
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "by_hand": true,
                "setup": [
                    "Register an HTTPS webhook endpoint and choose the events it should deliver.",
                    "Keep the signing secret returned when you create the endpoint."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{body.event_type}",
                "event_id": "{header.x-heygen-event-id}",
                "types": [
                    {
                        "type": "avatar_video.success",
                        "summary": "An avatar video completed."
                    },
                    {
                        "type": "avatar_video.fail",
                        "summary": "An avatar video failed."
                    }
                ],
                "examples": [
                    {
                        "name": "Avatar completion signed with the published Node verifier",
                        "source": "https://developers.heygen.com/docs/webhooks#verifying-payloads",
                        "at": "2026-12-08T00:00:00Z",
                        "secret": "fixture-heygen-endpoint-secret",
                        "headers": {
                            "signature": "ef26846ad1849af2845bd2ab14e5fca8459effa55dfe8b1c0909bf00d535062a",
                            "x-heygen-event-id": "fixture-unsigned-event-id"
                        },
                        "body": "{\"event_type\":\"avatar_video.success\",\"event_data\":{\"video_id\":\"fixture-video\",\"url\":\"https://download.example/video.mp4\",\"gif_download_url\":\"https://download.example/video.gif\",\"video_page_url\":\"https://app.heygen.com/videos/fixture-video\",\"video_share_page_url\":\"https://app.heygen.com/share/fixture-video\",\"folder_id\":null,\"callback_id\":null}}",
                        "expected": {
                            "proof": "signature",
                            "event": "avatar_video.success",
                            "id": null,
                            "account": null
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.heygen.com/docs/api-key"
                ],
                "quote": "All HeyGen API requests authenticate via the X-Api-Key header."
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.heygen.com/docs/reference/get-current-api-key"
                ],
                "quote": "/v3/api_keys/self"
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.heygen.com/docs/webhooks",
                    "https://developers.heygen.com/docs/webhook-events",
                    "https://developers.heygen.com/docs/webhook-retries",
                    "https://developers.heygen.com/docs/reference/create-webhook-endpoint",
                    "https://developers.heygen.com/docs/reference/delete-webhook-endpoint"
                ],
                "quote": "Hex-encoded HMAC-SHA256 of the raw request body"
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.heygen.com/docs/mcp/overview"
                ],
                "quote": "Invalid redirect_uri"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.heygen_owner_key",
                "detail": "Verify a live response for a restricted API key."
            },
            {
                "surface": "events",
                "needs": "events.heygen_routing",
                "detail": "The event ID is an unsigned header. Confirm a trusted replay key before enabling automatic routing. One-off callbacks are unsigned."
            },
            {
                "surface": "events",
                "needs": "events.heygen_registration",
                "detail": "Verify endpoint creation and removal with a scoped owner key and a receipt for the selected callback."
            },
            {
                "surface": "mcp",
                "needs": "mcp.heygen_client_registration",
                "detail": "The published OAuth endpoint only allows supported agent callbacks. Customer-facing apps and gateways need the API unless the vendor adds general-client registration."
            }
        ]
    }
};
