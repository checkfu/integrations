export default {
    "format": 1,
    "id": "exa",
    "name": "Exa",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "exa.ai",
        "categories": [
            "infrastructure"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Exa API key",
                "permissions": "Uses the authenticated Exa team's access and limits. The credential check reads Websets team metadata and concurrency limits. Searches, agent runs, monitors and Websets operations can incur usage charges.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Exa API key",
                        "secret": true,
                        "help": "Create the key for the intended Exa team in the API Dashboard."
                    }
                ]
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Exa Websets webhook secret",
                "permissions": "Used only to verify events signed for the Websets webhook.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "help": "Save the secret returned when creating this specific Websets webhook. Exa returns it only at creation."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.exa.ai",
                "url": "https://exa.ai/docs/websets/api/teams/get-team-info.md",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-Api-Key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /websets/v0/teams/me",
                    "expect": {
                        "object": "team"
                    },
                    "account": "{id}",
                    "response_fields": [
                        "id",
                        "name"
                    ]
                },
                "actions": [
                    {
                        "name": "get_websets_team",
                        "request": "GET /websets/v0/teams/me",
                        "summary": "Read the authenticated team's identity, current Websets concurrency usage, and limits.",
                        "response_media_type": "application/json"
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.exa.ai/mcp"
            },
            "events": {
                "by_hand": true,
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "requires": "Websets API access to the sending team and permission to create its webhook.",
                "setup": [
                    "Create a Websets webhook with the desired event and the final HTTPS endpoint: {events_url}",
                    "Save the returned signing secret. Exa treats redirected deliveries as failures."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "Exa-Signature",
                    "header_format": "t={timestamp},v1={signature}",
                    "signed_content": "{timestamp}.{body}",
                    "timestamp": {
                        "unit": "s",
                        "tolerance_seconds": 300
                    }
                },
                "examples": [
                    {
                        "name": "Exa Websets signature guide's local test",
                        "source": "https://exa.ai/docs/websets/api/webhooks/verifying-signatures.md",
                        "at": "2009-02-13T23:31:30.000Z",
                        "secret": "your_webhook_secret",
                        "headers": {
                            "Exa-Signature": "t=1234567890,v1=4e910dcb5177dfb449d673943d842ac346fb8dc496fdfeb28bd2ef72b432e6d5"
                        },
                        "body": "{\"type\":\"webset.created\",\"data\":{\"id\":\"ws_test\"}}",
                        "expected": {
                            "proof": "signature",
                            "event": "webset.created",
                            "id": null,
                            "account": null
                        }
                    }
                ],
                "event_type": "{body.type}",
                "event_id": "{body.id}",
                "occurred_at": {
                    "value": "{body.createdAt}",
                    "unit": "iso"
                },
                "types": [
                    {
                        "type": "webset.created",
                        "summary": "A Webset was created."
                    },
                    {
                        "type": "webset.idle",
                        "summary": "A Webset has no running operations."
                    },
                    {
                        "type": "webset.search.completed",
                        "summary": "A Webset search finished finding items."
                    }
                ]
            }
        },
        "sources": {
            "availability": {
                "read": "2026-12-07",
                "from": [
                    "https://exa.ai/",
                    "https://status.exa.ai/",
                    "https://exa.ai/pricing"
                ]
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://exa.ai/docs/websets/api/teams/get-team-info.md",
                    "https://exa.ai/docs/reference/search",
                    "https://exa.ai/auth.md"
                ],
                "quote": "Unique identifier for the team."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://exa.ai/docs/get-started/exa-mcp.md",
                    "https://exa.ai/mcp",
                    "https://github.com/exa-labs/exa-mcp-server"
                ],
                "quote": "web_fetch_exa"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://exa.ai/docs/websets/api/webhooks/verifying-signatures.md",
                    "https://exa.ai/docs/websets/api/events/types.md",
                    "https://exa.ai/docs/websets/api/webhooks/create-a-webhook.md",
                    "https://exa.ai/docs/websets/api/webhooks/delete-a-webhook.md"
                ],
                "quote": "Create the signed payload by concatenating the timestamp, a period, and the raw request body"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.exa_authenticated_team_receipt",
                "detail": "The fixed Websets team request returned 401 without a key. A successful receipt for an owner key remains unverified. The check reads team and concurrency metadata."
            },
            {
                "surface": "mcp",
                "needs": "mcp.exa_authenticated_access",
                "detail": "Anonymous initialize and tools/list returned 200 for the hosted URL and listed exactly the search and fetch tools. Keyless usage is rate-limited. Header-key, OAuth and enterprise identity flows, and the billable Agent tools remain separate."
            },
            {
                "surface": "events",
                "needs": "events.exa_owner_registration",
                "detail": "The Websets signature guide provides the signing test. A live owner registration, delivery, removal, and a separate Exa Monitors event proof remain unverified."
            }
        ]
    }
};
