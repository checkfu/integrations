export default {
    "format": 1,
    "id": "loops",
    "name": "Loops",
    "surfaces": {
        "webhook": {
            "setup": "import",
            "secretPrefixes": [
                "whsec_"
            ]
        }
    },
    "reference": {
        "domain": "loops.so",
        "categories": [
            "email",
            "marketing"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Loops API key",
                "permissions": "The key belongs to one team and can manage contacts and workflows or send email through other API endpoints. The check reads the key's team name and the named action reads workflow summaries.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Open Settings, then API in the intended Loops team. Generate and copy the key when it is displayed."
                    }
                ]
            },
            "signing_secret": {
                "type": "secret",
                "label": "Loops webhook signing secret",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "help": "Copy the secret from Settings, then Webhooks, in the intended Loops team."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://app.loops.so/api/v1",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /api-key",
                    "expect": {
                        "success": true
                    },
                    "response_fields": [
                        "teamName"
                    ]
                },
                "actions": [
                    {
                        "name": "list_workflow_summaries",
                        "request": "GET /workflows?perPage=10",
                        "summary": "Read the first page of up to ten workflow summaries, including IDs, dashboard URLs, names, group IDs, timestamps, and pagination metadata."
                    }
                ]
            },
            "events": {
                "by_hand": true,
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "requires": "Access to Settings and Webhooks in the intended Loops team. Each account supports one endpoint.",
                "setup": [
                    "In Settings, then Webhooks, enter this receiver URL: {events_url}",
                    "Enable the desired events and copy the signing secret shown there. Loops keeps the previous secret valid for 24 hours after rotation.",
                    "Send a test from Webhooks settings to check delivery. The signed testing.testEvent payload is for receiver setup."
                ],
                "deliveries_repeat": true,
                "verify": {
                    "type": "standard_webhooks",
                    "tolerance_seconds": 300
                },
                "event_id": "{header.webhook-id}",
                "event_type": "{body.eventName}",
                "field_formats": {
                    "id": "opaque_id"
                },
                "occurred_at": {
                    "value": "{body.eventTime}",
                    "unit": "s"
                },
                "examples": [
                    {
                        "name": "Documented Loops test event signed using its JavaScript SDK test signer",
                        "source": "https://loops.so/docs/webhooks.md#testing-testevent",
                        "at": "2024-12-17T08:58:38Z",
                        "secret": "whsec_Zml4dHVyZS1vbmx5LWxvb3BzLXdlYmhvb2sta2V5LTE=",
                        "headers": {
                            "webhook-id": "msg_test_123",
                            "webhook-timestamp": "1734425918",
                            "webhook-signature": "v1,MJIdq2d1pwZgnPdBtdVQH1QNjaElS1pDEZbpiQG5c08="
                        },
                        "body": "{\n  \"eventName\": \"testing.testEvent\",\n  \"eventTime\": 1734425918,\n  \"message\": \"test\",\n  \"webhookSchemaVersion\": \"1.0.0\"\n}",
                        "expected": {
                            "proof": "signature",
                            "id": "msg_test_123",
                            "event": "testing.testEvent",
                            "account": null
                        }
                    }
                ],
                "types": [
                    {
                        "type": "contact.created",
                        "summary": "A contact was created in the audience."
                    },
                    {
                        "type": "contact.unsubscribed",
                        "summary": "A contact unsubscribed from marketing emails."
                    },
                    {
                        "type": "contact.deleted",
                        "summary": "A contact was deleted from the audience."
                    },
                    {
                        "type": "contact.mailingList.subscribed",
                        "summary": "A contact subscribed to a mailing list."
                    },
                    {
                        "type": "contact.mailingList.unsubscribed",
                        "summary": "A contact unsubscribed from a mailing list."
                    },
                    {
                        "type": "campaign.email.sent",
                        "summary": "A campaign email was sent."
                    },
                    {
                        "type": "loop.email.sent",
                        "summary": "A workflow email was sent."
                    },
                    {
                        "type": "transactional.email.sent",
                        "summary": "A transactional email was sent."
                    },
                    {
                        "type": "email.delivered",
                        "summary": "An email was delivered."
                    },
                    {
                        "type": "email.softBounced",
                        "summary": "An email temporarily failed to deliver."
                    },
                    {
                        "type": "email.hardBounced",
                        "summary": "An email permanently failed to deliver."
                    },
                    {
                        "type": "email.opened",
                        "summary": "An email was opened."
                    },
                    {
                        "type": "email.clicked",
                        "summary": "A recipient clicked a tracked email link."
                    },
                    {
                        "type": "email.unsubscribed",
                        "summary": "A recipient unsubscribed from an email."
                    },
                    {
                        "type": "email.resubscribed",
                        "summary": "A recipient resubscribed after previously unsubscribing."
                    },
                    {
                        "type": "email.spamReported",
                        "summary": "A recipient reported an email as spam."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://loops.so/docs/api-reference/intro.md",
                    "https://loops.so/resources/migrate-customerio-to-loops"
                ],
                "quote": "Include your API key as a Bearer token in the `Authorization` header on each request."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://loops.so/docs/api-reference/api-key.md",
                    "https://loops.so/docs/api-reference/list-workflows.md",
                    "https://app.loops.so/openapi.json"
                ],
                "quote": "The name of the team the API key belongs to."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://loops.so/docs/mcp-server.md",
                    "https://loops.so/agents/mcp",
                    "https://mcp.loops.so/.well-known/oauth-protected-resource",
                    "https://app.loops.so/.well-known/oauth-authorization-server"
                ],
                "quote": "The Loops MCP server identifies clients using Client ID Metadata Documents (CIMD)."
            },
            "mcp_token": {
                "read": "2026-12-07",
                "from": [
                    "https://app.loops.so/.well-known/oauth-authorization-server"
                ],
                "quote": "https://app.loops.so/oauth/token"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://loops.so/docs/webhooks.md",
                    "https://raw.githubusercontent.com/Loops-so/loops-go/967b70d3305f08fe009996de8f1cca31578ad144/webhooks_test.go"
                ],
                "quote": "Missing webhook-id, webhook-timestamp, or webhook-signature header"
            },
            "event_signing": {
                "read": "2026-12-07",
                "from": [
                    "https://loops.so/docs/webhooks.md",
                    "https://raw.githubusercontent.com/Loops-so/loops-js/733878d77a57184054a25f71cff97d059cb9876c/src/__tests__/verifyWebhook.test.ts"
                ],
                "quote": ".update(`${id}.${timestamp}.${rawBody}`)"
            },
            "event_algorithm": {
                "read": "2026-12-07",
                "from": [
                    "https://loops.so/docs/webhooks.md"
                ],
                "quote": ".createHmac('sha256', key)"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.loops_owner_key_receipt",
                "detail": "Both named API routes return 401 without a key. The test route reports the team's display name and no stable team identifier, so the credential receipt carries no account identity. Success with an owner-issued team key remains unverified."
            },
            {
                "surface": "api",
                "needs": "api.loops_safe_document_projection",
                "detail": "Loops publishes OpenAPI 3.1 with workflow changes and mail sends. The catalog exposes only a fixed summary page with the smallest documented size of ten. The named read does not return workflow nodes, content, or recipients."
            },
            {
                "surface": "mcp",
                "needs": "mcp.loops_cimd_and_owner_tool_scope",
                "detail": "Anonymous initialization at https://mcp.loops.so returned 401 with matching resource metadata. The issuer advertises S256 and CIMD without dynamic registration. Generic clients need CIMD support or prior vendor registration. Browser consent grants team access and the server separates reads from live changes and sending tools. An authorized read under a restricted grant remains unverified."
            },
            {
                "surface": "events",
                "needs": "events.loops_owner_delivery_and_registration",
                "detail": "The official JavaScript SDK's test signer reproduces the signature for the documented example using a local 32-byte key. The verifier requires a prefixed key with 24 to 64 decoded bytes. Payloads can include contact and email metadata, with no documented signed team identity. The account's single endpoint is managed in the dashboard. A registration API and live owner-authorized test delivery remain unverified."
            }
        ]
    }
};
