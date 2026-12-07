declare const _default: {
    readonly format: 1;
    readonly id: "dropcontact";
    readonly name: "Dropcontact";
    readonly reference: {
        readonly domain: "dropcontact.com";
        readonly categories: readonly ["crm", "sales"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Dropcontact API key";
                readonly permissions: "The key grants access to the account and its credits. Enrichment and email verification can consume credits.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create an API key in the Dropcontact app.";
                }];
            };
            readonly mcp_oauth: {
                readonly type: "oauth_discovered";
                readonly label: "Dropcontact MCP OAuth";
                readonly discover: "https://mcp.dropcontact.com/mcp";
                readonly registration: "client_id_document";
                readonly permissions: "Connects the chosen Dropcontact account. Using enrichment or verification MCP tools can consume its credits.";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developer.dropcontact.com/en/reference/";
                readonly base_url: "https://api.dropcontact.com";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-Access-Token";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/account/credits";
                    readonly response_fields: readonly ["credits"];
                };
                readonly actions: readonly [{
                    readonly name: "get_credits";
                    readonly request: "GET /v1/account/credits";
                    readonly summary: "Read the remaining Dropcontact credits without consuming any.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.dropcontact.com/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "mcp_oauth";
                }, {
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly from: readonly ["https://developer.dropcontact.com/en/authentication/"];
                readonly read: "2026-12-07";
                readonly quote: "The Dropcontact REST API uses an API key in the X-Access-Token request header.";
            };
            readonly api: {
                readonly from: readonly ["https://developer.dropcontact.com/en/reference/", "https://developer.dropcontact.com/en/credits/", "https://developer.dropcontact.com/en/errors/"];
                readonly read: "2026-12-07";
                readonly quote: "No api key received. Please set 'X-Access-Token' header with your api key as value.";
            };
            readonly openapi: {
                readonly from: readonly ["https://developer.dropcontact.com/openapi.json"];
                readonly read: "2026-12-07";
            };
            readonly mcp: {
                readonly from: readonly ["https://developer.dropcontact.com/en/mcp/"];
                readonly read: "2026-12-07";
                readonly quote: "Authorization: Bearer <apiKey>";
            };
            readonly mcp_registration: {
                readonly from: readonly ["https://mcp.dropcontact.com/.well-known/oauth-protected-resource/mcp", "https://mcp.dropcontact.com/.well-known/oauth-authorization-server"];
                readonly read: "2026-12-07";
            };
            readonly events: {
                readonly from: readonly ["https://developer.dropcontact.com/en/webhooks/", "https://developer.dropcontact.com/en/reference/"];
                readonly read: "2026-12-07";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.full_document_operation_review";
            readonly detail: "The published OpenAPI document includes the credit read, credit-consuming enrichment, and callback writes. The catalog action exposes only the credit read.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.account_authorization";
            readonly detail: "Public resource and Client ID Metadata Document discovery passed. Account consent, key acceptance and authenticated listing require a Dropcontact account.";
        }, {
            readonly surface: "events";
            readonly needs: "events.vendor_webhook_proof";
            readonly detail: "The vendor documents account-wide default callback setup and per-request callback URLs, plus a source IP allowlist. A body signature or authenticated delivery fixture remains unverified. Setting the account default can replace an existing receiver.";
        }];
    };
};
export default _default;
