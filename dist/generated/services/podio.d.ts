declare const _default: {
    readonly format: 1;
    readonly id: "podio";
    readonly name: "Podio";
    readonly reference: {
        readonly domain: "podio.com";
        readonly categories: readonly ["productivity", "project-management"];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Podio user access token";
                readonly permissions: "Use a user token granted user:read and org:read for the selected organizations.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "Obtain a user access token through the registered Podio app. Podio documents an eight-hour lifetime.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.podio.com";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "OAuth2 {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /user/status";
                    readonly account: "{user.user_id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_organization";
                    readonly request: "GET /org/{org_id}";
                    readonly summary: "Read metadata about the selected organization.";
                    readonly input: {
                        readonly org_id: {
                            readonly type: "integer";
                            readonly required: true;
                            readonly description: "Podio organization ID.";
                        };
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.podio.com/authentication", "https://developers.podio.com/authentication/scopes", "https://developers.podio.com/authentication/server_side"];
                readonly quote: "Authorization: OAuth2 ACCESS_TOKEN";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.podio.com/doc/users/get-user-status-22480", "https://developers.podio.com/doc/organizations/get-organization-22383"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.progress.com/podio/documentation/using-podio/ai-and-mcp/podio-mcp-server-integration-guide", "https://mcp.podio.com/.well-known/oauth-protected-resource/mcp", "https://mcp.podio.com/.well-known/oauth-authorization-server"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.podio.com/doc/hooks", "https://developers.podio.com/examples/webhooks"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "mcp";
            readonly needs: "mcp.broad_scope_consent";
            readonly detail: "The beta MCP server at https://mcp.podio.com/mcp advertises global:all and supports writes. Its shared credentials are for evaluation. Qualify production client registration and explicit consent for that broader grant.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.json_token_exchange";
            readonly detail: "The server-side flow posts JSON to the versioned token endpoint and needs an app-owned callback domain. Validate app registration, consent and refresh before exposing managed sign-in.";
        }, {
            readonly surface: "events";
            readonly needs: "events.podio_lifecycle";
            readonly detail: "Hook activation requires a separate vendor API call with the callback code. Define delivery authentication separately from the setup challenge.";
        }];
    };
};
export default _default;
