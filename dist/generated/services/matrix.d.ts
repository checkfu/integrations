declare const _default: {
    readonly format: 1;
    readonly id: "matrix";
    readonly name: "Matrix";
    readonly reference: {
        readonly domain: "matrix.org";
        readonly categories: readonly ["chat"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Matrix homeserver hostname";
            readonly placeholder: "matrix.example.com";
            readonly help: "Enter the hostname from your client's homeserver URL or the hostname in m.homeserver.base_url from Matrix client discovery. Use a public HTTPS homeserver that serves /_matrix at the root on port 443.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Matrix access token";
                readonly permissions: "The token can act with the permissions of its Matrix session. Use a dedicated non-admin account with access to only the rooms it needs.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "Sign in to the chosen homeserver. In Element Web or Desktop, open Settings, Help & About, Advanced, and copy the session's access token. Session tokens issued by Matrix Authentication Service can expire.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://spec.matrix.org/v1.18/client-server-api/api.json";
                readonly document_operations: readonly ["getTokenOwner"];
                readonly base_url: "https://{host}";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /_matrix/client/v3/account/whoami";
                    readonly account: "{user_id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_homeserver_capabilities";
                    readonly request: "GET /_matrix/client/v3/capabilities";
                    readonly summary: "Read the feature flags and capabilities reported by this homeserver for the current account.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://spec.matrix.org/v1.18/client-server-api/#using-access-tokens", "https://docs.element.io/latest/element-support/frequently-asked-questions/"];
                readonly quote: "Authorization: Bearer TheTokenHere";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://spec.matrix.org/v1.18/client-server-api/#well-known-uris", "https://spec.matrix.org/v1.18/client-server-api/#get_matrixclientv3accountwhoami", "https://spec.matrix.org/v1.18/client-server-api/#get_matrixclientv3capabilities", "https://spec.matrix.org/v1.18/client-server-api/api.json"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://spec.matrix.org/v1.18/application-service-api/#registration", "https://spec.matrix.org/v1.18/application-service-api/#authorization", "https://spec.matrix.org/v1.18/application-service-api/#put_matrixappv1transactionstxnid"];
                readonly quote: "Application services MUST verify that the provided Bearer token matches their known hs_token";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://matrix.org/ecosystem/integrations/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.application_service_transactions";
            readonly detail: "Homeserver operators register application services in homeserver configuration. Delivery uses authenticated PUT transactions and can contain several events. The receiver needs to handle this transaction route and batch format.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.vendor_endpoint";
            readonly detail: "A first-party Matrix MCP server remains unverified.";
        }];
    };
};
export default _default;
