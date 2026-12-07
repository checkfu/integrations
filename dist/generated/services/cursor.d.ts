declare const _default: {
    readonly format: 1;
    readonly id: "cursor";
    readonly name: "Cursor";
    readonly reference: {
        readonly domain: "cursor.com";
        readonly categories: readonly ["productivity"];
        readonly credentials: {
            readonly cloud_agents_api_key: {
                readonly type: "secret";
                readonly label: "Cursor Cloud Agents API key";
                readonly permissions: "Use a personal or Enterprise service-account key that can access the Cloud Agents API. Authority follows the key's owner and granted permissions and can include metered Cloud Agent runs. The catalog reads metadata about the presented key.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create a user key in Grok Build's API Keys dashboard or use a Cloud Agents key from an Enterprise service account.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.cursor.com/v1";
                readonly url: "https://docs.grok.com/build/agents-window/cloud-agent/api/endpoints#api-key-info";
                readonly accepts: readonly [{
                    readonly credential: "cloud_agents_api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /me";
                    readonly response_fields: readonly ["apiKeyName", "createdAt"];
                };
                readonly actions: readonly [{
                    readonly name: "get_api_key_info";
                    readonly request: "GET /me";
                    readonly summary: "Read the current Cloud Agents key's display name and creation time, with user ID, email, and names when returned for a user-scoped key.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.grok.com/build/agents-window/security/api-keys", "https://docs.grok.com/build/agents-window/api", "https://docs.grok.com/build/agents-window/account/enterprise/service-accounts"];
                readonly quote: "Authorization: Bearer YOUR_API_KEY";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.grok.com/build/agents-window/cloud-agent/api/endpoints#api-key-info", "https://cursor.com/docs-static/cloud-agents-openapi.yaml", "https://docs.grok.com/build/agents-window/cloud-agent"];
                readonly quote: "Retrieve information about the API key being used for authentication.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.grok.com/build/agents-window/mcp", "https://docs.grok.com/developers/docs-mcp"];
            };
            readonly oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.grok.com/build/agents-window/security/oauth-applications"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.grok.com/build/agents-window/cloud-agent/api/webhooks", "https://docs.grok.com/build/agents-window/cloud-agent/api/endpoints"];
                readonly quote: "Always use the raw request body (before any parsing) when computing the signature.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.cursor_owner_key_and_openapi_projection";
            readonly detail: "Cursor's documentation now uses the Grok Build name and publishes the Cloud Agents v1 beta API at api.cursor.com. The key metadata request returned 401 anonymously. A successful owner-key check remains unverified. The upstream OpenAPI includes workload creation and changes. Cloud Agent execution requires an eligible plan and uses plan usage. Partner OAuth apps require team-admin registration and S256 PKCE. The published OAuth scopes omit Run Cloud Agents.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.cursor_cloud_agents_endpoint";
            readonly detail: "Grok Build connects to external MCP servers and publishes a separate documentation server. A hosted Cursor Cloud Agents management MCP endpoint remains unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.cursor_legacy_agent_delivery";
            readonly detail: "The v1 Cloud Agents reference lists callbacks as upcoming. The legacy v0 API accepts a webhook when creating an agent and delivers ERROR or FINISHED status changes. X-Webhook-Signature carries a sha256= prefixed hex HMAC-SHA256 of the raw body. The delivery ID header is outside that signed body. Owner-authorized webhook setup and delivery remain unverified.";
        }];
    };
};
export default _default;
