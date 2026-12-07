declare const _default: {
    readonly name: "CircleCI";
    readonly mcp: {
        readonly url: "https://mcp.circleci.com/v1/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "api_token";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly api_token: {
            readonly type: "secret";
            readonly label: "Personal API token";
            readonly permissions: "Everything its owner can do in CircleCI: tokens created manually in the web app grant full read and write permissions. Works on the API and on the hosted MCP server.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Personal API token";
                readonly secret: true;
                readonly help: "In the CircleCI application open User settings, then Personal API Tokens, and select Create New Token. Copy it at once, it cannot be shown again.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "CircleCI";
    readonly mcp: {
        readonly url: "https://mcp.circleci.com/v1/mcp";
        readonly auth: readonly ["bearer"];
    };
};
