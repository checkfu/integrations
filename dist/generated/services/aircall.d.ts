declare const _default: {
    readonly format: 1;
    readonly id: "aircall";
    readonly name: "Aircall";
    readonly reference: {
        readonly domain: "aircall.io";
        readonly categories: readonly ["communications", "customer-support"];
        readonly credentials: {
            readonly internal_basic: {
                readonly type: "secret";
                readonly label: "Aircall internal API ID and token";
                readonly permissions: "Use an account API key for your own internal integration. The ping exposes only API availability, while the same key can reach other operations allowed for the Aircall account.";
                readonly fields: readonly [{
                    readonly id: "api_id";
                    readonly label: "API ID";
                    readonly secret: false;
                }, {
                    readonly id: "api_token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "Ask an authorized user to generate an API key in the Aircall Dashboard under Integrations, then API keys.";
                }];
            };
            readonly mcp_beta_oauth: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Aircall MCP (beta)";
                readonly discover: "https://mcp.aircall.io/mcp";
                readonly registration: "client_id_document";
                readonly permissions: "An Aircall account enrolled in the MCP beta and a user who can create API keys are required. The OAuth grant reads calls and available conversation intelligence across the Aircall account. Aircall offers no per-user restrictions on the grant. Conversation intelligence requires the Aircall AI add-on.";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.aircall.io/api-references";
                readonly base_url: "https://api.aircall.io/v1";
                readonly accepts: readonly [{
                    readonly credential: "internal_basic";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{api_id}";
                            readonly password: "{api_token}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /ping";
                    readonly expect: {
                        readonly ping: "pong";
                    };
                };
                readonly actions: readonly [{
                    readonly name: "ping";
                    readonly request: "GET /ping";
                    readonly response_media_type: "application/json";
                    readonly summary: "Test the Aircall Public API connection. The ping receipt contains no company identifier, calls, contacts, messages, or user records.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.aircall.io/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "mcp_beta_oauth";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.aircall.io/docs/authentication", "https://developers.aircall.io/api-references"];
                readonly quote: "The `api_id` is the username and the `api_token` is the password";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.aircall.io/api-references"];
                readonly quote: "\"ping\": \"pong\"";
            };
            readonly external_apps: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.aircall.io/docs/public-vs-private-app", "https://developer.aircall.io/docs/oauth"];
                readonly quote: "To build one, you must first join the Aircall Technology Partner Program";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.aircall.io/en-gb/articles/39677926959517", "https://mcp.aircall.io/.well-known/oauth-protected-resource/mcp", "https://id.aircall.io/.well-known/oauth-authorization-server/auth/v2/authorization-server/mcp"];
                readonly quote: "Authorization is account-wide";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.aircall.io/docs/setup-webhooks", "https://developer.aircall.io/docs/capture-whatsapp-activity", "https://developers.aircall.io/api-references#delete-a-webhook"];
                readonly quote: "Each event payload carries a token field matching the webhook that produced it.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.aircall_internal_key_receipt";
            readonly detail: "Ping returned HTTP 401 without authentication. Aircall documents a successful ping with Basic and bearer authentication. This preset uses the documented internal Basic API ID and token. A live owner-key receipt and vendor OpenAPI import remain unverified.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.aircall_approved_external_app";
            readonly detail: "Public multi-customer API integrations use an approved Technology Partner app with an install URL, a redirect URL, and account-admin consent. A host OAuth exchange under those terms remains unverified. Aircall's MCP beta uses a separate issuer and client identity.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.aircall_beta_owner_consent";
            readonly detail: "The beta endpoint returned HTTP 401 with resource metadata bound to the Aircall MCP address. Its issuer advertises Client ID Metadata Documents and S256. Beta enrollment, a host client identity, owner consent, and account-wide tool access remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.aircall_transport_and_lifecycle";
            readonly detail: "Aircall documents dashboard setup and REST create, update, and delete. The create response returns a webhook UUID and shared token, which Aircall includes in each event body. The token provides sender authentication without a signature over the event fields. Omitted event selection subscribes to all events. An owner-authorized lifecycle and a qualified delivery fixture remain unverified.";
        }];
    };
};
export default _default;
