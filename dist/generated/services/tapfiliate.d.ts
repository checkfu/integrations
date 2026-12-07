declare const _default: {
    readonly format: 1;
    readonly id: "tapfiliate";
    readonly name: "Tapfiliate";
    readonly reference: {
        readonly domain: "tapfiliate.com";
        readonly categories: readonly ["marketing"];
        readonly settings: readonly [{
            readonly id: "program_id";
            readonly label: "Tapfiliate program ID";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$";
            readonly help: "Enter the program identifier from the URL of its dashboard page.";
        }];
        readonly credentials: {
            readonly advertiser_key: {
                readonly type: "secret";
                readonly label: "Tapfiliate advertiser API key";
                readonly permissions: "This key belongs to a user in one advertiser account and inherits that user's permissions. It is not limited to reads or to one program. The catalog operation reads only the selected program.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "In the Tapfiliate dashboard, open your user menu, Profile settings, and copy the current API key.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.tapfiliate.com/1.6";
                readonly url: "https://developers.tapfiliate.com/";
                readonly accepts: readonly [{
                    readonly credential: "advertiser_key";
                    readonly send: {
                        readonly header: "X-Api-Key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /programs/{program_id}/";
                    readonly response_fields: readonly ["id"];
                };
                readonly actions: readonly [{
                    readonly name: "get_program";
                    readonly request: "GET /programs/{program_id}/";
                    readonly summary: "Read the configured Tapfiliate program, including archived status where applicable.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.tapfiliate.com/authentication.md", "https://support.tapfiliate.com/en/articles/17869621-why-the-tapfiliate-api-refuses-your-request", "https://support.tapfiliate.com/en/articles/12793297-how-to-find-account-id-and-api-key"];
                readonly quote: "The key belongs to your user in one advertiser account and acts with your permissions there.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.tapfiliate.com/api-reference/programs/retrieve-a-program.md", "https://developers.tapfiliate.com/api-reference/programs/list-all-programs.md", "https://developers.tapfiliate.com/api-reference/openapi.json"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.tapfiliate.com/automation/webhooks.md", "https://support.tapfiliate.com/en/articles/18212376-how-to-connect-tapfiliate-with-n8n"];
                readonly quote: "A test request sent from the trigger editor has no delivery ID.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.tapfiliate.com/ai/mcp.md", "https://mcp.tapfiliate.com/.well-known/oauth-protected-resource", "https://mcp.tapfiliate.com/.well-known/oauth-authorization-server"];
                readonly quote: "https://mcp.tapfiliate.com/mcp";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.tapfiliate_program_and_projection";
            readonly detail: "The selected program route requires the account's key and refused an unauthenticated request with 401. The response ID identifies the program only. Owner key acceptance is unverified. The upstream OpenAPI includes writes, so the catalog exposes a setup-bound read.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.tapfiliate_issuer_match";
            readonly detail: "The vendor documents read-only analytics with browser consent and requires a Tapfiliate administrator with API access. Anonymous initialize returns a Bearer challenge. The protected-resource document names mcp.tapfiliate.com as the authorization server, whose metadata identifies api.tapfiliate.com as the issuer. OAuth requires matching metadata. Consent and a real tool call remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.tapfiliate_trigger_proof";
            readonly detail: "Enable a dashboard trigger with a custom webhook and a receiver-configured authentication header. The documented event and retry delivery headers are claims. A signed delivery proof and API lifecycle for trigger provisioning remain unverified.";
        }];
    };
};
export default _default;
