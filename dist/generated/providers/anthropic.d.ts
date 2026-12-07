declare const _default: {
    readonly format: 1;
    readonly id: "anthropic";
    readonly name: "Anthropic";
    readonly endpoints: {
        readonly "anthropic-messages": null;
    };
    readonly auth: {
        readonly kind: "api_key_header";
        readonly header: "x-api-key";
    };
    readonly reference: {
        readonly domain: "anthropic.com";
        readonly kind: "direct";
        readonly speaks: readonly [{
            readonly format: "anthropic-messages";
            readonly base_url: "https://api.anthropic.com";
            readonly send: {
                readonly header: "x-api-key";
                readonly value: "{key}";
            };
        }];
        readonly models: {
            readonly request: "GET https://api.anthropic.com/v1/models";
            readonly send: {
                readonly header: "x-api-key";
                readonly value: "{key}";
            };
            readonly headers: {
                readonly "anthropic-version": "2026-10-21";
            };
            readonly id: "{id}";
            readonly name: "{display_name}";
            readonly context_window: "{max_input_tokens}";
            readonly max_output: "{max_tokens}";
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Anthropic API key";
                readonly permissions: "Everything the key's workspace allows. Usage is billed to that workspace.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create one in the Claude Console, under API keys.";
                }];
            };
        };
        readonly sources: {
            readonly speaks: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://platform.claude.com/docs/en/api/overview", "https://platform.claude.com/docs/en/api/models/list"];
            };
            readonly models: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://platform.claude.com/docs/en/api/models/list.md"];
            };
        };
    };
};
export default _default;
