declare const _default: {
    readonly format: 1;
    readonly id: "basecamp";
    readonly name: "Basecamp";
    readonly reference: {
        readonly domain: "basecamp.com";
        readonly categories: readonly ["project-management"];
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/basecamp/basecamp-sdk/main/openapi.json";
                readonly document_operations: readonly ["GetHome"];
                readonly base_url: "https://3.basecampapi.com";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
                readonly check: {
                    readonly request: "GET /authorization.json";
                    readonly account: "{accounts.0.name}";
                };
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth";
                readonly label: "Sign in with Basecamp, using your own Launchpad app";
                readonly permissions: "Act in Basecamp as the person who signs in: the documentation lists no scopes for this sign-in, so the pass carries that person's access to the Basecamp accounts they can use. Access tokens last 2 weeks and a refresh token renews them.";
                readonly authorization_url: "https://launchpad.37signals.com/authorization/new";
                readonly token_url: "https://launchpad.37signals.com/authorization/token";
                readonly scopes: readonly [];
                readonly refresh: {
                    readonly default_lifetime_seconds: 1209600;
                };
                readonly client: {
                    readonly setup: readonly ["At launchpad.37signals.com/integrations, register an app. You are given a client ID and a client secret.", "Enter this as the redirect URI: {redirect_url}", "Copy the client ID and client secret into the boxes below."];
                };
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://basecamp.com/", "https://basecamp.com/pricing", "https://raw.githubusercontent.com/basecamp/bc3-api/master/README.md"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://raw.githubusercontent.com/basecamp/bc3-api/master/sections/authentication.md"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://raw.githubusercontent.com/basecamp/bc3-api/master/README.md", "https://raw.githubusercontent.com/basecamp/bc3-api/master/sections/authentication.md", "https://raw.githubusercontent.com/basecamp/basecamp-sdk/main/openapi.json"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://raw.githubusercontent.com/basecamp/bc3-api/master/sections/webhooks.md"];
            };
        };
    };
};
export default _default;
