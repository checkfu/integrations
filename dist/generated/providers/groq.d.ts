declare const _default: {
    readonly format: 1;
    readonly id: "groq";
    readonly name: "Groq";
    readonly reference: {
        readonly domain: "groq.com";
        readonly environment: "GROQ_API_KEY";
        readonly key_prefix: "gsk_";
        readonly kind: "direct";
        readonly speaks: readonly [{
            readonly format: "openai-completions";
            readonly base_url: "https://api.groq.com/openai/v1";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {key}";
            };
        }];
        readonly models: {
            readonly request: "GET https://api.groq.com/openai/v1/models";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {key}";
            };
            readonly id: "{id}";
            readonly context_window: "{context_window}";
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Groq API key";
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
                readonly from: readonly ["https://console.groq.com/docs/quickstart", "https://console.groq.com/docs/production-readiness/security-onboarding"];
            };
            readonly speaks: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://console.groq.com/docs/openai", "https://console.groq.com/docs/models"];
            };
            readonly models: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://console.groq.com/docs/api-reference.md"];
            };
        };
    };
};
export default _default;
