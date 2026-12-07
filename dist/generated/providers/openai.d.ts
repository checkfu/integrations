declare const _default: {
    readonly format: 1;
    readonly id: "openai";
    readonly name: "OpenAI";
    readonly reference: {
        readonly domain: "openai.com";
        readonly environment: "OPENAI_API_KEY";
        readonly key_prefix: null;
        readonly kind: "direct";
        readonly speaks: readonly [{
            readonly format: "openai-responses";
            readonly base_url: "https://api.openai.com/v1";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {key}";
            };
        }, {
            readonly format: "openai-completions";
            readonly base_url: "https://api.openai.com/v1";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {key}";
            };
        }];
        readonly models: {
            readonly request: "GET https://api.openai.com/v1/models";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {key}";
            };
            readonly id: "{id}";
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "OpenAI API key";
                readonly permissions: "Everything the key's project allows. Usage is billed to that project.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create one on the API keys page of the OpenAI platform.";
                }];
            };
        };
        readonly sources: {
            readonly credential_conventions: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.openai.com/api/docs/quickstart"];
            };
            readonly speaks: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://platform.openai.com/docs/api-reference/authentication", "https://raw.githubusercontent.com/openai/openai-openapi/refs/heads/manual_spec/openapi.yaml"];
            };
        };
    };
};
export default _default;
