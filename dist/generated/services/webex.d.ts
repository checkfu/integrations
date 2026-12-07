declare const _default: {
    readonly format: 1;
    readonly id: "webex";
    readonly name: "Webex";
    readonly reference: {
        readonly domain: "webex.com";
        readonly categories: readonly ["chat", "video-conferencing"];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Webex REST bearer token";
                readonly permissions: "The profile read uses spark:people_read. For persistent access, authorize your Webex integration with that scope. Developer portal personal tokens are for short-lived testing.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "REST bearer token";
                    readonly secret: true;
                    readonly help: "Use a Webex access token that can read the signed-in user's profile.";
                }];
            };
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Webex Messaging MCP";
                readonly permissions: "An organization administrator must enable the server in Control Hub. OAuth clients register spark:mcp and the required tool scopes up front. Messaging advertises read and write scopes for messages, rooms, memberships, and webhooks.";
                readonly discover: "https://mcp.webexapis.com/mcp/webex-messaging";
                readonly registration: "preregistered";
                readonly client: {
                    readonly setup: readonly ["Register a Webex integration with your callback, spark:mcp, and the scopes needed for the selected tools. Enable the Messaging MCP server before connecting."];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developer.webex.com/messaging/docs/api/v1/people";
                readonly base_url: "https://webexapis.com/v1";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /people/me";
                    readonly account: "{id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_my_profile";
                    readonly request: "GET /people/me";
                    readonly summary: "Read the signed-in Webex user's profile.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.webexapis.com/mcp/webex-messaging";
                readonly registration: "preregistered";
                readonly accepts: readonly [{
                    readonly credential: "mcp_login";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.webex.com/docs/understanding-oauth-flow-of-webex-integration", "https://developer.webex.com/messaging/docs/api/v1/people"];
                readonly quote: "Searching and viewing People requires an auth token with a scope of spark:people_read.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.webex.com/messaging/docs/api/v1/people", "https://developer.webex.com/blog/announcing-the-official-webex-postman-workspace", "https://developer.webex.com/docs/api/v1/people/get-my-own-details"];
                readonly quote: "GET /v1/people/me";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.webex.com/messaging/docs/messaging-mcp-server", "https://developer.webex.com/mcp/docs/webex-agentic-mcp-servers", "https://mcp.webexapis.com/.well-known/oauth-protected-resource/mcp/webex-messaging", "https://mcp.webexapis.com/.well-known/oauth-authorization-server", "https://developer.webex.com/create/docs/login-with-webex#access-token-endpoint"];
                readonly quote: "This MCP server must be enabled by your organization's admin in Webex Control Hub before it can be used.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.webex.com/admin/docs/webhooks", "https://developer.webex.com/admin/docs/register-and-manage-webhooks", "https://developer.webex.com/admin/docs/receive-and-verify-webhooks"];
                readonly quote: "The registration id is not a unique event identifier.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.webex_live_profile_and_spec";
            readonly detail: "Anonymous profile access returned 401. Acceptance of an authorized user token and a directly importable first-party profile spec remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.webex_registered_client_and_consent";
            readonly detail: "Public Messaging discovery returned an exact protected resource and a preregistered OAuth issuer with S256. Webex documents a separate Meetings profile and a Webex Client Identity Token flow with per-tool scope elicitation. The registered OAuth client requires tool scopes up front. Tenant enablement, consent, and runtime tool access remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.webex_native_signature_and_delivery";
            readonly detail: "The platform accepts a registration secret. X-Spark-Signature signs the raw body with HMAC-SHA1, and supported resources may send X-Webex-Signature with labeled SHA-256 and SHA-512 digests. The vendor's synthetic signature example is separate from its sample event. The envelope ID identifies the registration. A signed vendor delivery and automated registration remain unqualified.";
        }];
    };
};
export default _default;
