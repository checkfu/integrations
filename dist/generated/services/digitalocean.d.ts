declare const _default: {
    readonly format: 1;
    readonly id: "digitalocean";
    readonly name: "DigitalOcean";
    readonly reference: {
        readonly domain: "digitalocean.com";
        readonly categories: readonly ["hosting"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.digitalocean.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://api-engineering.nyc3.digitaloceanspaces.com/spec-ci/DigitalOcean-public.v2.yaml";
                readonly document_operations: readonly ["account_get"];
                readonly base_url: "https://api.digitalocean.com";
                readonly accepts: readonly [{
                    readonly credential: "token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "app";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {access_token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v2/account";
                    readonly account: "{account.email}";
                };
            };
        };
        readonly credentials: {
            readonly token: {
                readonly type: "secret";
                readonly label: "Personal access token";
                readonly permissions: "Lets the holder do what the token's scopes allow on the account or team it was made for, up to full read and write access to every team resource. The token page says tokens function like passwords.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                }];
            };
            readonly app: {
                readonly type: "oauth";
                readonly label: "Sign in with your own DigitalOcean OAuth app";
                readonly permissions: "What the signed-in person approves on the consent screen, as their own DigitalOcean account or team. Tokens it makes start with doo_v1_ and are renewed with a refresh token that works once.";
                readonly authorization_url: "https://cloud.digitalocean.com/v1/oauth/authorize";
                readonly token_url: "https://cloud.digitalocean.com/v1/oauth/token";
                readonly scopes: readonly [];
                readonly refresh: {
                    readonly rotates: true;
                };
                readonly client: {
                    readonly setup: readonly ["Open https://cloud.digitalocean.com/account/api/applications/new and register a new application.", "Give it the callback URL {redirect_url}.", "Copy the client ID and the client secret."];
                };
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.digitalocean.com/reference/api/create-personal-access-token/", "https://docs.digitalocean.com/reference/api/oauth/", "https://docs.digitalocean.com/reference/api/scopes/"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.digitalocean.com/reference/mcp/configure-mcp/"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://api-engineering.nyc3.digitaloceanspaces.com/spec-ci/DigitalOcean-public.v2.yaml", "https://raw.githubusercontent.com/digitalocean/openapi/main/specification/DigitalOcean-public.v2.yaml", "https://raw.githubusercontent.com/digitalocean/openapi/main/specification/resources/account/account_get.yml"];
            };
        };
    };
};
export default _default;
