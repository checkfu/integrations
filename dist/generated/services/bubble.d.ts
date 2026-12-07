declare const _default: {
    readonly format: 1;
    readonly id: "bubble";
    readonly name: "Bubble";
    readonly reference: {
        readonly domain: "bubble.io";
        readonly categories: readonly ["website-builder", "databases"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Live Bubble app hostname";
            readonly placeholder: "myapp.bubbleapps.io";
            readonly help: "Enter the hostname of your deployed Bubble app or its registered custom domain. Enable the Data API in Settings and deploy the configuration to Live.";
            readonly host: {
                readonly owner_named: true;
            };
        }, {
            readonly id: "typename";
            readonly label: "Private Data API type";
            readonly placeholder: "rentalunit";
            readonly help: "Enter the enabled type as it appears in the API URL, in lowercase with spaces removed. The check needs a non-sensitive record readable with this token and hidden from unauthenticated clients.";
        }];
        readonly credentials: {
            readonly user_token: {
                readonly type: "secret";
                readonly label: "Bubble app user token";
                readonly permissions: "Uses the app user's permissions under its privacy rules. Give a dedicated user search and read access for the selected type.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "User bearer token";
                    readonly secret: true;
                    readonly help: "In the Bubble app, use an API workflow with Log the User in and copy the token returned for the dedicated user.";
                }];
            };
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Bubble administrator API token";
                readonly permissions: "Grants administrator access to API-enabled data types, bypasses privacy rules, and can trigger exposed API workflows.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Administrator API token";
                    readonly secret: true;
                    readonly help: "Generate a new API token from Settings, API in the intended Bubble app.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{host}/api/1.1/obj";
                readonly accepts: readonly [{
                    readonly credential: "user_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /{typename}?limit=1";
                    readonly expect: {
                        readonly "response.count": 1;
                    };
                    readonly response_fields: readonly ["response.results.0._id"];
                };
                readonly actions: readonly [{
                    readonly name: "list_things";
                    readonly request: "GET /{typename}?limit=5";
                    readonly summary: "List up to five records of the configured Bubble data type.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://manual.bubble.io/core-resources/api/the-bubble-api/the-data-api/authentication", "https://manual.bubble.io/help-guides/integrations/api/the-bubble-api/authentication/as-a-user", "https://manual.bubble.io/help-guides/integrations/api/the-bubble-api/authentication/how-to-authenticate"];
                readonly quote: "Authorization: Bearer <token>";
            };
            readonly api_token_permissions: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://manual.bubble.io/core-resources/api/the-bubble-api/the-data-api/authentication"];
                readonly quote: "Using an API Token gives a client full administrator access to your database.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://manual.bubble.io/core-resources/api/the-bubble-api/the-data-api/data-api-endpoints", "https://manual.bubble.io/help-guides/integrations/api/the-bubble-api/the-data-api/data-api-requests", "https://manual.bubble.io/help-guides/integrations/api/the-bubble-api/the-data-api/data-api-privacy-rules"];
            };
            readonly openapi: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://manual.bubble.io/help-guides/integrations/api/the-bubble-api#swagger-specification", "https://securitybook.bubbleapps.io/api/1.1/meta/swagger.json"];
                readonly quote: "\"in\": \"query\"";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://manual.bubble.io/help-guides/integrations/api/the-bubble-api/the-workflow-api/api-workflows", "https://manual.bubble.io/core-resources/api/the-bubble-api/the-workflow-api"];
                readonly quote: "Admin only allows any user authenticating with an Admin level API key to run the workflow.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://manual.bubble.io/help-guides/ai/bubble-mcp", "https://mcp.bubble.io/.well-known/oauth-protected-resource", "https://bubble.io/.well-known/oauth-authorization-server"];
                readonly quote: "Bubble's MCP server uses CIMD (Client ID Metadata Documents)";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.development_branch_path";
            readonly detail: "Development adds /version-test or a custom branch identifier to the app URL. The credential check and action target Live.";
        }, {
            readonly surface: "api";
            readonly needs: "api.deployment_swagger_import";
            readonly detail: "Bubble can expose per-deployment Swagger 2.0 at /api/1.1/meta/swagger.json. Import needs the tenant and deployment, review of app-defined workflows that can mutate on GET, and bearer authentication in place of the sample query-string API token.";
        }, {
            readonly surface: "api";
            readonly needs: "api.app_defined_workflows";
            readonly detail: "The Workflow API runs app-defined GET or POST workflows under /api/1.1/wf. Input, authorization and effects depend on the selected workflow.";
        }, {
            readonly surface: "events";
            readonly needs: "events.vendor_delivery_proof";
            readonly detail: "Bubble API workflows receive webhooks from external systems. An official Bubble-emitted delivery format with authentication evidence remains unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.resource_metadata_scope";
            readonly detail: "The official beta server at https://mcp.bubble.io/mcp uses browser OAuth with Client ID Metadata Documents. Its anonymous challenge advertises protected-resource metadata for the bare origin, while the catalog probe requires an exact resource URL match.";
        }];
    };
};
export default _default;
