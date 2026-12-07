declare const _default: {
    readonly name: "Linkup";
    readonly mcp: {
        readonly url: "https://mcp.linkup.so/mcp";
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
            readonly label: "Linkup API key";
            readonly permissions: "Uses the Linkup account belonging to the key. The named API request reads the current credit balance. The hosted MCP tools can consume credits for search, fetch, and long-running research.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Linkup API key";
                readonly secret: true;
                readonly help: "Create a key in your Linkup account dashboard and send it in the HTTP Authorization header.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Linkup";
    readonly mcp: {
        readonly url: "https://mcp.linkup.so/mcp";
        readonly auth: readonly ["bearer"];
    };
};
