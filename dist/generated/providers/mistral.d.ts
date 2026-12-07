declare const _default: {
    readonly format: 1;
    readonly id: "mistral";
    readonly name: "Mistral AI";
    readonly reference: {
        readonly domain: "mistral.ai";
        readonly environment: "MISTRAL_API_KEY";
        readonly key_prefix: null;
        readonly kind: "direct";
        readonly speaks: readonly [{
            readonly format: "openai-completions";
            readonly base_url: "https://api.mistral.ai/openai/v1";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {key}";
            };
        }, {
            readonly format: "openai-responses";
            readonly base_url: "https://api.mistral.ai/v1";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {key}";
            };
        }];
        readonly models: {
            readonly request: "GET https://api.mistral.ai/v1/models";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {key}";
            };
            readonly id: "{id}";
            readonly name: "{name}";
            readonly context_window: "{max_context_length}";
            readonly only: {
                readonly "capabilities.completion_chat": true;
            };
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Mistral API key";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create one in Mistral's Studio console, under API Keys.";
                }];
            };
        };
        readonly sources: {
            readonly credential_conventions: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.mistral.ai/getting-started/quickstarts/studio/activate-and-generate-api-key"];
            };
            readonly speaks: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.mistral.ai/llms/inference/conversations/chat-completion/llms.txt", "https://docs.mistral.ai/llms/inference/conversations/responses/llms.txt", "https://docs.mistral.ai/llms/getting-started/quickstarts/studio/activate-and-generate-api-key/llms.txt"];
            };
            readonly models: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.mistral.ai/openapi.yaml"];
            };
        };
    };
};
export default _default;
