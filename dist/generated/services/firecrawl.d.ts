declare const _default: {
    readonly format: 1;
    readonly id: "firecrawl";
    readonly name: "Firecrawl";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "firecrawl.dev";
        readonly categories: readonly ["infrastructure"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Firecrawl team API key";
                readonly permissions: "A key grants access to its Firecrawl team and uses that team's credits. Enterprise account teams can enable key restrictions. When endpoint restrictions apply, the usage read requires the account endpoint group.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Firecrawl API key";
                    readonly secret: true;
                    readonly help: "Create a key in the intended Firecrawl team's API Keys page. Team admins can restrict an eligible key to the account endpoint group for these usage reads.";
                }];
            };
            readonly api_app: {
                readonly type: "oauth";
                readonly label: "Firecrawl REST app sign-in";
                readonly permissions: "The firecrawl:global scope grants full REST API access on the team the user selects and uses that team's credits.";
                readonly authorization_url: "https://www.firecrawl.dev/api/oauth/authorize";
                readonly token_url: "https://www.firecrawl.dev/api/oauth/token";
                readonly client_auth: "none";
                readonly authorization_params: {
                    readonly resource: "https://api.firecrawl.dev/";
                };
                readonly scopes: readonly ["firecrawl:global"];
                readonly client: {
                    readonly setup: readonly ["Use a public client registered through Firecrawl Dynamic Client Registration, or host a client ID metadata document over HTTPS.", "Use this exact callback URL: {redirect_url}", "Use S256 PKCE and the REST API resource https://api.firecrawl.dev/ in the authorization code flow."];
                };
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Firecrawl";
                readonly permissions: "The user signs in and approves a Firecrawl team. Each MCP connection gets its own team key, which the client does not see. Available tools and credit usage follow the selected team's plan.";
                readonly discover: "https://mcp.firecrawl.dev/v2/mcp-oauth";
                readonly registration: "client_id_document";
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Firecrawl webhook signing secret";
                readonly permissions: "Used to authenticate webhook deliveries for the account. Firecrawl provides a distinct webhook secret in the Advanced tab of account settings.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Firecrawl webhook secret";
                    readonly secret: true;
                    readonly help: "Obtain the account's webhook signing secret from the Advanced tab in Firecrawl settings.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.firecrawl.dev/v2";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "api_app";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /team/credit-usage";
                    readonly expect: {
                        readonly success: true;
                    };
                    readonly response_fields: readonly ["data.remainingCredits", "data.planCredits"];
                };
                readonly actions: readonly [{
                    readonly name: "get_credit_usage";
                    readonly request: "GET /team/credit-usage";
                    readonly summary: "Read the authenticated team's remaining credits, plan credits, and billing period dates.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.firecrawl.dev/v2/mcp-oauth";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly requires: "An HTTPS receiver and the account webhook secret. The upstream job must be configured to send events to the receiver.";
                readonly by_hand: true;
                readonly setup: readonly ["In a Firecrawl job request that supports callbacks, set the webhook URL and select the events to send.", "Copy the webhook signing secret from the Advanced tab in Firecrawl account settings."];
                readonly deliveries_repeat: true;
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly credential: "webhook_secret";
                    readonly encoding: "hex";
                    readonly header: "X-Firecrawl-Signature";
                    readonly header_format: "sha256={signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{body.type}";
                readonly event_id: "{body.webhookId}";
                readonly field_formats: {
                    readonly id: "uuid";
                };
                readonly examples: readonly [{
                    readonly name: "Firecrawl direct sender with a completed synthetic crawl";
                    readonly source: "https://raw.githubusercontent.com/firecrawl/firecrawl/ff6af9ab20bc04503afb61a754f5f519c5e2abde/apps/api/src/services/webhook/delivery.ts";
                    readonly at: "2026-12-07T00:00:00Z";
                    readonly secret: "test-hmac-secret";
                    readonly headers: {
                        readonly "Content-Type": "application/json";
                        readonly "X-Firecrawl-Signature": "sha256=ecd92a1da4d0eb765f50da47e8e21fc485d386cd7de08535e4d16cdfdfa7ca75";
                    };
                    readonly body: "{\"success\":true,\"type\":\"crawl.completed\",\"id\":\"crawl-1\",\"webhookId\":\"c530b577-3a9c-4784-a9e7-ecabc0209212\",\"data\":[],\"metadata\":{\"env\":\"test\"}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "crawl.completed";
                        readonly id: "c530b577-3a9c-4784-a9e7-ecabc0209212";
                        readonly account: null;
                    };
                }];
                readonly types: readonly [{
                    readonly type: "crawl.started";
                    readonly summary: "A crawl job starts processing.";
                }, {
                    readonly type: "crawl.page";
                    readonly summary: "A crawl page finishes processing.";
                }, {
                    readonly type: "crawl.completed";
                    readonly summary: "A crawl reaches its terminal state.";
                }, {
                    readonly type: "batch_scrape.started";
                    readonly summary: "A batch scrape starts processing.";
                }, {
                    readonly type: "batch_scrape.page";
                    readonly summary: "A batch scrape URL finishes processing.";
                }, {
                    readonly type: "batch_scrape.completed";
                    readonly summary: "A batch scrape reaches its terminal state.";
                }, {
                    readonly type: "extract.started";
                    readonly summary: "An extraction job starts processing.";
                }, {
                    readonly type: "extract.completed";
                    readonly summary: "An extraction job succeeds.";
                }, {
                    readonly type: "extract.failed";
                    readonly summary: "An extraction job fails.";
                }, {
                    readonly type: "agent.started";
                    readonly summary: "An agent job starts processing.";
                }, {
                    readonly type: "agent.action";
                    readonly summary: "An agent executes a tool.";
                }, {
                    readonly type: "agent.completed";
                    readonly summary: "An agent job succeeds.";
                }, {
                    readonly type: "agent.failed";
                    readonly summary: "An agent job fails.";
                }, {
                    readonly type: "agent.cancelled";
                    readonly summary: "An agent job is canceled.";
                }, {
                    readonly type: "monitor.page";
                    readonly summary: "A monitored page finishes scraping.";
                }, {
                    readonly type: "monitor.check.completed";
                    readonly summary: "A monitor check finishes and reports page changes.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.firecrawl.dev/authentication.md", "https://docs.firecrawl.dev/features/key-restrictions.md"];
                readonly quote: "A key has full access to the team that owns it";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.firecrawl.dev/api-reference/endpoint/credit-usage.md"];
            };
            readonly api_oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.firecrawl.dev/oauth.md"];
                readonly quote: "Required, S256 only";
            };
            readonly openapi: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.firecrawl.dev/api-reference/v2-openapi.json"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.firecrawl.dev/mcp-server/oauth.md", "https://docs.firecrawl.dev/mcp-server/keyless.md"];
                readonly quote: "A human must complete the browser sign-in and approve a team.";
            };
            readonly mcp_oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://mcp.firecrawl.dev/.well-known/oauth-protected-resource/v2/mcp-oauth", "https://www.firecrawl.dev/.well-known/oauth-authorization-server"];
                readonly quote: "https://www.firecrawl.dev/api/oauth/register";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.firecrawl.dev/webhooks/security.md", "https://docs.firecrawl.dev/webhooks/events.md", "https://docs.firecrawl.dev/webhooks/overview.md", "https://docs.firecrawl.dev/api-reference/webhooks-openapi.json"];
                readonly quote: "Each webhook request includes an X-Firecrawl-Signature header";
            };
            readonly event_signer: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://raw.githubusercontent.com/firecrawl/firecrawl/ff6af9ab20bc04503afb61a754f5f519c5e2abde/apps/api/src/services/webhook/delivery.ts", "https://raw.githubusercontent.com/firecrawl/firecrawl/ff6af9ab20bc04503afb61a754f5f519c5e2abde/apps/api/src/services/webhook/delivery.test.ts"];
                readonly quote: "const hmac = createHmac(\"sha256\", this.secret);";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.firecrawl_team_identity";
            readonly detail: "GET /team/credit-usage requires credentials and returns credit and billing-period data. The response has no team identifier.";
        }, {
            readonly surface: "api";
            readonly needs: "api.firecrawl_scoped_openapi";
            readonly detail: "Firecrawl's v2 OpenAPI includes credit-consuming operations. This definition exposes the team credit usage read while a scoped document import remains unqualified.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.firecrawl_rest_resource_round_trip";
            readonly detail: "The REST OAuth flow uses the API resource and a public client. An authenticated code exchange and team selection remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.firecrawl_account_round_trip";
            readonly detail: "The public OAuth challenge and resource metadata match /v2/mcp-oauth. The issuer advertises S256 and client ID metadata documents, with Dynamic Client Registration available as an alternative. Authenticated tool access and user approval of the selected team remain unverified. The separate /v2/mcp endpoint supports keyless initialization and a Firecrawl API key in the Authorization header.";
        }, {
            readonly surface: "events";
            readonly needs: "events.firecrawl_hosted_signed_fixture";
            readonly detail: "The documented signature is an HMAC-SHA256 hex digest of the raw body with a sha256 prefix. The offline fixture was captured from the pinned direct sender with the vendor test key. An owner-authorized hosted delivery remains unverified. The signed webhookId identifies an individual delivery where present, and id identifies the job.";
        }, {
            readonly surface: "events";
            readonly needs: "events.firecrawl_job_scoped_registration";
            readonly detail: "A webhook URL and event selection belong to a crawl, batch scrape, extract, agent job, or monitor. Verifying setup requires authorized team credentials and an operation that can consume credits.";
        }];
    };
};
export default _default;
