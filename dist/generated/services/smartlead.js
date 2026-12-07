export default {
    "format": 1,
    "id": "smartlead",
    "name": "Smartlead",
    "surfaces": {
        "webhook": {
            "setup": "import",
            "secretPrefixes": [
                "whsec_"
            ]
        }
    },
    "reference": {
        "domain": "smartlead.ai",
        "categories": [
            "email",
            "marketing",
            "sales"
        ],
        "credentials": {
            "admin_api_key": {
                "type": "secret",
                "label": "Smartlead admin API key",
                "permissions": "Has full account API access, including actions that change campaigns or send mail. The account key check accepts main account keys. Client API keys have separate access and return 404 from that check.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Smartlead admin API key",
                        "secret": true,
                        "help": "An account owner or admin on an eligible plan can create a named key under Settings, API Key Management, Admin API Keys. Use a separate key for this connection."
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Smartlead MCP",
                "discover": "https://mcp.smartlead.ai/mcp",
                "registration": "dynamic",
                "token_url": "https://server.smartlead.ai/api/mcp-oauth/token",
                "permissions": "Authorizing creates a dedicated MCP API key in the approving account. Available tools can read outreach and inbox data, change campaigns, send mail, and spend credits. Delete that key in Smartlead to revoke the connection.",
                "client": {
                    "setup": [
                        "Use a paid Smartlead account and sign in to Smartlead to approve the connection.",
                        "Register a public OAuth client dynamically and use S256 PKCE with this connection's callback URL."
                    ]
                }
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Smartlead webhook signing secret",
                "permissions": "Verifies deliveries for one webhook. Smartlead signs each retry with the webhook's current secret.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook signing secret",
                        "secret": true,
                        "help": "Copy the signing secret including its whsec_ prefix from the webhook's Security tab."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://server.smartlead.ai/api/v1",
                "accepts": [
                    {
                        "credential": "admin_api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /users/get-by-api-key",
                    "expect": {
                        "success": true
                    },
                    "account": "{data.id}",
                    "response_fields": [
                        "data.id"
                    ]
                },
                "actions": [
                    {
                        "name": "get_campaign",
                        "request": "GET /campaigns/{campaign_id}",
                        "summary": "Read one campaign's status, sending schedule, tracking settings, sending limits, stop conditions, and AI configuration by numeric campaign ID.",
                        "response_media_type": "application/json",
                        "input": {
                            "campaign_id": {
                                "type": "integer",
                                "required": true,
                                "description": "Numeric ID of one Smartlead campaign the key can read."
                            }
                        }
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.smartlead.ai/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    },
                    {
                        "credential": "admin_api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            },
            "events": {
                "by_hand": true,
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "requires": "A saved webhook on an eligible Smartlead plan and permission to manage its security settings.",
                "setup": [
                    "Create an HTTPS JSON webhook with the desired events and this destination: {events_url}",
                    "Save the webhook. Edit it, open Security, select Signing secret, and click Enable signing.",
                    "Copy the generated secret, including whsec_. The payload may include lead contact information and message contents.",
                    "If you send a test delivery, use the saved URL so it is signed. Check the signed is_test field before taking any business action."
                ],
                "deliveries_repeat": true,
                "verify": {
                    "type": "standard_webhooks",
                    "tolerance_seconds": 300
                },
                "event_type": "{body.event_type}",
                "event_id": "{header.webhook-id}",
                "field_formats": {
                    "id": "opaque_id"
                },
                "examples": [
                    {
                        "name": "Smartlead EMAIL_SENT example signed with the documented Standard Webhooks SDK",
                        "source": "https://api.smartlead.ai/api-reference/webhooks/events.md",
                        "at": "2026-12-07T00:00:00Z",
                        "secret": "whsec_Zml4dHVyZS1vbmx5LXNtYXJ0bGVhZC13ZWJob29rLWtleQ==",
                        "headers": {
                            "webhook-id": "evt_smartlead_fixture",
                            "webhook-timestamp": "1796601600",
                            "webhook-signature": "v1,Q/6p1+qEJdT4OOxa5N5gPsHKq0RAqGE4zd/ITTFYhmc="
                        },
                        "body": "{\n  \"event_type\": \"EMAIL_SENT\",\n  \"from_email\": \"sender@yourcompany.com\",\n  \"to_email\": \"lead@example.com\",\n  \"to_name\": \"John Doe\",\n  \"time_sent\": \"2025-01-15T09:00:00Z\",\n  \"campaign_name\": \"Q1 Outreach\",\n  \"campaign_id\": 123,\n  \"sequence_number\": 1,\n  \"custom_subject\": \"Quick question about Acme Corp\",\n  \"custom_email_message\": \"<html>Email body content...</html>\",\n  \"message_id\": \"abc123def456\"\n}",
                        "expected": {
                            "proof": "signature",
                            "event": "EMAIL_SENT",
                            "id": "evt_smartlead_fixture",
                            "account": null
                        }
                    }
                ],
                "types": [
                    {
                        "type": "EMAIL_SENT",
                        "summary": "An email was sent to a lead."
                    },
                    {
                        "type": "FIRST_EMAIL_SENT",
                        "summary": "A lead was sent the first email in a sequence."
                    },
                    {
                        "type": "EMAIL_OPEN",
                        "summary": "An email open was detected."
                    },
                    {
                        "type": "EMAIL_LINK_CLICK",
                        "summary": "A recipient clicked a tracked email link."
                    },
                    {
                        "type": "EMAIL_REPLY",
                        "summary": "A lead replied to an email."
                    },
                    {
                        "type": "EMAIL_BOUNCE",
                        "summary": "An email bounced."
                    },
                    {
                        "type": "LEAD_UNSUBSCRIBED",
                        "summary": "A lead unsubscribed."
                    },
                    {
                        "type": "LEAD_CATEGORY_UPDATED",
                        "summary": "A lead's category changed."
                    },
                    {
                        "type": "CAMPAIGN_STATUS_CHANGED",
                        "summary": "A campaign's status changed."
                    },
                    {
                        "type": "MANUAL_STEP_REACHED",
                        "summary": "A lead reached a manual sequence step."
                    },
                    {
                        "type": "MANUAL_REPLY_SENT",
                        "summary": "A manual reply was sent."
                    },
                    {
                        "type": "UNTRACKED_REPLIES",
                        "summary": "An untracked reply was received by a user- or client-level webhook."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "quote": "Authorization: Bearer YOUR_API_KEY",
                "from": [
                    "https://api.smartlead.ai/authentication.md",
                    "https://helpcenter.smartlead.ai/en/articles/68-how-to-get-started-with-the-smartlead-api",
                    "https://www.smartlead.ai/faq/api-and-webhooks"
                ]
            },
            "api": {
                "read": "2026-12-07",
                "quote": "A client API key is not found here and returns 404.",
                "from": [
                    "https://api.smartlead.ai/api-reference/utilities/get-account-by-api-key.md",
                    "https://api.smartlead.ai/api-reference/campaigns/get-by-id.md",
                    "https://api.smartlead.ai/openapi/core.json",
                    "https://api.smartlead.ai/openapi.json"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "quote": "Clients are public (no client secret).",
                "from": [
                    "https://api.smartlead.ai/mcp/overview.md",
                    "https://api.smartlead.ai/mcp/setup.md",
                    "https://www.smartlead.ai/blog/smartlead-mcp-setup-guide"
                ]
            },
            "mcp_oauth": {
                "read": "2026-12-07",
                "quote": "https://server.smartlead.ai/api/mcp-oauth/register",
                "from": [
                    "https://mcp.smartlead.ai/.well-known/oauth-protected-resource/mcp",
                    "https://mcp.smartlead.ai/.well-known/oauth-authorization-server"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "quote": "The signed text is `{webhook-id}.{webhook-timestamp}.{raw request body}`.",
                "from": [
                    "https://api.smartlead.ai/api-reference/webhooks/signing-secret.md",
                    "https://api.smartlead.ai/api-reference/webhooks/events.md",
                    "https://helpcenter.smartlead.ai/en/articles/470-secure-your-smartlead-webhooks-with-signing-hmac",
                    "https://helpcenter.smartlead.ai/en/articles/403-how-to-test-a-smartlead-webhook-with-sample-payloads",
                    "https://helpcenter.smartlead.ai/en/articles/481-secure-your-smartlead-webhooks-with-jwt"
                ]
            },
            "events_registration": {
                "read": "2026-12-07",
                "from": [
                    "https://api.smartlead.ai/api-reference/webhooks/create.md",
                    "https://api.smartlead.ai/api-reference/campaigns/delete-webhook.md",
                    "https://api.smartlead.ai/guides/webhook-integration.md"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.smartlead_alternate_api_auth",
                "detail": "The public FAQ says header authentication is unavailable. The current core reference and a rejected placeholder bearer request confirm header handling on the core API. Smart Delivery still requires a query key. Client keys need a separate credential check."
            },
            {
                "surface": "api",
                "needs": "api.smartlead_scoped_openapi",
                "detail": "The vendor publishes a core-only OpenAPI document and a five-host document. Both cover write or sending operations. This entry exposes the credential check and named campaign read."
            },
            {
                "surface": "mcp",
                "needs": "mcp.smartlead_account_and_tools",
                "detail": "The public MCP challenge and resource and issuer identifiers match, with S256, public clients, and a dynamic registration URL. The vendor documents OAuth MCP for paid plans and reserves REST admin keys for Pro, Unlimited Smart, and Prime. Actual client registration, tenant consent, and authenticated tool calls remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.smartlead_live_and_jwt",
                "detail": "The Standard Webhooks fixture uses the vendor's example payload and its prescribed verifier with a synthetic key. A vendor-delivered signed sample and the alternative JWT verification mode remain unqualified."
            },
            {
                "surface": "events",
                "needs": "events.smartlead_registration",
                "detail": "Smartlead documents creation and campaign deletion separately from enabling, rotating, and disabling the signing secret. The two-step signed registration and teardown need a tenant test. The receiver supports manual setup."
            }
        ]
    }
};
