declare const _default: {
    readonly name: "Jina AI";
    readonly mcp: {
        readonly url: "https://mcp.jina.ai/v1";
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
            readonly label: "Jina AI API key";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "API key";
                readonly secret: true;
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Jina AI";
    readonly mcp: {
        readonly url: "https://mcp.jina.ai/v1";
        readonly auth: readonly ["bearer"];
    };
};
