declare const _default: {
    readonly format: 1;
    readonly id: "smartlead";
    readonly name: "Smartlead";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
            readonly secretPrefixes: readonly ["whsec_"];
        };
    };
    readonly reference: {
        readonly domain: "smartlead.ai";
        readonly categories: readonly ["email", "marketing", "sales"];
        readonly credentials: {
            readonly admin_api_key: {
                readonly type: "secret";
                readonly label: "Smartlead admin API key";
                readonly permissions: "Has full account API access, including actions that change campaigns or send mail. The account key check accepts main account keys. Client API keys have separate access and return 404 from that check.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Smartlead admin API key";
                    readonly secret: true;
                    readonly help: "An account owner or admin on an eligible plan can create a named key under Settings, API Key Management, Admin API Keys. Use a separate key for this connection.";
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Smartlead MCP";
                readonly discover: "https://mcp.smartlead.ai/mcp";
                readonly registration: "dynamic";
                readonly token_url: "https://server.smartlead.ai/api/mcp-oauth/token";
                readonly permissions: "Authorizing creates a dedicated MCP API key in the approving account. Available tools can read outreach and inbox data, change campaigns, send mail, and spend credits. Delete that key in Smartlead to revoke the connection.";
                readonly client: {
                    readonly setup: readonly ["Use a paid Smartlead account and sign in to Smartlead to approve the connection.", "Register a public OAuth client dynamically and use S256 PKCE with this connection's callback URL."];
                };
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Smartlead webhook signing secret";
                readonly permissions: "Verifies deliveries for one webhook. Smartlead signs each retry with the webhook's current secret.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook signing secret";
                    readonly secret: true;
                    readonly help: "Copy the signing secret including its whsec_ prefix from the webhook's Security tab.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://server.smartlead.ai/api/v1";
                readonly accepts: readonly [{
                    readonly credential: "admin_api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /users/get-by-api-key";
                    readonly expect: {
                        readonly success: true;
                    };
                    readonly account: "{data.id}";
                    readonly response_fields: readonly ["data.id"];
                };
                readonly actions: readonly [{
                    readonly name: "get_campaign";
                    readonly request: "GET /campaigns/{campaign_id}";
                    readonly summary: "Read one campaign's status, sending schedule, tracking settings, sending limits, stop conditions, and AI configuration by numeric campaign ID.";
                    readonly response_media_type: "application/json";
                    readonly input: {
                        readonly campaign_id: {
                            readonly type: "integer";
                            readonly required: true;
                            readonly description: "Numeric ID of one Smartlead campaign the key can read.";
                        };
                    };
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.smartlead.ai/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }, {
                    readonly credential: "admin_api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly events: {
                readonly by_hand: true;
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly requires: "A saved webhook on an eligible Smartlead plan and permission to manage its security settings.";
                readonly setup: readonly ["Create an HTTPS JSON webhook with the desired events and this destination: {events_url}", "Save the webhook. Edit it, open Security, select Signing secret, and click Enable signing.", "Copy the generated secret, including whsec_. The payload may include lead contact information and message contents.", "If you send a test delivery, use the saved URL so it is signed. Check the signed is_test field before taking any business action."];
                readonly deliveries_repeat: true;
                readonly verify: {
                    readonly type: "standard_webhooks";
                    readonly tolerance_seconds: 300;
                };
                readonly event_type: "{body.event_type}";
                readonly event_id: "{header.webhook-id}";
                readonly field_formats: {
                    readonly id: "opaque_id";
                };
                readonly examples: readonly [{
                    readonly name: "Smartlead EMAIL_SENT example signed with the documented Standard Webhooks SDK";
                    readonly source: "https://api.smartlead.ai/api-reference/webhooks/events.md";
                    readonly at: "2026-12-07T00:00:00Z";
                    readonly secret: "whsec_Zml4dHVyZS1vbmx5LXNtYXJ0bGVhZC13ZWJob29rLWtleQ==";
                    readonly headers: {
                        readonly "webhook-id": "evt_smartlead_fixture";
                        readonly "webhook-timestamp": "1796601600";
                        readonly "webhook-signature": "v1,Q/6p1+qEJdT4OOxa5N5gPsHKq0RAqGE4zd/ITTFYhmc=";
                    };
                    readonly body: "{\n  \"event_type\": \"EMAIL_SENT\",\n  \"from_email\": \"sender@yourcompany.com\",\n  \"to_email\": \"lead@example.com\",\n  \"to_name\": \"John Doe\",\n  \"time_sent\": \"2025-01-15T09:00:00Z\",\n  \"campaign_name\": \"Q1 Outreach\",\n  \"campaign_id\": 123,\n  \"sequence_number\": 1,\n  \"custom_subject\": \"Quick question about Acme Corp\",\n  \"custom_email_message\": \"<html>Email body content...</html>\",\n  \"message_id\": \"abc123def456\"\n}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "EMAIL_SENT";
                        readonly id: "evt_smartlead_fixture";
                        readonly account: null;
                    };
                }];
                readonly types: readonly [{
                    readonly type: "EMAIL_SENT";
                    readonly summary: "An email was sent to a lead.";
                }, {
                    readonly type: "FIRST_EMAIL_SENT";
                    readonly summary: "A lead was sent the first email in a sequence.";
                }, {
                    readonly type: "EMAIL_OPEN";
                    readonly summary: "An email open was detected.";
                }, {
                    readonly type: "EMAIL_LINK_CLICK";
                    readonly summary: "A recipient clicked a tracked email link.";
                }, {
                    readonly type: "EMAIL_REPLY";
                    readonly summary: "A lead replied to an email.";
                }, {
                    readonly type: "EMAIL_BOUNCE";
                    readonly summary: "An email bounced.";
                }, {
                    readonly type: "LEAD_UNSUBSCRIBED";
                    readonly summary: "A lead unsubscribed.";
                }, {
                    readonly type: "LEAD_CATEGORY_UPDATED";
                    readonly summary: "A lead's category changed.";
                }, {
                    readonly type: "CAMPAIGN_STATUS_CHANGED";
                    readonly summary: "A campaign's status changed.";
                }, {
                    readonly type: "MANUAL_STEP_REACHED";
                    readonly summary: "A lead reached a manual sequence step.";
                }, {
                    readonly type: "MANUAL_REPLY_SENT";
                    readonly summary: "A manual reply was sent.";
                }, {
                    readonly type: "UNTRACKED_REPLIES";
                    readonly summary: "An untracked reply was received by a user- or client-level webhook.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly quote: "Authorization: Bearer YOUR_API_KEY";
                readonly from: readonly ["https://api.smartlead.ai/authentication.md", "https://helpcenter.smartlead.ai/en/articles/68-how-to-get-started-with-the-smartlead-api", "https://www.smartlead.ai/faq/api-and-webhooks"];
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly quote: "A client API key is not found here and returns 404.";
                readonly from: readonly ["https://api.smartlead.ai/api-reference/utilities/get-account-by-api-key.md", "https://api.smartlead.ai/api-reference/campaigns/get-by-id.md", "https://api.smartlead.ai/openapi/core.json", "https://api.smartlead.ai/openapi.json"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly quote: "Clients are public (no client secret).";
                readonly from: readonly ["https://api.smartlead.ai/mcp/overview.md", "https://api.smartlead.ai/mcp/setup.md", "https://www.smartlead.ai/blog/smartlead-mcp-setup-guide"];
            };
            readonly mcp_oauth: {
                readonly read: "2026-12-07";
                readonly quote: "https://server.smartlead.ai/api/mcp-oauth/register";
                readonly from: readonly ["https://mcp.smartlead.ai/.well-known/oauth-protected-resource/mcp", "https://mcp.smartlead.ai/.well-known/oauth-authorization-server"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly quote: "The signed text is `{webhook-id}.{webhook-timestamp}.{raw request body}`.";
                readonly from: readonly ["https://api.smartlead.ai/api-reference/webhooks/signing-secret.md", "https://api.smartlead.ai/api-reference/webhooks/events.md", "https://helpcenter.smartlead.ai/en/articles/470-secure-your-smartlead-webhooks-with-signing-hmac", "https://helpcenter.smartlead.ai/en/articles/403-how-to-test-a-smartlead-webhook-with-sample-payloads", "https://helpcenter.smartlead.ai/en/articles/481-secure-your-smartlead-webhooks-with-jwt"];
            };
            readonly events_registration: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://api.smartlead.ai/api-reference/webhooks/create.md", "https://api.smartlead.ai/api-reference/campaigns/delete-webhook.md", "https://api.smartlead.ai/guides/webhook-integration.md"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.smartlead_alternate_api_auth";
            readonly detail: "The public FAQ says header authentication is unavailable. The current core reference and a rejected placeholder bearer request confirm header handling on the core API. Smart Delivery still requires a query key. Client keys need a separate credential check.";
        }, {
            readonly surface: "api";
            readonly needs: "api.smartlead_scoped_openapi";
            readonly detail: "The vendor publishes a core-only OpenAPI document and a five-host document. Both cover write or sending operations. This entry exposes the credential check and named campaign read.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.smartlead_account_and_tools";
            readonly detail: "The public MCP challenge and resource and issuer identifiers match, with S256, public clients, and a dynamic registration URL. The vendor documents OAuth MCP for paid plans and reserves REST admin keys for Pro, Unlimited Smart, and Prime. Actual client registration, tenant consent, and authenticated tool calls remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.smartlead_live_and_jwt";
            readonly detail: "The Standard Webhooks fixture uses the vendor's example payload and its prescribed verifier with a synthetic key. A vendor-delivered signed sample and the alternative JWT verification mode remain unqualified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.smartlead_registration";
            readonly detail: "Smartlead documents creation and campaign deletion separately from enabling, rotating, and disabling the signing secret. The two-step signed registration and teardown need a tenant test. The receiver supports manual setup.";
        }];
    };
};
export default _default;
