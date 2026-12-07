declare const _default: {
    readonly name: "Hugging Face";
    readonly mcp: {
        readonly url: "https://huggingface.co/mcp";
        readonly accepts: readonly [{
            readonly credential: "hub_token";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly hub_token: {
            readonly type: "secret";
            readonly label: "Hugging Face Hub read token";
            readonly permissions: "Use a read or fine-grained token limited to the repositories you need.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "User access token";
                readonly secret: true;
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Hugging Face";
    readonly mcp: {
        readonly url: "https://huggingface.co/mcp";
        readonly auth: readonly ["bearer"];
    };
};
