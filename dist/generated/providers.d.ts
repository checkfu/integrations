export declare const providers: {
    readonly anthropic: {
        readonly name: "Anthropic";
        readonly routes: {
            readonly "anthropic-messages": {
                readonly base_url: "https://api.anthropic.com";
                readonly send: {
                    readonly header: "x-api-key";
                    readonly value: "{key}";
                };
            };
        };
        readonly environment: "ANTHROPIC_API_KEY";
        readonly key_prefix: "sk-ant-";
    };
    readonly "cloudflare-ai-gateway": {
        readonly name: "Cloudflare AI Gateway";
        readonly routes: {
            readonly "openai-completions": {
                readonly base_url: "https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/compat";
                readonly send: {
                    readonly header: "cf-aig-authorization";
                    readonly value: "Bearer {token}";
                };
            };
            readonly "anthropic-messages": {
                readonly base_url: "https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/anthropic";
                readonly send: {
                    readonly header: "cf-aig-authorization";
                    readonly value: "Bearer {token}";
                };
            };
        };
        readonly settings: readonly [{
            readonly id: "account_id";
            readonly label: "Cloudflare account ID";
        }, {
            readonly id: "gateway_id";
            readonly label: "Gateway name";
            readonly help: "The name of the gateway in the AI Gateway section of the Cloudflare dashboard.";
        }];
        readonly environment: "CLOUDFLARE_API_TOKEN";
        readonly key_prefix: null;
    };
    readonly "cloudflare-workers-ai": {
        readonly name: "Cloudflare Workers AI";
        readonly routes: {
            readonly "openai-completions": {
                readonly base_url: "https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/v1";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            };
        };
        readonly settings: readonly [{
            readonly id: "account_id";
            readonly label: "Cloudflare account ID";
            readonly help: "Shown on the Workers AI page of the Cloudflare dashboard.";
        }];
        readonly environment: "CLOUDFLARE_API_KEY";
        readonly key_prefix: null;
    };
    readonly deepseek: {
        readonly name: "DeepSeek";
        readonly routes: {
            readonly "openai-completions": {
                readonly base_url: "https://api.deepseek.com";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            };
            readonly "anthropic-messages": {
                readonly base_url: "https://api.deepseek.com/anthropic";
                readonly send: {
                    readonly header: "x-api-key";
                    readonly value: "{key}";
                };
            };
        };
        readonly environment: "DEEPSEEK_API_KEY";
        readonly key_prefix: null;
    };
    readonly "google-gemini": {
        readonly name: "Google Gemini API";
        readonly routes: {
            readonly "gemini-generate-content": {
                readonly base_url: "https://generativelanguage.googleapis.com/v1beta";
                readonly send: {
                    readonly header: "x-goog-api-key";
                    readonly value: "{key}";
                };
            };
            readonly "openai-completions": {
                readonly base_url: "https://generativelanguage.googleapis.com/v1beta/openai";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            };
        };
        readonly environment: "GEMINI_API_KEY";
        readonly key_prefix: null;
    };
    readonly groq: {
        readonly name: "Groq";
        readonly routes: {
            readonly "openai-completions": {
                readonly base_url: "https://api.groq.com/openai/v1";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            };
        };
        readonly environment: "GROQ_API_KEY";
        readonly key_prefix: "gsk_";
    };
    readonly mistral: {
        readonly name: "Mistral AI";
        readonly routes: {
            readonly "openai-completions": {
                readonly base_url: "https://api.mistral.ai/openai/v1";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            };
            readonly "openai-responses": {
                readonly base_url: "https://api.mistral.ai/v1";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            };
        };
        readonly environment: "MISTRAL_API_KEY";
        readonly key_prefix: null;
    };
    readonly openai: {
        readonly name: "OpenAI";
        readonly routes: {
            readonly "openai-responses": {
                readonly base_url: "https://api.openai.com/v1";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            };
            readonly "openai-completions": {
                readonly base_url: "https://api.openai.com/v1";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            };
        };
        readonly environment: "OPENAI_API_KEY";
        readonly key_prefix: null;
    };
    readonly openrouter: {
        readonly name: "OpenRouter";
        readonly routes: {
            readonly "openai-completions": {
                readonly base_url: "https://openrouter.ai/api/v1";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            };
            readonly "openai-responses": {
                readonly base_url: "https://openrouter.ai/api/v1";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            };
            readonly "anthropic-messages": {
                readonly base_url: "https://openrouter.ai/api";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            };
        };
        readonly environment: "OPENROUTER_API_KEY";
        readonly key_prefix: "sk-or-v1-";
    };
    readonly together: {
        readonly name: "Together AI";
        readonly routes: {
            readonly "openai-completions": {
                readonly base_url: "https://api.together.ai/v1";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            };
        };
        readonly environment: "TOGETHER_API_KEY";
        readonly key_prefix: null;
    };
    readonly "vercel-ai-gateway": {
        readonly name: "Vercel AI Gateway";
        readonly routes: {
            readonly "openai-completions": {
                readonly base_url: "https://ai-gateway.vercel.sh/v1";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            };
            readonly "anthropic-messages": {
                readonly base_url: "https://ai-gateway.vercel.sh";
                readonly send: {
                    readonly header: "x-api-key";
                    readonly value: "{key}";
                };
            };
        };
        readonly environment: "AI_GATEWAY_API_KEY";
        readonly key_prefix: null;
    };
    readonly xai: {
        readonly name: "xAI";
        readonly routes: {
            readonly "openai-responses": {
                readonly base_url: "https://api.x.ai/v1";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            };
        };
        readonly environment: "XAI_API_KEY";
        readonly key_prefix: null;
    };
};
