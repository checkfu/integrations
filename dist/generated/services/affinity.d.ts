declare const _default: {
    readonly format: 1;
    readonly id: "affinity";
    readonly name: "Affinity";
    readonly reference: {
        readonly domain: "affinity.co";
        readonly categories: readonly ["crm"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Affinity API key";
                readonly permissions: "Affinity applies the key owner's product sharing permissions. Use a key with access limited to the intended lists.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Generate an API key in Affinity under Settings, Manage Apps. Your administrator controls the permission to generate API keys.";
                }];
            };
            readonly mcp_oauth: {
                readonly type: "oauth_discovered";
                readonly label: "Affinity account OAuth";
                readonly discover: "https://mcp.affinity.co/mcp";
                readonly registration: "client_id_document";
                readonly permissions: "Requires Scale, Advanced, or Enterprise and an organization policy that permits the client. An Enterprise organization can control which roles manage MCP clients. Affinity provides mcp.read for reads and mcp for reads and writes.";
                readonly client: {
                    readonly setup: readonly ["Add this client's OAuth metadata URL under Settings, Manage Apps, Client URL (CIMD).", "For read-only use, decline write access on the Affinity consent screen."];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developer.affinity.co/api-reference/2026-09-17/lists/get-metadata-on-a-single-list.md";
                readonly base_url: "https://api.affinity.co/v2";
                readonly headers: {
                    readonly "X-Affinity-Api-Version": "2026-09-17";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /auth/whoami";
                    readonly account: "{tenant.id}";
                    readonly response_fields: readonly ["user.id"];
                    readonly expect: {
                        readonly "grant.type": "api-key";
                    };
                };
                readonly actions: readonly [{
                    readonly name: "get_list_metadata";
                    readonly request: "GET /lists/{list_id}";
                    readonly summary: "Read configuration and metadata for one list by numeric ID.";
                    readonly input: {
                        readonly list_id: {
                            readonly type: "integer";
                            readonly description: "Numeric ID of a list shared with the API key owner.";
                            readonly required: true;
                        };
                    };
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.affinity.co/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "mcp_oauth";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly from: readonly ["https://developer.affinity.co/pages/external-api-v2/authentication.md"];
                readonly read: "2026-12-07";
                readonly quote: "Provide your API key as your bearer authentication token to start making calls to Affinity API v2.";
            };
            readonly permissions: {
                readonly from: readonly ["https://developer.affinity.co/pages/external-api-v2/permissions.md"];
                readonly read: "2026-12-07";
                readonly quote: "The Affinity API respects sharing permissions that are set in-product.";
            };
            readonly api: {
                readonly from: readonly ["https://developer.affinity.co/api-reference/2026-09-17/auth/get-current-user.md", "https://developer.affinity.co/api-reference/2026-09-17/lists/get-metadata-on-a-single-list.md"];
                readonly read: "2026-12-07";
            };
            readonly api_version: {
                readonly from: readonly ["https://developer.affinity.co/pages/external-api-v2/versioning.md"];
                readonly read: "2026-12-07";
                readonly quote: "X-Affinity-Api-Version: 2026-09-17";
            };
            readonly openapi: {
                readonly from: readonly ["https://developer.affinity.co/api-reference/openapi.json"];
                readonly read: "2026-12-07";
            };
            readonly mcp: {
                readonly from: readonly ["https://developer.affinity.co/pages/mcp/authentication.md", "https://developer.affinity.co/pages/mcp/other-clients.md"];
                readonly read: "2026-12-07";
            };
            readonly mcp_registration: {
                readonly from: readonly ["https://developer.affinity.co/pages/external-api-v2/oauth-apps.md", "https://mcp.affinity.co/.well-known/oauth-protected-resource/mcp", "https://login.affinity.co/.well-known/oauth-authorization-server"];
                readonly read: "2026-12-07";
                readonly quote: "Read-only access through the MCP server.";
            };
            readonly events: {
                readonly from: readonly ["https://developer.affinity.co/api-reference/2026-09-17/webhooks/create-a-webhook.md", "https://developer.affinity.co/api-reference/2026-09-17/webhooks/update-a-webhook.md", "https://developer.affinity.co/api-reference/2026-09-17/webhooks/delete-a-webhook.md", "https://api-docs.affinity.co/#webhooks"];
                readonly read: "2026-12-07";
                readonly quote: "The URL is validated with a test delivery before the webhook is created.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.affinity_owner_validation";
            readonly detail: "A tenant owner can validate the key against their organization and read metadata for a list shared with that user.";
        }, {
            readonly surface: "api";
            readonly needs: "api.affinity_openapi_full_document";
            readonly detail: "The first-party OpenAPI document includes mutations and is too large for the tested importer. Both selected GET operations passed a bounded import.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.affinity_owner_consent";
            readonly detail: "Public OAuth discovery matched the hosted endpoint and advertised client metadata support. An authorized user in the organization must add the client's metadata URL before sign-in. Tenant consent, scopes and a tool call remain to be qualified. The server advertises both read and write scopes, and the catalog has no default scope override.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.affinity_api_key_transport";
            readonly detail: "Affinity documents a separate bearer API key option on the same hosted endpoint. This definition exposes the publicly qualified OAuth flow only. The key flow needs an eligible owner to verify tool access.";
        }, {
            readonly surface: "events";
            readonly needs: "events.affinity_signed_delivery_and_lifecycle";
            readonly detail: "API V2 beta uses POST /v2/webhooks for creation and test delivery, POST /v2/webhooks/{webhookId} for updates, and DELETE /v2/webhooks/{webhookId} for removal by the creator or a user with the relevant permission. API V1 has a separate subscription lifecycle. Signed delivery, a vendor verification fixture, and owner registration remain unverified.";
        }];
    };
};
export default _default;
