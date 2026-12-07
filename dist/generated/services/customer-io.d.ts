declare const _default: {
    readonly format: 1;
    readonly id: "customer-io";
    readonly name: "Customer.io";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "customer.io";
        readonly categories: readonly ["email", "marketing"];
        readonly credentials: {
            readonly app_key: {
                readonly type: "secret";
                readonly label: "Customer.io private workspace key";
                readonly permissions: "A private key gives broad API access within its workspace. A legacy App API key can also read the configured automation. An audit-logs-only key cannot use this read.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Private API key";
                    readonly secret: true;
                    readonly help: "Create a Private API key under API Credentials for the intended workspace. Leave integration source empty for direct App API access.";
                }];
            };
            readonly signing_key: {
                readonly type: "secret";
                readonly label: "Reporting webhook signing key";
                readonly permissions: "Authenticates reporting webhooks sent from the configured Customer.io receiver.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing key";
                    readonly secret: true;
                    readonly help: "Copy the signing key from your reporting webhook settings.";
                }];
            };
            readonly mcp_oauth: {
                readonly type: "oauth_discovered";
                readonly label: "Customer.io MCP sign-in";
                readonly discover: "https://{region.mcp}/mcp";
                readonly registration: "dynamic";
                readonly permissions: "Sign in to the account that has access to the intended workspace. MCP tools can use account data according to granted access and workspace AI settings.";
            };
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Customer.io data region";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "United States";
                readonly hosts: {
                    readonly api: "api.customer.io";
                    readonly mcp: "mcp.customer.io";
                };
            }, {
                readonly value: "eu";
                readonly label: "European Union";
                readonly hosts: {
                    readonly api: "api-eu.customer.io";
                    readonly mcp: "mcp-eu.customer.io";
                };
            }];
        }, {
            readonly id: "campaign_id";
            readonly label: "Automation ID";
            readonly help: "Select the numeric ID of an existing automation in the connected workspace.";
            readonly placeholder: "42";
            readonly pattern: "^[1-9][0-9]{0,18}$";
        }];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.customer.io/integrations/api/app/tag/automations/getcampaigns/";
                readonly base_url: "https://{region.api}";
                readonly accepts: readonly [{
                    readonly credential: "app_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/campaigns/{campaign_id}";
                    readonly response_fields: readonly ["campaign.id"];
                };
                readonly actions: readonly [{
                    readonly name: "get_automation";
                    readonly request: "GET /v1/campaigns/{campaign_id}";
                    readonly summary: "Read details for the configured automation.";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_key";
                }];
                readonly by_hand: true;
                readonly setup: readonly ["Open Reporting Webhooks in the Integrations settings.", "Enter the reporting webhook URL: {events_url}", "Select the reporting events your receiver should process and copy the signing key."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-CIO-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "v0:{timestamp}:{body}";
                    readonly timestamp: {
                        readonly value: "{header.X-CIO-Timestamp}";
                        readonly unit: "s";
                        readonly tolerance_seconds: "host";
                    };
                };
                readonly event_type: "{body.object_type}.{body.metric}";
                readonly event_id: "{body.event_id}";
                readonly examples: readonly [{
                    readonly name: "Node SDK reporting HMAC fixture";
                    readonly source: "https://raw.githubusercontent.com/customerio/customerio-node/main/test/webhooks.ts";
                    readonly at: "2021-02-25T15:03:04.000Z";
                    readonly secret: "signing-secret";
                    readonly headers: {
                        readonly "X-CIO-Timestamp": "1614265384";
                        readonly "X-CIO-Signature": "6f55cf23f9b73a2ff07733fe04421f64ce9ec5e409696edda6b2a80311944230";
                    };
                    readonly body: "{\"event_id\":\"abc\",\"object_type\":\"email\",\"metric\":\"delivered\"}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "email.delivered";
                        readonly id: "abc";
                        readonly account: null;
                    };
                }];
            };
            readonly mcp: {
                readonly url: "https://{region.mcp}/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_oauth";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.customer.io/accounts/settings/managing-credentials/", "https://docs.customer.io/integrations/api/customerio-apis/"];
                readonly quote: "Unlike the Pipelines and Track APIs, the App API uses bearer authorization.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.customer.io/integrations/api/app/", "https://docs.customer.io/integrations/api/app/tag/automations/getcampaigns/"];
            };
            readonly openapi: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.customer.io/files/journeys-app.json"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.customer.io/ai/mcp/get-started/", "https://docs.customer.io/ai/mcp/ide/", "https://docs.customer.io/accounts/security/ai-settings/"];
            };
            readonly mcp_registration: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://mcp.customer.io/.well-known/oauth-protected-resource", "https://mcp.customer.io/.well-known/oauth-authorization-server", "https://mcp-eu.customer.io/.well-known/oauth-protected-resource", "https://mcp-eu.customer.io/.well-known/oauth-authorization-server"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.customer.io/integrations/data-out/connections/webhooks/", "https://docs.customer.io/integrations/api/webhooks/", "https://raw.githubusercontent.com/customerio/customerio-node/main/docs/webhooks.md", "https://raw.githubusercontent.com/customerio/customerio-node/main/test/webhooks.ts"];
                readonly quote: "v0:<timestamp>:<body>";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.full_document_operation_review";
            readonly detail: "The vendor JSON exceeds 16 MiB and covers both reads and writes. The catalog action reads one configured automation.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.customerio_workspace_consent";
            readonly detail: "The public US and EU challenges both advertised exact resources, matching issuers, dynamic registration and S256. Account consent and authenticated tool access remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.customerio_live_delivery";
            readonly detail: "The SDK signs the timestamp and body. The receiver supplies the freshness limit. Live delivery and API-managed subscription setup remain unqualified.";
        }];
    };
};
export default _default;
