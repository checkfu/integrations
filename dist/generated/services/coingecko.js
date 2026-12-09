export default {
    "format": 1,
    "id": "coingecko",
    "name": "CoinGecko",
    "reference": {
        "domain": "coingecko.com",
        "categories": [
            "analytics"
        ],
        "credentials": {
            "pro_api_key": {
                "type": "secret",
                "label": "CoinGecko Pro API key",
                "fields": [
                    {
                        "id": "token",
                        "label": "Pro API key",
                        "secret": true,
                        "help": "Use the key from the Developer Dashboard for an existing paid API plan."
                    }
                ],
                "permissions": "Sends HTTPS reads to the Pro API within the key's plan and limits. The credential check reads account and key usage metadata and exposes only status. Successful API requests consume a plan credit. Accounts with overage enabled can incur charges above quota."
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://pro-api.coingecko.com/api/v3",
                "url": "https://docs.coingecko.com/reference/api-usage",
                "accepts": [
                    {
                        "credential": "pro_api_key",
                        "send": {
                            "header": "x-cg-pro-api-key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /key",
                    "response_fields": [
                        "plan"
                    ],
                    "examples": [
                        {
                            "credential": "pro_api_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://pro-api.coingecko.com/api/v3/key"
                            },
                            "auth_headers": {
                                "x-cg-pro-api-key": "fixture"
                            },
                            "response": {
                                "body": {
                                    "plan": "Other",
                                    "rate_limit_request_per_minute": 1000,
                                    "monthly_call_credit": 1000000,
                                    "current_total_monthly_calls": 32,
                                    "current_remaining_monthly_calls": 999968,
                                    "api_key_rate_limit_request_per_minute": 1000,
                                    "api_key_monthly_call_credit": 1000000,
                                    "api_key_current_total_monthly_calls": 8
                                },
                                "account": null
                            },
                            "refused_responses": [
                                {
                                    "gecko_says": "(V3) To the Moon!"
                                }
                            ]
                        }
                    ]
                }
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.coingecko.com/reference/api-usage",
                    "https://docs.coingecko.com/openapi-specs/pro-api.json",
                    "https://docs.coingecko.com/openapi-specs/demo-api.json"
                ],
                "quote": "https://pro-api.coingecko.com/api/v3/key"
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.coingecko.com/reference/authentication",
                    "https://docs.coingecko.com/docs/setting-up-your-api-key",
                    "https://www.coingecko.com/en/api/pricing"
                ],
                "quote": "x-cg-pro-api-key"
            },
            "demo": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.coingecko.com/demo/reference/authentication"
                ],
                "quote": "x-cg-demo-api-key"
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.coingecko.com/ai-integration/mcp-server",
                    "https://mcp.pro-api.coingecko.com/.well-known/oauth-protected-resource"
                ],
                "quote": "https://mcp.api.coingecko.com/mcp"
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.coingecko.com/webhooks"
                ],
                "quote": "{timestamp}:{event_id}:{json_body}"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.coingecko_pro_owner_receipt",
                "detail": "The Pro usage endpoint returned 401 without a key. Its response documents a plan label, account-wide quota and usage, and per-key limits and usage. A successful check requires the plan field and exposes only status. A positive owner-authorized Pro receipt remains pending. The vendor documents a credit per successful API call and gives no `/key` exemption."
            },
            {
                "surface": "api",
                "needs": "api.coingecko_demo_protected_receipt_and_openapi_import",
                "detail": "The Demo key uses x-cg-demo-api-key at api.coingecko.com. Anonymous Demo-host ping returned 200, and the Demo OpenAPI omits /key. Both vendor OpenAPI files parsed as OpenAPI 3.0. A protected Demo-specific credential check and host OpenAPI imports remain unqualified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.coingecko_resource_match_and_tool_scope",
                "detail": "The keyless hosted server initialized anonymously and advertises SDK search and execution. The key-backed server returned 401 and advertises an OAuth resource without the /mcp path, so exact resource discovery does not qualify that route. Tool scope, key-backed consent, and credit behavior remain outside this credential check."
            },
            {
                "surface": "events",
                "needs": "events.coingecko_signed_delivery_and_receiver_lifecycle",
                "detail": "The paid webhook beta documents hex HMAC-SHA256 in x-cg-signature over x-cg-timestamp, x-cg-event-id, and the raw JSON body joined with colons. Setup is in the Developer Dashboard. The catalog has no verified CoinGecko delivery fixture. An owner delivery and removal receipt remains pending. Initial deliveries cost ten credits per event."
            }
        ]
    }
};
