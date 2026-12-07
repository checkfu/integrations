declare const _default: {
    readonly format: 1;
    readonly id: "browserless";
    readonly name: "Browserless";
    readonly reference: {
        readonly domain: "browserless.io";
        readonly categories: readonly ["infrastructure"];
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Browserless API token";
                readonly permissions: "A Browserless API token grants access to the account's Browserless services. The read-only Connector exposes public web reads, text exports, search, site maps, and performance audits. Browser-backed calls consume account units. Free plans reject new requests after the allowance is exhausted, and paid plans can incur overage charges.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "Copy your token from the Browserless account dashboard. Account owners and admins can create or revoke additional tokens under API Keys.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.browserless.io/open-api/overview";
            };
            readonly mcp: {
                readonly url: "https://mcp.browserless.io/mcp/connector";
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
        };
        readonly sources: {
            readonly availability: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.browserless.io/overview/intro", "https://status.browserless.io/"];
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.browserless.io/overview/api-keys", "https://docs.browserless.io/mcp/browserless-mcp-server/connector"];
                readonly quote: "Authorization: Bearer YOUR_API_TOKEN_HERE";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.browserless.io/open-api/overview", "https://docs.browserless.io/overview/unit-consumption#usage-api", "https://docs.browserless.io/enterprise/utility-functions/pressure"];
                readonly quote: "Include your API token as a query parameter on every request:";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.browserless.io/mcp/browserless-mcp-server/connector", "https://docs.browserless.io/mcp/browserless-mcp-server/setup", "https://docs.browserless.io/mcp/account-tools", "https://mcp.browserless.io/.well-known/oauth-protected-resource/mcp", "https://mcp.browserless.io/.well-known/oauth-authorization-server"];
                readonly quote: "The Connector is a separate, read-only MCP endpoint for AI assistants and app directories.";
            };
            readonly pricing: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.browserless.io/overview/unit-consumption", "https://www.browserless.io/pricing"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.browserless.io/rest-apis/agent-run"];
                readonly quote: "X-Browserless-Signature: sha256=<hmac>";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.browserless_query_credential";
            readonly detail: "GET https://api.browserless.io/v1/account/usage reads account consumption. GET /pressure reads instance load on Private Deployment and Enterprise Docker. Both document a URL query token, and both returned 401 anonymously. Protected query credential placement is needed before either read can be offered.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.browserless_connector_oauth_and_owner_check";
            readonly detail: "The read-only Connector returned 401 to anonymous Streamable HTTP initialization and identified bearer-header authentication. The Connector intentionally shares OAuth metadata with the full /mcp resource. The Connector-specific metadata URL returned 404, so a host must qualify the shared metadata flow against the Connector URL. Connector OAuth consent and authenticated tool discovery remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.browserless_agent_run_signing";
            readonly detail: "An Agent Run may deliver terminal and human-handoff callbacks. The vendor documents an optional SHA-256 signature header when an operator sets a signing key. Hosted key provisioning, the signed content, and a verification fixture remain unverified.";
        }];
    };
};
export default _default;
