declare const _default: {
    readonly format: 1;
    readonly id: "together";
    readonly name: "Together AI";
    readonly reference: {
        readonly domain: "together.ai";
        readonly environment: "TOGETHER_API_KEY";
        readonly key_prefix: null;
        readonly kind: "gateway";
        readonly speaks: readonly [{
            readonly format: "openai-completions";
            readonly base_url: "https://api.together.ai/v1";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {key}";
            };
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Together API key";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                }];
            };
        };
        readonly sources: {
            readonly credential_conventions: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.together.ai/docs/quickstart"];
            };
            readonly speaks: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.together.ai/docs/inference/openai-compatibility"];
            };
            readonly models: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.together.ai/docs/inference/messages-api.md", "https://docs.together.ai/openapi.yaml"];
            };
        };
    };
};
export default _default;
