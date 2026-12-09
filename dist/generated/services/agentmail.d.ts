declare const _default: {
    readonly format: 1;
    readonly id: "agentmail";
    readonly name: "AgentMail";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
            readonly secretPrefixes: readonly ["whsec_"];
        };
    };
    readonly reference: {
        readonly domain: "agentmail.to";
        readonly categories: readonly ["email"];
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "AgentMail API region";
            readonly help: "Choose the region that issued your API key. AgentMail offers the EU region on its Enterprise plan. Use https://api.agentmail.eu/v0 with an EU key.";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "United States";
                readonly hosts: {
                    readonly api: "api.agentmail.to";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "eu";
                readonly label: "European Union";
                readonly hosts: {
                    readonly api: "api.agentmail.eu";
                };
                readonly surfaces: readonly ["api"];
            }];
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "AgentMail API key";
                readonly permissions: "Use an organization-scoped API key with permission to read organization metadata and the required inbox. The inbox action reads one inbox record.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create an organization-scoped key from API Keys in the AgentMail Console.";
                }];
            };
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to AgentMail";
                readonly discover: "https://mcp.agentmail.to/mcp";
                readonly registration: "dynamic";
                readonly permissions: "OAuth uses your console identity and asks you to select an organization if you belong to several. Review the selected organization and the read and write tools granted to the client.";
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "AgentMail webhook signing secret";
                readonly permissions: "Verifies callbacks for the configured webhook subscription.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly help: "Copy the whsec_ signing secret from the AgentMail webhook details.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{region.api}/v0";
                readonly url: "https://docs.agentmail.to/api-reference/organizations/get";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /organizations";
                    readonly account: "{organization_id}";
                    readonly response_fields: readonly ["inbox_count", "domain_count"];
                };
                readonly actions: readonly [{
                    readonly name: "get_inbox";
                    readonly request: "GET /inboxes/{inbox_id}";
                    readonly summary: "Read one AgentMail inbox record by ID without fetching its messages.";
                    readonly input: {
                        readonly inbox_id: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "AgentMail inbox ID, such as the address shown in the console.";
                        };
                    };
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.agentmail.to/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_login";
                }, {
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "x-api-key";
                        readonly value: "{token}";
                    };
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly setup: readonly ["In the AgentMail Console, select the webhook in its organization or inbox.", "Use this callback URL: {events_url}", "Choose the events and copy the webhook signing secret."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "svix-signature";
                    readonly header_format: "v1,{signature}";
                    readonly header_separator: " ";
                    readonly signing_id: "{header.svix-id}";
                    readonly signed_content: "{header.svix-id}.{header.svix-timestamp}.{body}";
                    readonly secret: {
                        readonly strip_prefix: "whsec_";
                        readonly decode: "base64";
                    };
                    readonly timestamp: {
                        readonly value: "{header.svix-timestamp}";
                        readonly unit: "s";
                        readonly tolerance_seconds: 300;
                    };
                };
                readonly event_type: "{body.event_type}";
                readonly event_id: "{body.event_id}";
                readonly field_formats: {
                    readonly id: "opaque_id";
                };
                readonly subscribe: {
                    readonly credential: "api_key";
                    readonly request: "POST /webhooks";
                    readonly require_events: true;
                    readonly body: {
                        readonly url: "{events_url}";
                        readonly event_types: "{types}";
                    };
                    readonly secret: {
                        readonly from_response: "{secret}";
                    };
                    readonly expect: {
                        readonly enabled: true;
                    };
                    readonly id: "{webhook_id}";
                    readonly unsubscribe: "DELETE /webhooks/{subscription_id}";
                    readonly response_example: {
                        readonly source: "https://docs.agentmail.to/api-reference/webhooks/create.md";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["message.received", "message.sent"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.agentmail.eu/v0/webhooks";
                            readonly settings: {
                                readonly region: "eu";
                            };
                            readonly headers: {
                                readonly "Content-Type": "application/json";
                            };
                            readonly body: {
                                readonly url: "https://example.com/webhooks";
                                readonly event_types: readonly ["message.received", "message.sent"];
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.agentmail.eu/v0/webhooks/webhook_id";
                        };
                        readonly body: {
                            readonly webhook_id: "webhook_id";
                            readonly url: "url";
                            readonly secret: "secret";
                            readonly enabled: true;
                            readonly updated_at: "2024-01-15T09:30:00Z";
                            readonly created_at: "2024-01-15T09:30:00Z";
                            readonly event_types: readonly ["message.received", "message.received"];
                            readonly pod_ids: readonly ["pod_ids", "pod_ids"];
                            readonly inbox_ids: readonly ["inbox_ids", "inbox_ids"];
                            readonly pod_id: "pod_id";
                            readonly inbox_id: "inbox_id";
                            readonly client_id: "client_id";
                        };
                    };
                };
                readonly types: readonly [{
                    readonly type: "message.received";
                    readonly summary: "New inbound message.";
                }, {
                    readonly type: "message.sent";
                    readonly summary: "Outbound message accepted for sending.";
                }, {
                    readonly type: "message.delivered";
                    readonly summary: "Outbound email reported as delivered.";
                }, {
                    readonly type: "message.bounced";
                    readonly summary: "Outbound email bounced.";
                }, {
                    readonly type: "message.complained";
                    readonly summary: "Recipient reported an email as spam.";
                }, {
                    readonly type: "message.rejected";
                    readonly summary: "Outbound email was rejected.";
                }, {
                    readonly type: "message.opened";
                    readonly summary: "Recipient opened an email that has open tracking enabled.";
                }, {
                    readonly type: "domain.verified";
                    readonly summary: "AgentMail verified a domain.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.agentmail.to/api-reference/organizations/get.md", "https://docs.agentmail.to/api-reference/inboxes/get.md", "https://docs.agentmail.to/openapi.json"];
                readonly quote: "Returns the organization for the authenticated API key";
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.agentmail.to/agent-onboarding", "https://docs.agentmail.to/multi-tenancy", "https://docs.agentmail.to/permissions", "https://docs.agentmail.to/knowledge-base/security-compliance", "https://docs.agentmail.to/integrations/mcp"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.agentmail.to/integrations/mcp", "https://mcp.agentmail.to/.well-known/oauth-protected-resource/mcp", "https://clerk.console.agentmail.to/.well-known/oauth-authorization-server", "https://docs.agentmail.to/integrations/mcp-events"];
                readonly quote: "Pass the key as an `x-api-key` header";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.agentmail.to/webhooks-overview", "https://docs.agentmail.to/webhook-verification", "https://docs.agentmail.to/api-reference/webhooks/events/message-opened.md"];
                readonly quote: "Signature verification requires the exact request body.";
            };
            readonly subscription: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.agentmail.to/api-reference/webhooks/create.md", "https://docs.agentmail.to/api-reference/webhooks/delete.md", "https://docs.agentmail.to/webhooks-overview#scoping-a-webhook-to-a-pod-or-inbox", "https://docs.agentmail.to/permissions#webhooks"];
                readonly quote: "omitting it or sending an empty array returns a `400`";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.agentmail_owner_key_and_openapi";
            readonly detail: "Both regional organization routes returned 401 without credentials. Verify an organization-scoped key and its inbox access. Inbox-scoped keys cannot pass the current organization check. The vendor's OpenAPI also contains writes. The named read only exposes one inbox record.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.agentmail_live_consent_and_events";
            readonly detail: "Anonymous discovery matched the resource and returned an issuer with S256 and a registration endpoint. A real consent, scoped tool call, and MCP Events subscription are pending.";
        }, {
            readonly surface: "events";
            readonly needs: "events.agentmail_registration_and_live_delivery";
            readonly detail: "The HTTP builders model organization-wide registration and removal for selected events. Live creation and removal require an organization-scoped key with webhook_create and webhook_delete. Live creation, signed delivery, removal, and AgentMail's separate queued polling transport remain unverified.";
        }];
    };
};
export default _default;
