declare const _default: {
    readonly name: "SerpApi";
    readonly mcp: {
        readonly url: "https://mcp.serpapi.com/mcp";
        readonly accepts: readonly [{
            readonly credential: "api_key";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly api_key: {
            readonly type: "secret";
            readonly label: "SerpApi API key";
            readonly permissions: "Hosted MCP uses the key to search and extract pages on the SerpApi account. Live searches and extraction can consume the account's search quota or credits.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "API key";
                readonly secret: true;
                readonly help: "Copy the private key from Manage API Key in the SerpApi dashboard.";
            }];
        };
    };
    readonly settings: readonly [{
        readonly id: "location_query";
        readonly label: "Location name";
        readonly placeholder: "Austin";
        readonly pattern: "^[^\\s\\x00-\\x1f\\x7f](?:[^\\x00-\\x1f\\x7f]{0,198}[^\\s\\x00-\\x1f\\x7f])?$";
        readonly help: "Enter a city or location name to look up in SerpApi's location catalog.";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "SerpApi";
    readonly mcp: {
        readonly url: "https://mcp.serpapi.com/mcp";
        readonly auth: readonly ["bearer"];
    };
};
