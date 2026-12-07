declare const _default: {
    readonly format: 1;
    readonly id: "cloudflare-workers-ai";
    readonly name: "Cloudflare Workers AI";
    readonly reference: {
        readonly domain: "cloudflare.com";
        readonly environment: "CLOUDFLARE_API_KEY";
        readonly key_prefix: null;
        readonly kind: "direct";
        readonly speaks: readonly [{
            readonly format: "openai-completions";
            readonly base_url: "https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/v1";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
        readonly settings: readonly [{
            readonly id: "account_id";
            readonly label: "Cloudflare account ID";
            readonly help: "Shown on the Workers AI page of the Cloudflare dashboard.";
        }];
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Cloudflare API token";
                readonly permissions: "What the token was created with. Running models needs Workers AI access on the account.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                }];
            };
        };
        readonly sources: {
            readonly credential_conventions: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.cloudflare.com/workers-ai/configuration/open-ai-compatibility/"];
            };
            readonly speaks: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.cloudflare.com/workers-ai/configuration/open-ai-compatibility/", "https://developers.cloudflare.com/api/resources/ai/subresources/models/methods/list/"];
            };
        };
    };
};
export default _default;
