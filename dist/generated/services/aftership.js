export default {
    "format": 1,
    "id": "aftership",
    "name": "AfterShip",
    "reference": {
        "domain": "aftership.com",
        "categories": [
            "commerce"
        ],
        "settings": [
            {
                "id": "courier",
                "label": "One AfterShip courier code",
                "placeholder": "ups-api",
                "pattern": "^[a-z0-9-]{1,64}$",
                "help": "Choose one carrier identifier. Comma-separated lists are excluded."
            }
        ],
        "credentials": {
            "tracking_key": {
                "type": "secret",
                "label": "AfterShip Tracking API key",
                "permissions": "Tracking API access is available on Premium, Enterprise, and eligible trials. Use a key restricted to Tracking and courier reads where configured. The request reads one carrier's metadata and asks whether it is active. The key can have wider API grants depending on its configuration.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Tracking API key",
                        "secret": true,
                        "help": "In AfterShip Tracking create a key using the API Key authentication mode for this read."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.aftership.com/tracking/2026-07",
                "url": "https://www.aftership.com/docs/tracking/ukw8ouy82dp1k-get-couriers",
                "headers": {
                    "Content-Type": "application/json"
                },
                "accepts": [
                    {
                        "credential": "tracking_key",
                        "send": {
                            "header": "as-api-key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /couriers?active=true&slug={courier}",
                    "expect": {
                        "meta.code": 200
                    },
                    "response_fields": [
                        "data.total",
                        "data.couriers"
                    ]
                },
                "actions": [
                    {
                        "name": "get_active_courier",
                        "request": "GET /couriers?active=true&slug={courier}",
                        "summary": "Look up one activated courier. The result contains carrier metadata, including supported languages and configuration field names when available. A successful lookup may return no matching courier."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://www.aftership.com/docs/tracking/ukw8ouy82dp1k-get-couriers",
                    "https://www.aftership.com/docs/tracking/fcd9acb5f448a-api-overview"
                ],
                "quote": "get user activated couriers"
            },
            "authentication": {
                "read": "2026-12-07",
                "from": [
                    "https://www.aftership.com/docs/tracking/2026-07/quickstart/authentication",
                    "https://support.aftership.com/en/tracking/articles/15441923-learn-more-about-aftership-api",
                    "https://support.aftership.com/en/tracking/articles/15703637-which-aftership-tracking-plans-include-api-access-for-shipment-tracking"
                ],
                "quote": "The API key retrieved from the developer portal"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://www.aftership.com/docs/post-purchase-mcp/overview",
                    "https://mcp.aftership.com/.well-known/oauth-protected-resource/post-purchase",
                    "https://accounts.aftership.com/auth/realms/business/.well-known/openid-configuration"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://www.aftership.com/docs/tracking/2026-07/webhook/webhook-signature",
                    "https://www.aftership.com/docs/tracking/2026-07/webhook/webhook-specifications",
                    "https://www.aftership.com/docs/tracking/webhook/webhook-overview"
                ],
                "quote": "Each webhook request includes a aftership-hmac-sha256 header."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.aftership_owner_courier_receipt",
                "detail": "The anonymous active single-courier request returned HTTP 401 with meta code 401. A valid Tracking key and its 200 envelope remain owner checks. Empty courier lists can be valid and the form does not infer account identity. The broader OpenAPI document and shipment records are outside this action."
            },
            {
                "surface": "events",
                "needs": "events.aftership_signed_delivery_and_lifecycle",
                "detail": "The Tracking format documents an HMAC over the raw body and a signed event_id. Its published reference uses a placeholder signature. A full signed receipt, freshness and retry behavior, and API-based registration and removal remain unqualified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.aftership_post_purchase_owner_consent",
                "detail": "The managed Post-Purchase server at https://mcp.aftership.com/post-purchase requires organization sign-in and access to the active products. Anonymous initialization returned 401. Its resource metadata identifies the AfterShip account issuer, whose OIDC metadata advertises S256. Available tools include shipment and customer reads and returns writes. Owner registration, consent, and tool policy remain unqualified."
            }
        ]
    }
};
