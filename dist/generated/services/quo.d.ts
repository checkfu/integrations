declare const _default: {
    readonly format: 1;
    readonly id: "quo";
    readonly name: "Quo";
    readonly reference: {
        readonly domain: "quo.com";
        readonly categories: readonly ["communications"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Quo workspace API key";
                readonly permissions: "A workspace owner or admin creates the key. Quo grants every API key full access to the workspace API. Use a dedicated key for this integration and keep it in host custody.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Workspace API key";
                    readonly secret: true;
                    readonly help: "In Quo, open Workspace Settings, select API, and generate a key with a name that identifies this integration.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://www.quo.com/docs/2026-03-30/organization/get-the-organization";
                readonly base_url: "https://api.quo.com";
                readonly headers: {
                    readonly "Quo-Api-Version": "2026-03-30";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "{key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /organization";
                    readonly account: "{data.id}";
                    readonly response_fields: readonly ["data.id", "data.createdAt", "data.updatedAt"];
                    readonly expect: {
                        readonly "data.subscriptionStatus": readonly ["active", "expired"];
                    };
                };
                readonly actions: readonly [{
                    readonly name: "get_organization";
                    readonly request: "GET /organization";
                    readonly summary: "Read the connected workspace ID, name, subscription status, and creation and update timestamps.";
                    readonly response_media_type: "application/json";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.quo.com/blog/next-chapter/"];
                readonly quote: "OpenPhone is now Quo";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.quo.com/docs/2026-03-30/authentication", "https://www.quo.com/pricing", "https://www.quo.com/api"];
                readonly quote: "The key carries the same reach as an admin in your workspace.";
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.quo.com/docs/2026-03-30/organization/get-the-organization", "https://cdn.quo.com/public-api/openphone-public-api-2026-03-30-prod.json"];
                readonly quote: "The unique identifier of the organization.";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.quo.com/docs/mcp/connect", "https://www.quo.com/docs/mcp/overview", "https://mcp.quo.com/.well-known/oauth-protected-resource/mcp", "https://mcp.quo.com/.well-known/oauth-authorization-server"];
                readonly quote: "Quo MCP uses the OAuth 2.1 Authorization Code flow with S256 PKCE.";
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.quo.com/docs/2026-03-30/webhooks-signature-validation", "https://www.quo.com/docs/2026-03-30/webhooks/create-a-new-webhook", "https://www.quo.com/docs/2026-03-30/webhooks/delete-a-webhook-by-id"];
                readonly quote: "Always verify using the raw request body, before parsing or transforming it.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.quo_workspace_owner_receipt";
            readonly detail: "Quo lists the API on all plans. The current organization read requires the raw Authorization key and the Quo-Api-Version header set to 2026-03-30. The anonymous request returned a JSON 401. A positive owner receipt remains pending. The full vendor OpenAPI includes contact, messaging, and other writes and is reference evidence only.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.quo_client_consent_and_tool_access";
            readonly detail: "The official Streamable HTTP endpoint is https://mcp.quo.com/mcp. Anonymous initialize returned 401 and directed discovery to its exact protected-resource metadata. Resource and issuer metadata agree on the issuer and advertise read and write scopes. The issuer advertises S256 and dynamic registration. Client registration, user consent, and granted tool access remain pending.";
        }, {
            readonly surface: "events";
            readonly needs: "events.quo_signed_fixture_and_registration";
            readonly detail: "Versioned deliveries use HMAC-SHA256 over delivery ID, timestamp, and raw body joined with periods. A webhook-signature header carries versioned base64 signatures. The webhook key uses the whsec_ prefix with a base64-encoded signing secret. Quo documents creation and deletion for versioned webhooks. A complete vendor-signed fixture and an owner-proven lifecycle with signing-key custody remain pending.";
        }];
    };
};
export default _default;
