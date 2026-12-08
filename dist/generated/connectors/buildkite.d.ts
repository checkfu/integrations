declare const _default: {
    readonly name: "Buildkite";
    readonly mcp: {
        readonly url: "https://mcp.buildkite.com/direct";
        readonly accepts: readonly [{
            readonly credential: "rest_read_token";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly rest_read_token: {
            readonly type: "secret";
            readonly label: "Buildkite scoped API access token";
            readonly permissions: "Select the intended organization and only read_user and read_pipelines for the catalog check and pipeline read. The remote MCP endpoint forwards the token with its full configured scopes.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Buildkite API access token";
                readonly secret: true;
                readonly help: "In Personal Settings, open API Access Tokens, create a token, select the intended organization and choose Read User and Read Pipelines.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Buildkite";
    readonly mcp: {
        readonly url: "https://mcp.buildkite.com/direct";
        readonly auth: readonly ["bearer"];
    };
};
