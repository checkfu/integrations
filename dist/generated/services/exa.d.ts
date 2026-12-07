declare const _default: {
    readonly format: 1;
    readonly id: "exa";
    readonly name: "Exa";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "exa.ai";
        readonly categories: readonly ["infrastructure"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Exa API key";
                readonly permissions: "Uses the authenticated Exa team's access and limits. The credential check reads Websets team metadata and concurrency limits. Searches, agent runs, monitors and Websets operations can incur usage charges.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Exa API key";
                    readonly secret: true;
                    readonly help: "Create the key for the intended Exa team in the API Dashboard.";
                }];
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Exa Websets webhook secret";
                readonly permissions: "Used only to verify events signed for the Websets webhook.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly help: "Save the secret returned when creating this specific Websets webhook. Exa returns it only at creation.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.exa.ai";
                readonly url: "https://exa.ai/docs/websets/api/teams/get-team-info.md";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-Api-Key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /websets/v0/teams/me";
                    readonly expect: {
                        readonly object: "team";
                    };
                    readonly account: "{id}";
                    readonly response_fields: readonly ["id", "name"];
                };
                readonly actions: readonly [{
                    readonly name: "get_websets_team";
                    readonly request: "GET /websets/v0/teams/me";
                    readonly summary: "Read the authenticated team's identity, current Websets concurrency usage, and limits.";
                    readonly response_media_type: "application/json";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.exa.ai/mcp";
            };
            readonly events: {
                readonly by_hand: true;
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly requires: "Websets API access to the sending team and permission to create its webhook.";
                readonly setup: readonly ["Create a Websets webhook with the desired event and the final HTTPS endpoint: {events_url}", "Save the returned signing secret. Exa treats redirected deliveries as failures."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "Exa-Signature";
                    readonly header_format: "t={timestamp},v1={signature}";
                    readonly signed_content: "{timestamp}.{body}";
                    readonly timestamp: {
                        readonly unit: "s";
                        readonly tolerance_seconds: 300;
                    };
                };
                readonly examples: readonly [{
                    readonly name: "Exa Websets signature guide's local test";
                    readonly source: "https://exa.ai/docs/websets/api/webhooks/verifying-signatures.md";
                    readonly at: "2009-02-13T23:31:30.000Z";
                    readonly secret: "your_webhook_secret";
                    readonly headers: {
                        readonly "Exa-Signature": "t=1234567890,v1=4e910dcb5177dfb449d673943d842ac346fb8dc496fdfeb28bd2ef72b432e6d5";
                    };
                    readonly body: "{\"type\":\"webset.created\",\"data\":{\"id\":\"ws_test\"}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "webset.created";
                        readonly id: null;
                        readonly account: null;
                    };
                }];
                readonly event_type: "{body.type}";
                readonly event_id: "{body.id}";
                readonly occurred_at: {
                    readonly value: "{body.createdAt}";
                    readonly unit: "iso";
                };
                readonly types: readonly [{
                    readonly type: "webset.created";
                    readonly summary: "A Webset was created.";
                }, {
                    readonly type: "webset.idle";
                    readonly summary: "A Webset has no running operations.";
                }, {
                    readonly type: "webset.search.completed";
                    readonly summary: "A Webset search finished finding items.";
                }];
            };
        };
        readonly sources: {
            readonly availability: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://exa.ai/", "https://status.exa.ai/", "https://exa.ai/pricing"];
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://exa.ai/docs/websets/api/teams/get-team-info.md", "https://exa.ai/docs/reference/search", "https://exa.ai/auth.md"];
                readonly quote: "Unique identifier for the team.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://exa.ai/docs/get-started/exa-mcp.md", "https://exa.ai/mcp", "https://github.com/exa-labs/exa-mcp-server"];
                readonly quote: "web_fetch_exa";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://exa.ai/docs/websets/api/webhooks/verifying-signatures.md", "https://exa.ai/docs/websets/api/events/types.md", "https://exa.ai/docs/websets/api/webhooks/create-a-webhook.md", "https://exa.ai/docs/websets/api/webhooks/delete-a-webhook.md"];
                readonly quote: "Create the signed payload by concatenating the timestamp, a period, and the raw request body";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.exa_authenticated_team_receipt";
            readonly detail: "The fixed Websets team request returned 401 without a key. A successful receipt for an owner key remains unverified. The check reads team and concurrency metadata.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.exa_authenticated_access";
            readonly detail: "Anonymous initialize and tools/list returned 200 for the hosted URL and listed exactly the search and fetch tools. Keyless usage is rate-limited. Header-key, OAuth and enterprise identity flows, and the billable Agent tools remain separate.";
        }, {
            readonly surface: "events";
            readonly needs: "events.exa_owner_registration";
            readonly detail: "The Websets signature guide provides the signing test. A live owner registration, delivery, removal, and a separate Exa Monitors event proof remain unverified.";
        }];
    };
};
export default _default;
