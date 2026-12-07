declare const _default: {
    readonly format: 1;
    readonly id: "deepseek";
    readonly name: "DeepSeek";
    readonly reference: {
        readonly domain: "deepseek.com";
        readonly environment: "DEEPSEEK_API_KEY";
        readonly key_prefix: null;
        readonly kind: "direct";
        readonly speaks: readonly [{
            readonly format: "openai-completions";
            readonly base_url: "https://api.deepseek.com";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {key}";
            };
        }, {
            readonly format: "anthropic-messages";
            readonly base_url: "https://api.deepseek.com/anthropic";
            readonly send: {
                readonly header: "x-api-key";
                readonly value: "{key}";
            };
        }];
        readonly models: {
            readonly request: "GET https://api.deepseek.com/models";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {key}";
            };
            readonly id: "{id}";
            readonly name: "{name}";
            readonly context_window: "{context_window}";
            readonly max_output: "{max_output_tokens}";
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "DeepSeek API key";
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
                readonly from: readonly ["https://api-docs.deepseek.com/"];
            };
            readonly speaks: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://api-docs.deepseek.com/", "https://api-docs.deepseek.com/api/list-models"];
            };
            readonly models: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://api-docs.deepseek.com/api/list-models"];
            };
        };
    };
};
export default _default;
