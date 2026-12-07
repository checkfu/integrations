declare const _default: {
    readonly format: 1;
    readonly id: "vercel-ai-gateway";
    readonly name: "Vercel AI Gateway";
    readonly reference: {
        readonly domain: "vercel.com";
        readonly environment: "AI_GATEWAY_API_KEY";
        readonly key_prefix: null;
        readonly kind: "gateway";
        readonly speaks: readonly [{
            readonly format: "openai-completions";
            readonly base_url: "https://ai-gateway.vercel.sh/v1";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {key}";
            };
        }, {
            readonly format: "anthropic-messages";
            readonly base_url: "https://ai-gateway.vercel.sh";
            readonly send: {
                readonly header: "x-api-key";
                readonly value: "{key}";
            };
        }];
        readonly models: {
            readonly request: "GET https://ai-gateway.vercel.sh/v1/models";
            readonly id: "{id}";
            readonly name: "{name}";
            readonly context_window: "{context_window}";
            readonly max_output: "{max_tokens}";
            readonly only: {
                readonly type: "language";
            };
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "AI Gateway API key";
                readonly permissions: "Calls to any model the gateway routes to, billed to the key's Vercel team.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create one under AI Gateway, API keys, in your Vercel team.";
                }];
            };
        };
        readonly sources: {
            readonly credential_conventions: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://vercel.com/docs/ai-gateway/authentication-and-byok"];
            };
            readonly speaks: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://vercel.com/docs/ai-gateway/sdks-and-apis/openai-chat-completions", "https://vercel.com/docs/ai-gateway/sdks-and-apis/anthropic-messages-api"];
            };
        };
    };
};
export default _default;
