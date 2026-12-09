declare const _default: {
    readonly format: 1;
    readonly id: "shippo";
    readonly name: "Shippo";
    readonly reference: {
        readonly domain: "goshippo.com";
        readonly categories: readonly ["commerce"];
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Shippo API token";
                readonly permissions: "Acts on the Shippo account that issued the token. A live token can use live carrier accounts and purchase labels. A test token accesses test data and labels.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Shippo API token";
                    readonly secret: true;
                    readonly help: "Generate a test key in Developer keys in the Shippo API Portal to try this integration. Use an account on API version 2018-02-08, which the reference documents for this check.";
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Shippo MCP";
                readonly permissions: "Uses the signed-in Shippo account. Available tools include reads and operations that can purchase shipping labels. Review the requested access before consenting.";
                readonly discover: "https://mcp.shippo.com";
                readonly registration: "dynamic";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly url: "https://docs.goshippo.com/api-reference/overview";
                readonly description: "https://docs.goshippo.com/spec/shippoapi/public-api.yaml";
                readonly document_operations: readonly ["ListOrders"];
                readonly base_url: "https://api.goshippo.com";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "ShippoToken {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /carrier_accounts?results=1";
                    readonly response_fields: readonly ["results"];
                };
                readonly actions: readonly [{
                    readonly name: "list_carrier_accounts";
                    readonly request: "GET /carrier_accounts?results=1";
                    readonly summary: "List the first carrier account connected to the Shippo account.";
                    readonly response_media_type: "application/json";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.shippo.com";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }];
            };
        };
        readonly sources: {
            readonly key: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.goshippo.com/guides/authentication.md", "https://support.goshippo.com/hc/en-us/articles/360026412791-Managing-Your-API-Tokens-in-Shippo"];
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.goshippo.com/api-reference/carrier-accounts/list-all-carrier-accounts.md", "https://docs.goshippo.com/api-reference/overview", "https://docs.goshippo.com/api-concepts/api-versioning", "https://docs.goshippo.com/spec/shippoapi/public-api.yaml"];
                readonly quote: "Returns a list of all carrier accounts connected to your Shippo account.";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.goshippo.com/guides/mcp-server-setup.md", "https://mcp.shippo.com/.well-known/oauth-protected-resource", "https://goshippo.com/.well-known/oauth-authorization-server"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.goshippo.com/tracking/webhook-security.md", "https://docs.goshippo.com/tracking/creating-webhooks.md"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.shippo_owner_token_receipt";
            readonly detail: "The documented paginated check reads at most one carrier account and returns credential status without exposing an account identifier. The endpoint returned 401 without a token. The full OpenAPI document exceeds the host's compiled-tool limit. The curated carrier read gives the host a bounded setup entry. A successful receipt with an owner token and a browser setup journey remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.shippo_owner_consent";
            readonly detail: "Anonymous initialization returned an OAuth challenge. The resource and issuer advertised dynamic client registration and S256. Actual registration, user consent, a scoped read, and revocation need a Shippo account.";
        }, {
            readonly surface: "events";
            readonly needs: "events.shippo_signed_delivery_and_removal";
            readonly detail: "Shippo documents subscription create and removal, query tokens and HMAC. Shippo requires account-owner setup for HMAC. A vendor-signed delivery and an owned create, replay and cleanup receipt remain unverified.";
        }];
    };
};
export default _default;
