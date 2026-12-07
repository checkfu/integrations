declare const _default: {
    readonly format: 1;
    readonly id: "loops";
    readonly name: "Loops";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
            readonly secretPrefixes: readonly ["whsec_"];
        };
    };
    readonly reference: {
        readonly domain: "loops.so";
        readonly categories: readonly ["email", "marketing"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Loops API key";
                readonly permissions: "The key belongs to one team and can manage contacts and workflows or send email through other API endpoints. The check reads the key's team name and the named action reads workflow summaries.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Open Settings, then API in the intended Loops team. Generate and copy the key when it is displayed.";
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Loops webhook signing secret";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly help: "Copy the secret from Settings, then Webhooks, in the intended Loops team.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://app.loops.so/api/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api-key";
                    readonly expect: {
                        readonly success: true;
                    };
                    readonly response_fields: readonly ["teamName"];
                };
                readonly actions: readonly [{
                    readonly name: "list_workflow_summaries";
                    readonly request: "GET /workflows?perPage=10";
                    readonly summary: "Read the first page of up to ten workflow summaries, including IDs, dashboard URLs, names, group IDs, timestamps, and pagination metadata.";
                }];
            };
            readonly events: {
                readonly by_hand: true;
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly requires: "Access to Settings and Webhooks in the intended Loops team. Each account supports one endpoint.";
                readonly setup: readonly ["In Settings, then Webhooks, enter this receiver URL: {events_url}", "Enable the desired events and copy the signing secret shown there. Loops keeps the previous secret valid for 24 hours after rotation.", "Send a test from Webhooks settings to check delivery. The signed testing.testEvent payload is for receiver setup."];
                readonly deliveries_repeat: true;
                readonly verify: {
                    readonly type: "standard_webhooks";
                    readonly tolerance_seconds: 300;
                };
                readonly event_id: "{header.webhook-id}";
                readonly event_type: "{body.eventName}";
                readonly field_formats: {
                    readonly id: "opaque_id";
                };
                readonly occurred_at: {
                    readonly value: "{body.eventTime}";
                    readonly unit: "s";
                };
                readonly examples: readonly [{
                    readonly name: "Documented Loops test event signed using its JavaScript SDK test signer";
                    readonly source: "https://loops.so/docs/webhooks.md#testing-testevent";
                    readonly at: "2024-12-17T08:58:38Z";
                    readonly secret: "whsec_Zml4dHVyZS1vbmx5LWxvb3BzLXdlYmhvb2sta2V5LTE=";
                    readonly headers: {
                        readonly "webhook-id": "msg_test_123";
                        readonly "webhook-timestamp": "1734425918";
                        readonly "webhook-signature": "v1,MJIdq2d1pwZgnPdBtdVQH1QNjaElS1pDEZbpiQG5c08=";
                    };
                    readonly body: "{\n  \"eventName\": \"testing.testEvent\",\n  \"eventTime\": 1734425918,\n  \"message\": \"test\",\n  \"webhookSchemaVersion\": \"1.0.0\"\n}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly id: "msg_test_123";
                        readonly event: "testing.testEvent";
                        readonly account: null;
                    };
                }];
                readonly types: readonly [{
                    readonly type: "contact.created";
                    readonly summary: "A contact was created in the audience.";
                }, {
                    readonly type: "contact.unsubscribed";
                    readonly summary: "A contact unsubscribed from marketing emails.";
                }, {
                    readonly type: "contact.deleted";
                    readonly summary: "A contact was deleted from the audience.";
                }, {
                    readonly type: "contact.mailingList.subscribed";
                    readonly summary: "A contact subscribed to a mailing list.";
                }, {
                    readonly type: "contact.mailingList.unsubscribed";
                    readonly summary: "A contact unsubscribed from a mailing list.";
                }, {
                    readonly type: "campaign.email.sent";
                    readonly summary: "A campaign email was sent.";
                }, {
                    readonly type: "loop.email.sent";
                    readonly summary: "A workflow email was sent.";
                }, {
                    readonly type: "transactional.email.sent";
                    readonly summary: "A transactional email was sent.";
                }, {
                    readonly type: "email.delivered";
                    readonly summary: "An email was delivered.";
                }, {
                    readonly type: "email.softBounced";
                    readonly summary: "An email temporarily failed to deliver.";
                }, {
                    readonly type: "email.hardBounced";
                    readonly summary: "An email permanently failed to deliver.";
                }, {
                    readonly type: "email.opened";
                    readonly summary: "An email was opened.";
                }, {
                    readonly type: "email.clicked";
                    readonly summary: "A recipient clicked a tracked email link.";
                }, {
                    readonly type: "email.unsubscribed";
                    readonly summary: "A recipient unsubscribed from an email.";
                }, {
                    readonly type: "email.resubscribed";
                    readonly summary: "A recipient resubscribed after previously unsubscribing.";
                }, {
                    readonly type: "email.spamReported";
                    readonly summary: "A recipient reported an email as spam.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://loops.so/docs/api-reference/intro.md", "https://loops.so/resources/migrate-customerio-to-loops"];
                readonly quote: "Include your API key as a Bearer token in the `Authorization` header on each request.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://loops.so/docs/api-reference/api-key.md", "https://loops.so/docs/api-reference/list-workflows.md", "https://app.loops.so/openapi.json"];
                readonly quote: "The name of the team the API key belongs to.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://loops.so/docs/mcp-server.md", "https://loops.so/agents/mcp", "https://mcp.loops.so/.well-known/oauth-protected-resource", "https://app.loops.so/.well-known/oauth-authorization-server"];
                readonly quote: "The Loops MCP server identifies clients using Client ID Metadata Documents (CIMD).";
            };
            readonly mcp_token: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://app.loops.so/.well-known/oauth-authorization-server"];
                readonly quote: "https://app.loops.so/oauth/token";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://loops.so/docs/webhooks.md", "https://raw.githubusercontent.com/Loops-so/loops-go/967b70d3305f08fe009996de8f1cca31578ad144/webhooks_test.go"];
                readonly quote: "Missing webhook-id, webhook-timestamp, or webhook-signature header";
            };
            readonly event_signing: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://loops.so/docs/webhooks.md", "https://raw.githubusercontent.com/Loops-so/loops-js/733878d77a57184054a25f71cff97d059cb9876c/src/__tests__/verifyWebhook.test.ts"];
                readonly quote: ".update(`${id}.${timestamp}.${rawBody}`)";
            };
            readonly event_algorithm: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://loops.so/docs/webhooks.md"];
                readonly quote: ".createHmac('sha256', key)";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.loops_owner_key_receipt";
            readonly detail: "Both named API routes return 401 without a key. The test route reports the team's display name and no stable team identifier, so the credential receipt carries no account identity. Success with an owner-issued team key remains unverified.";
        }, {
            readonly surface: "api";
            readonly needs: "api.loops_safe_document_projection";
            readonly detail: "Loops publishes OpenAPI 3.1 with workflow changes and mail sends. The catalog exposes only a fixed summary page with the smallest documented size of ten. The named read does not return workflow nodes, content, or recipients.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.loops_cimd_and_owner_tool_scope";
            readonly detail: "Anonymous initialization at https://mcp.loops.so returned 401 with matching resource metadata. The issuer advertises S256 and CIMD without dynamic registration. Generic clients need CIMD support or prior vendor registration. Browser consent grants team access and the server separates reads from live changes and sending tools. An authorized read under a restricted grant remains unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.loops_owner_delivery_and_registration";
            readonly detail: "The official JavaScript SDK's test signer reproduces the signature for the documented example using a local 32-byte key. The verifier requires a prefixed key with 24 to 64 decoded bytes. Payloads can include contact and email metadata, with no documented signed team identity. The account's single endpoint is managed in the dashboard. A registration API and live owner-authorized test delivery remain unverified.";
        }];
    };
};
export default _default;
