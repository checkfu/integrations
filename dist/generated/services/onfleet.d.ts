declare const _default: {
    readonly format: 1;
    readonly id: "onfleet";
    readonly name: "Onfleet";
    readonly reference: {
        readonly domain: "onfleet.com";
        readonly categories: readonly ["productivity"];
        readonly credentials: {
            readonly organization_key: {
                readonly type: "secret";
                readonly label: "Onfleet organization API key";
                readonly permissions: "The organization read uses an organization key. Onfleet offers a separate task-scoped key for creating and managing its own tasks and related webhooks.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Ask an organization administrator to create the key in the API section of the Onfleet dashboard with the task-only restriction cleared.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.onfleet.com/reference/introduction";
                readonly base_url: "https://onfleet.com/api/v2";
                readonly accepts: readonly [{
                    readonly credential: "organization_key";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{token}";
                            readonly password: "";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /organization";
                    readonly account: "{id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_organization";
                    readonly request: "GET /organization";
                    readonly summary: "Read the organization associated with the supplied API key.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.onfleet.com/reference/authentication", "https://docs.onfleet.com/reference/scope-api-key", "https://docs.onfleet.com/reference/setup-tutorial"];
                readonly quote: "the key string is the username of the request, and the password is blank";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.onfleet.com/reference/introduction", "https://docs.onfleet.com/reference/organizations", "https://raw.githubusercontent.com/onfleet/pyonfleet/master/onfleet/onfleet.py", "https://raw.githubusercontent.com/onfleet/pyonfleet/master/test/test_onfleet.py"];
                readonly quote: "organization.get = Request('GET', ['/organization', '/organizations/:orgId'], _session)";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.onfleet.com/reference/secrets", "https://docs.onfleet.com/reference/validation", "https://docs.onfleet.com/reference/create-webhook", "https://docs.onfleet.com/reference/webhook-payload-examples"];
                readonly quote: "Each webhook request contains a signature from Onfleet in X-Onfleet-Signature header.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.onfleet.com/llms.txt"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.onfleet_live_organization_read";
            readonly detail: "The vendor SDK documents the route and its authenticated response ID. An owner key and a first-party OpenAPI document for the route remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.onfleet_vendor_delivery_and_get_challenge";
            readonly detail: "Private definitions can verify HMAC SHA-512 over the raw body with a hex-decoded secret. Onfleet publishes unsigned payload examples and challenges the HTTPS receiver using a GET with a check query parameter before activation. Native support still needs a vendor-signed delivery and a compatible registration challenge.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.onfleet_first_party_endpoint";
            readonly detail: "Onfleet publishes an API documentation index. A documented hosted MCP endpoint remains unverified.";
        }];
    };
};
export default _default;
