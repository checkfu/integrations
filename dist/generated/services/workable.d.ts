declare const _default: {
    readonly format: 1;
    readonly id: "workable";
    readonly name: "Workable";
    readonly reference: {
        readonly domain: "workable.com";
        readonly categories: readonly ["hr"];
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "Workable account subdomain";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
            readonly help: "Enter the account label before .workable.com without the scheme, domain, or path.";
        }];
        readonly credentials: {
            readonly spi_token: {
                readonly type: "secret";
                readonly label: "Workable SPI access token";
                readonly permissions: "Use the r_jobs scope for this credential check and the named job read. The action returns data that the token may access, including a job that has not been published.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "In the Workable account, ask a Super Admin to open Integrations, then Apps, and generate an API access token with r_jobs.";
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Workable";
                readonly discover: "https://mcp.workable.com/mcp";
                readonly registration: "dynamic";
                readonly permissions: "The hosted server offers recruitment and HR reads and writes within the signed-in user's Workable permissions. Review the consent scopes. A callback URI outside the approved list fails until Workable Support adds it.";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://workable.readme.io/reference/jobs";
                readonly base_url: "https://{subdomain}.workable.com/spi/v3";
                readonly accepts: readonly [{
                    readonly credential: "spi_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /jobs?state=published&limit=1";
                    readonly response_fields: readonly ["jobs"];
                };
                readonly actions: readonly [{
                    readonly name: "get_job";
                    readonly request: "GET /jobs/{shortcode}";
                    readonly summary: "Read one job visible to the access token by its system-generated shortcode.";
                    readonly input: {
                        readonly shortcode: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "System-generated job shortcode from Workable, such as AE84C38EE2.";
                        };
                    };
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.workable.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.workable.com/hc/en-us/articles/115015785428-Generating-revoking-access-tokens-for-Workable-s-API", "https://help.workable.com/hc/en-us/articles/115012771647-Using-the-Workable-API-to-create-a-careers-page"];
                readonly quote: "Authorization: Bearer <your_api_key>";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://workable.readme.io/reference/jobs.md", "https://workable.readme.io/reference/jobsshortcode.md", "https://workable.readme.io/llms.txt"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.workable.com/hc/en-us/articles/39415735712407-Using-the-Workable-MCP-server-to-connect-to-AI-assistant", "https://help.workable.com/hc/en-us/articles/44377648655639-Connecting-Workable-to-Microsoft-Copilot-Studio", "https://mcp.workable.com/.well-known/oauth-protected-resource/mcp", "https://mcp.workable.com/.well-known/oauth-authorization-server"];
                readonly quote: "You do not need to enter a client ID or client secret when using dynamic discovery.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://workable.readme.io/reference/webhook-subscriptions-candidates-employees.md", "https://workable.readme.io/reference/webhook-subscriptions.md", "https://workable.readme.io/reference/subscriptions.md", "https://workable.readme.io/reference/subscriptionsid.md"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.workable_live_job_read";
            readonly detail: "The credential probe requests at most one published job and accepts an empty jobs collection. It does not infer an account identity. Verify on a tenant with an owner-issued r_jobs token.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.workable_callback_and_consent";
            readonly detail: "Anonymous initialize returned a Bearer challenge. Public discovery advertises dynamic registration and S256. Workable documents an approved callback list; Live registration for an additional client, consent and a scoped tool call remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.workable_signature_and_registration";
            readonly detail: "Workable documents subscriptions with r_candidates or r_employees and a unique callback URL, plus HMAC-SHA256 in X-Workable-Signature using the account token or OAuth app secret. Exact signature encoding, a vendor-signed fixture, key custody and lifecycle checks are pending.";
        }];
    };
};
export default _default;
