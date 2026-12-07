declare const _default: {
    readonly format: 1;
    readonly id: "cloudflare-ai-gateway";
    readonly name: "Cloudflare AI Gateway";
    readonly reference: {
        readonly domain: "cloudflare.com";
        readonly environment: "CLOUDFLARE_API_TOKEN";
        readonly key_prefix: null;
        readonly kind: "gateway";
        readonly speaks: readonly [{
            readonly format: "openai-completions";
            readonly base_url: "https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/compat";
            readonly send: {
                readonly header: "cf-aig-authorization";
                readonly value: "Bearer {token}";
            };
        }, {
            readonly format: "anthropic-messages";
            readonly base_url: "https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/anthropic";
            readonly send: {
                readonly header: "cf-aig-authorization";
                readonly value: "Bearer {token}";
            };
        }];
        readonly settings: readonly [{
            readonly id: "account_id";
            readonly label: "Cloudflare account ID";
        }, {
            readonly id: "gateway_id";
            readonly label: "Gateway name";
            readonly help: "The name of the gateway in the AI Gateway section of the Cloudflare dashboard.";
        }];
        readonly credentials: {
            readonly gateway_token: {
                readonly type: "secret";
                readonly label: "Cloudflare API token for the gateway";
                readonly permissions: "Lets requests through an authenticated gateway. What the upstream model costs is paid by the keys stored in the gateway or by Cloudflare's unified billing, not by this token.";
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
                readonly from: readonly ["https://developers.cloudflare.com/ai-gateway/configuration/authentication/"];
            };
            readonly speaks: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.cloudflare.com/ai-gateway/usage/chat-completion/", "https://developers.cloudflare.com/ai-gateway/configuration/authentication/", "https://developers.cloudflare.com/ai-gateway/usage/providers/anthropic/"];
            };
        };
    };
};
export default _default;
