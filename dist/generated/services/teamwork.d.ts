declare const _default: {
    readonly format: 1;
    readonly id: "teamwork";
    readonly name: "Teamwork";
    readonly reference: {
        readonly domain: "teamwork.com";
        readonly categories: readonly ["project-management", "productivity"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Teamwork site hostname";
            readonly placeholder: "example.teamwork.com";
            readonly host: {
                readonly suffixes: readonly ["teamwork.com"];
            };
            readonly help: "Use the Teamwork hostname of the site that authorized the REST token.";
        }];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Teamwork API OAuth access token";
                readonly permissions: "Uses the API token's authorization on the selected site.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "OAuth access token";
                    readonly secret: true;
                }];
            };
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Teamwork Project Manager";
                readonly permissions: "Acts as the signed-in user on Projects. Review the requested permissions before connecting.";
                readonly discover: "https://mcp.ai.teamwork.com/project-manager";
                readonly registration: "dynamic";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://apidocs.teamwork.com/docs/teamwork/v3/people/get-projects-api-v3-me-json";
                readonly base_url: "https://{host}/projects/api/v3";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly settings: {
                            readonly host: "example.teamwork.com";
                        };
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://example.teamwork.com/projects/api/v3/me.json";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly person: {
                                    readonly id: 807;
                                    readonly firstName: "Example";
                                };
                            };
                            readonly account: "807";
                        };
                        readonly action: "get_current_person";
                    }];
                    readonly request: "GET /me.json";
                    readonly account: "{person.id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_current_person";
                    readonly request: "GET /me.json";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read the authenticated Teamwork user's profile and site settings.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.ai.teamwork.com/project-manager";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://apidocs.teamwork.com/docs/teamwork/v3/people/get-projects-api-v3-me-json", "https://apidocs.teamwork.com/guides/teamwork/authentication"];
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://teamwork.github.io/mcp/", "https://mcp.ai.teamwork.com/.well-known/oauth-protected-resource/project-manager", "https://teamwork.com/.well-known/oauth-authorization-server"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.teamwork_owner_profile_receipt";
            readonly detail: "Verify the site hostname and signed-in identity with a token authorized by the owner.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.teamwork_owner_consent";
            readonly detail: "Complete browser consent and read a Project Manager tool list using authorized access.";
        }];
    };
};
export default _default;
