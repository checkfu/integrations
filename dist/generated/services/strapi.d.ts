declare const _default: {
    readonly format: 1;
    readonly id: "strapi";
    readonly name: "Strapi";
    readonly reference: {
        readonly domain: "strapi.io";
        readonly categories: readonly ["cms"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Strapi instance host";
            readonly placeholder: "cms.example.com";
            readonly help: "Enter the public hostname of your Strapi installation.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentials: {
            readonly user_token: {
                readonly type: "secret";
                readonly label: "Strapi end-user JWT";
                readonly permissions: "Uses the permissions of the signed-in user's role in the Users & Permissions plugin.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "End-user JWT";
                    readonly secret: true;
                    readonly help: "Use a JWT from your instance's Users & Permissions plugin for a role with permission to read its own user.";
                }];
            };
            readonly docs_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Strapi Docs MCP";
                readonly permissions: "Grants access to the hosted documentation search and carries no permission to your Strapi instance.";
                readonly discover: "https://strapi-docs.mcp.kapa.ai/";
                readonly registration: "dynamic";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.strapi.io/cms/features/users-permissions/rest-api";
                readonly base_url: "https://{host}/api";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "user_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "user_token";
                        readonly settings: {
                            readonly host: "cms.example.com";
                        };
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://cms.example.com/api/users/me";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly id: 56;
                            };
                            readonly account: "56";
                        };
                    }];
                    readonly request: "GET /users/me";
                    readonly account: "{id}";
                };
            };
            readonly mcp: {
                readonly url: "https://strapi-docs.mcp.kapa.ai/";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "docs_sign_in";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.strapi.io/cms/features/users-permissions/rest-api", "https://docs.strapi.io/cms/features/api-tokens"];
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.strapi.io/cms/ai/docs-mcp-server", "https://strapi-docs.mcp.kapa.ai/.well-known/oauth-protected-resource", "https://mcp.kapa.ai/.well-known/oauth-authorization-server/auth/public"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.strapi_owner_instance_receipt";
            readonly detail: "Confirm the JWT and expected account on a workspace-owned Strapi instance. Content API tokens use a separate contract.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.strapi_owner_consent";
            readonly detail: "Complete OAuth consent and documentation tool discovery. The instance MCP requires independent qualification.";
        }];
    };
};
export default _default;
