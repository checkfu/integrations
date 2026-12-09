declare const _default: {
    readonly format: 1;
    readonly id: "highlevel";
    readonly name: "HighLevel";
    readonly reference: {
        readonly domain: "gohighlevel.com";
        readonly categories: readonly ["crm", "marketing"];
        readonly settings: readonly [{
            readonly id: "location_id";
            readonly label: "Sub-account location ID";
            readonly help: "Find the Location ID in the sub-account's Business Profile settings.";
        }];
        readonly credentials: {
            readonly private_token: {
                readonly type: "secret";
                readonly label: "Private Integration token";
                readonly permissions: "Select locations.readonly to read the sub-account's location.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Private Integration token";
                    readonly secret: true;
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to HighLevel MCP";
                readonly discover: "https://services.leadconnectorhq.com/mcp/openai/v2";
                readonly registration: "dynamic";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/GoHighLevel/highlevel-api-docs/main/apps/locations.json";
                readonly document_operations: readonly ["get_location"];
                readonly base_url: "https://services.leadconnectorhq.com";
                readonly accepts: readonly [{
                    readonly credential: "private_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly headers: {
                    readonly Accept: "application/json";
                    readonly Version: "2021-07-28";
                };
                readonly check: {
                    readonly request: "GET /locations/{location_id}";
                    readonly account: "{location.id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_location";
                    readonly request: "GET /locations/{location_id}";
                    readonly summary: "Read the selected sub-account location.";
                }];
            };
            readonly mcp: {
                readonly url: "https://services.leadconnectorhq.com/mcp/openai/v2";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://marketplace.gohighlevel.com/docs/Authorization/PrivateIntegrationsToken/index.html"];
                readonly quote: "Authorization: Bearer <YOUR PRIVATE INTEGRATION TOKEN>";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://marketplace.gohighlevel.com/docs/2021-07-28/ghl/locations/get-location/", "https://raw.githubusercontent.com/GoHighLevel/highlevel-api-docs/main/apps/locations.json"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://marketplace.gohighlevel.com/docs/other/mcp/", "https://services.leadconnectorhq.com/mcp/openai/.well-known/oauth-protected-resource", "https://services.leadconnectorhq.com/.well-known/oauth-authorization-server/mcp/openai"];
                readonly quote: "https://services.leadconnectorhq.com/mcp/openai/token";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://marketplace.gohighlevel.com/docs/webhook/WebhookIntegrationGuide/"];
                readonly quote: "base64-encoded Ed25519 signature of the raw request body";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.ed25519_rotation";
            readonly detail: "Qualification requires a signed vendor fixture and support for the published Ed25519 keys during rotation.";
        }];
    };
};
export default _default;
