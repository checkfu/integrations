declare const _default: {
    readonly format: 1;
    readonly id: "google-gemini";
    readonly name: "Google Gemini API";
    readonly reference: {
        readonly domain: "google.com";
        readonly environment: "GEMINI_API_KEY";
        readonly key_prefix: null;
        readonly kind: "direct";
        readonly speaks: readonly [{
            readonly format: "gemini-generate-content";
            readonly base_url: "https://generativelanguage.googleapis.com/v1beta";
            readonly send: {
                readonly header: "x-goog-api-key";
                readonly value: "{key}";
            };
        }, {
            readonly format: "openai-completions";
            readonly base_url: "https://generativelanguage.googleapis.com/v1beta/openai";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {key}";
            };
        }];
        readonly models: {
            readonly request: "GET https://generativelanguage.googleapis.com/v1beta/openai/models";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {key}";
            };
            readonly id: "{id}";
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Gemini API key";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create one in Google AI Studio.";
                }];
            };
        };
        readonly sources: {
            readonly credential_conventions: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://aistudio.google.com/docs/get-started"];
            };
            readonly speaks: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://aistudio.google.com/docs/openai.md"];
            };
            readonly native: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://aistudio.google.com/api-reference.md", "https://aistudio.google.com/api-reference/generate-content/generate-content.md"];
            };
            readonly models: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://aistudio.google.com/api-reference/models.md", "https://aistudio.google.com/docs/api-key.md"];
            };
        };
    };
};
export default _default;
