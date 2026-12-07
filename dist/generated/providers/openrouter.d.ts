declare const _default: {
    readonly format: 1;
    readonly id: "openrouter";
    readonly name: "OpenRouter";
    readonly endpoints: {
        readonly "anthropic-messages": "https://openrouter.ai/api";
        readonly "openai-completions": null;
    };
    readonly auth: {
        readonly kind: "bearer";
    };
    readonly reference: {
        readonly domain: "openrouter.ai";
        readonly kind: "gateway";
        readonly speaks: readonly [{
            readonly format: "openai-completions";
            readonly base_url: "https://openrouter.ai/api/v1";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {key}";
            };
        }];
        readonly models: {
            readonly request: "GET https://openrouter.ai/api/v1/models";
            readonly id: "{id}";
            readonly name: "{name}";
            readonly context_window: "{context_length}";
            readonly max_output: "{top_provider.max_completion_tokens}";
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "OpenRouter API key";
                readonly permissions: "Calls to any model OpenRouter routes to, paid from the key's credits.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                }];
            };
        };
        readonly sources: {
            readonly speaks: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://openrouter.ai/docs/api_reference/authentication", "https://openrouter.ai/docs/api/api-reference/api-keys/get-current-api-key"];
            };
        };
    };
};
export default _default;
