export declare const providers: {
    readonly anthropic: {
        readonly name: "Anthropic";
        readonly endpoints: {
            readonly "anthropic-messages": "https://api.anthropic.com";
        };
        readonly auth: {
            readonly kind: "api_key_header";
            readonly header: "x-api-key";
        };
    };
    readonly openai: {
        readonly name: "OpenAI";
        readonly endpoints: {
            readonly "openai-responses": "https://api.openai.com/v1";
        };
        readonly auth: {
            readonly kind: "bearer";
        };
    };
    readonly openrouter: {
        readonly name: "OpenRouter";
        readonly endpoints: {
            readonly "anthropic-messages": "https://openrouter.ai/api";
            readonly "openai-completions": "https://openrouter.ai/api/v1";
        };
        readonly auth: {
            readonly kind: "bearer";
        };
    };
};
