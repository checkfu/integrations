declare const _default: {
    readonly format: 1;
    readonly id: "ramp";
    readonly name: "Ramp";
    readonly reference: {
        readonly domain: "ramp.com";
        readonly categories: readonly ["accounting", "payments"];
        readonly settings: readonly [{
            readonly id: "environment";
            readonly label: "Ramp API environment";
            readonly choices: readonly [{
                readonly value: "production";
                readonly label: "Production";
                readonly hosts: {
                    readonly api: "api.ramp.com";
                };
            }, {
                readonly value: "sandbox";
                readonly label: "Sandbox";
                readonly hosts: {
                    readonly api: "demo-api.ramp.com";
                };
            }];
            readonly help: "Select the API environment that issued your Ramp token.";
        }];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Ramp business bearer token";
                readonly permissions: "Use the business:read scope from a dedicated Ramp developer app in the selected environment.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Bearer access token";
                    readonly secret: true;
                    readonly help: "In Company, then Developer, ask an administrator to create a scoped app. Obtain an access token through the selected environment's token endpoint. Use the expires_in value to determine when it must be renewed.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.ramp.com/developer-api";
                readonly base_url: "https://{environment.api}/developer/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /business";
                    readonly account: "{id}";
                    readonly response_fields: readonly ["id"];
                };
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.ramp.com/openapi/developer-api.json", "https://docs.ramp.com/llms-guides/virtual-cards.txt"];
                readonly quote: "Unique identifier for the business.";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.ramp.com/llms-guides/authorization.txt", "https://docs.ramp.com/llms-guides/getting-started.txt"];
                readonly quote: "Tokens work only in the environment that issued them.";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.ramp.com/llms-guides/ramp-mcp.txt"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.ramp.com/llms-guides/webhooks.txt"];
                readonly quote: "hash of the raw request body";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.ramp_owner_business_receipt";
            readonly detail: "Verify the business identity read with an owner-issued business:read token. The credential check returns only the business identifier. The upstream response also contains billing, contact and credit-limit information, so it is not exposed as a named action. Managed token exchange and the full OpenAPI import remain unqualified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.ramp_client_consent";
            readonly detail: "Ramp documents a hosted MCP server and approval for redirect URIs used by custom clients. Custom-client registration and owner consent remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.ramp_owner_delivery";
            readonly detail: "Ramp documents signed delivery and subscription management. Verify a vendor-issued signature and receipt before enabling them.";
        }];
    };
};
export default _default;
