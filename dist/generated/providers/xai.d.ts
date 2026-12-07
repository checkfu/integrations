declare const _default: {
    readonly format: 1;
    readonly id: "xai";
    readonly name: "xAI";
    readonly reference: {
        readonly domain: "x.ai";
        readonly environment: "XAI_API_KEY";
        readonly key_prefix: null;
        readonly kind: "direct";
        readonly speaks: readonly [{
            readonly format: "openai-responses";
            readonly base_url: "https://api.x.ai/v1";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {key}";
            };
        }];
        readonly models: {
            readonly request: "GET https://api.x.ai/v1/language-models";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {key}";
            };
            readonly items: "models";
            readonly id: "{id}";
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "xAI API key";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create one in the xAI console.";
                }];
            };
        };
        readonly sources: {
            readonly credential_conventions: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.grok.com/developers/quickstart"];
            };
            readonly speaks: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.x.ai/developers/rest-api-reference/inference/responses"];
            };
            readonly models: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.x.ai/developers/rest-api-reference/inference/models.md"];
            };
        };
    };
};
export default _default;
