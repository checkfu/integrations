declare const _default: {
    readonly format: 1;
    readonly id: "looker";
    readonly name: "Looker";
    readonly reference: {
        readonly domain: "looker.com";
        readonly categories: readonly ["analytics"];
        readonly settings: readonly [{
            readonly id: "endpoint";
            readonly label: "Hosted Looker API hostname";
            readonly host: {
                readonly suffixes: readonly ["looker.com", "looker.app"];
            };
            readonly pattern: "^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+looker\\.(?:com|app)$";
            readonly placeholder: "fixture.looker.app";
            readonly help: "In the Looker instance, find the API host URL and copy only its hostname. This setup uses HTTPS on the default port.";
        }];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Short-lived Looker API access token";
                readonly permissions: "The token has the permissions of the Looker user that owns its API key. The connection check requests only that user's ID.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "Use the access token returned by your instance's Looker API login. Exchange a minimal-permission user's client ID and secret in the request body.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{endpoint}/api/4.0";
                readonly url: "https://docs.cloud.google.com/looker/docs/reference/looker-api/latest/methods/User/me";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "token {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /user?fields=id";
                    readonly account: "{id}";
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://fixture.looker.app/api/4.0/user?fields=id";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "token fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly id: "123";
                            };
                            readonly account: "123";
                        };
                        readonly settings: {
                            readonly endpoint: "fixture.looker.app";
                        };
                        readonly refused_responses: readonly [{
                            readonly id: null;
                        }];
                        readonly rejected_settings: readonly [{
                            readonly setting: "endpoint";
                            readonly value: "fixture.looker.app.other.example";
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_current_user_id";
                    readonly request: "GET /user?fields=id";
                    readonly response_media_type: "application/json";
                    readonly summary: "Get the current Looker API user's ID.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.cloud.google.com/looker/docs/api-auth", "https://docs.cloud.google.com/looker/docs/reference/looker-api/latest/methods/ApiAuth/login"];
                readonly quote: "must be included exactly as shown";
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.cloud.google.com/looker/docs/reference/looker-api/latest/methods/User/me", "https://docs.cloud.google.com/looker/docs/api-troubleshooting", "https://docs.cloud.google.com/looker/docs/best-practices/how-to-change-the-looker-instance-url", "https://docs.cloud.google.com/looker/docs/admin-panel-general-settings"];
                readonly quote: "the user account currently calling the API";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.cloud.google.com/looker/docs/2612/mcp"];
                readonly quote: "Dynamic Client Registration is not supported in the preview.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.looker_hosted_owner_and_managed_login";
            readonly detail: "The check uses an already exchanged access token and fixes the field projection to ID. Verify the response on an owned hosted instance. The hosted login exchange, custom domains, nonstandard API ports and customer-hosted instances need separate qualification.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.looker_preregistered_owner_and_tool_allowlist";
            readonly detail: "Managed preview runs at the hosted instance's /mcp endpoint. The instance admin manually registers each OAuth client and enables tools; all tools start disabled. Fine-grained OAuth scopes are unavailable in preview. Access follows the global tool allowlist and the user's permissions. Verify discovery, a registered callback, consent and a minimal tool allowlist on an eligible instance.";
        }];
    };
};
export default _default;
