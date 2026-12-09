export default {
    "format": 1,
    "id": "tailscale",
    "name": "Tailscale",
    "reference": {
        "domain": "tailscale.com",
        "categories": [
            "infrastructure"
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Tailscale API access token",
                "permissions": "The request reads global DNS nameservers for the token's own tailnet. Use a scoped token with dns:read.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "Paste a valid access token issued for the tailnet whose DNS settings you want to read."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://tailscale.com/api#tag/dns",
                "base_url": "https://api.tailscale.com/api/v2",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "access_token",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.tailscale.com/api/v2/tailnet/-/dns/nameservers"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "dns": []
                                },
                                "account": null
                            },
                            "action": "list_nameservers"
                        }
                    ],
                    "request": "GET /tailnet/-/dns/nameservers",
                    "response_fields": [
                        "dns"
                    ]
                },
                "actions": [
                    {
                        "name": "list_nameservers",
                        "request": "GET /tailnet/-/dns/nameservers",
                        "response_media_type": "application/json",
                        "summary": "Read global DNS nameservers in the token's tailnet."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://tailscale.com/docs/reference/trust-credentials",
                    "https://tailscale.com/docs/features/oauth-clients",
                    "https://github.com/tailscale/tailscale-client-go-v2/blob/9412c90d30928a9d496f3b30a1dde0d67913b3e9/dns.go"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://tailscale.com/docs/features/webhooks",
                    "https://github.com/tailscale/tailscale/blob/main/docs/webhooks/example.go"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.tailscale_owner_dns_receipt",
                "detail": "Check a scoped credential in a controlled tailnet and verify the empty DNS response where no nameservers are configured."
            },
            {
                "surface": "events",
                "needs": "events.tailscale_delivery_identity",
                "detail": "Establish stable replay identity for members of a signed event batch and verify an owner-authorized lifecycle."
            }
        ]
    }
};
