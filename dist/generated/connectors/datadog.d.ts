declare const _default: {
    readonly name: "Datadog";
    readonly mcp: {
        readonly url: "https://mcp.{site}/v1/mcp";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }, {
            readonly credential: "access_token";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Datadog";
            readonly permissions: "Whatever the Datadog user who signs in can do through the MCP server. Datadog says the server forwards the signed-in user's credentials. This sign-in works on the MCP server only.";
            readonly discover: "https://mcp.{site}/v1/mcp";
        };
        readonly access_token: {
            readonly type: "secret";
            readonly label: "Personal or Service Access Token";
            readonly permissions: "The access of the token itself: a personal access token acts as its user, a service access token as its service account, limited to the scopes chosen when it was created. Datadog says an AI client's OAuth application scopes do not apply to token connections. This token works on the MCP server only.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Access token";
                readonly secret: true;
                readonly help: "In Datadog, create a personal access token (for yourself) or a service access token (for a shared or automated workflow, from a service account), select only the scopes the agent needs, and set an expiration date.";
            }];
        };
    };
    readonly settings: readonly [{
        readonly id: "site";
        readonly label: "Datadog site";
        readonly placeholder: "datadoghq.com";
        readonly help: "The site parameter of your Datadog organization, such as datadoghq.com (US1), us3.datadoghq.com or datadoghq.eu. In Datadog, your site is listed at the top of the My Preferences page. The US1-FED and US2-FED sites are not supported by the MCP server.";
        readonly host: {
            readonly suffixes: readonly ["datadoghq.com", "datadoghq.eu"];
        };
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Datadog";
    readonly mcp: {
        readonly url: "https://mcp.{site}/v1/mcp";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
