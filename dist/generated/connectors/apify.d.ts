declare const _default: {
    readonly name: "Apify";
    readonly mcp: {
        readonly url: "https://mcp.apify.com";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "mcp_login";
        }, {
            readonly credential: "api_token";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly mcp_login: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Apify MCP";
            readonly discover: "https://mcp.apify.com";
            readonly registration: "client_id_document";
            readonly permissions: "Sign in with an Apify account and approve access in the browser. The advertised OAuth scopes include full_api_access. Hosted tools can run Actors, and runs can incur platform usage or Actor charges depending on the Actor's pricing. Each Actor declares its own required permissions.";
        };
        readonly api_token: {
            readonly type: "secret";
            readonly label: "Apify personal API token";
            readonly permissions: "Use a scoped token for the account and Actors you need. The API check and action read the token's account and owned Actor metadata without starting a run.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "API token";
                readonly secret: true;
                readonly help: "In Apify Console, open Settings > API & Integrations. Under Personal API tokens, create a token with the permissions you intend to grant and copy its value.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Apify";
    readonly mcp: {
        readonly url: "https://mcp.apify.com";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
