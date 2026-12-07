declare const _default: {
    readonly name: "Dropcontact";
    readonly mcp: {
        readonly url: "https://mcp.dropcontact.com/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "mcp_oauth";
        }, {
            readonly credential: "api_key";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly mcp_oauth: {
            readonly type: "oauth_discovered";
            readonly label: "Dropcontact MCP OAuth";
            readonly discover: "https://mcp.dropcontact.com/mcp";
            readonly registration: "client_id_document";
            readonly permissions: "Connects the chosen Dropcontact account. Using enrichment or verification MCP tools can consume its credits.";
        };
        readonly api_key: {
            readonly type: "secret";
            readonly label: "Dropcontact API key";
            readonly permissions: "The key grants access to the account and its credits. Enrichment and email verification can consume credits.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "API key";
                readonly secret: true;
                readonly help: "Create an API key in the Dropcontact app.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Dropcontact";
    readonly mcp: {
        readonly url: "https://mcp.dropcontact.com/mcp";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
