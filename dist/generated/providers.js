export const providers = {
    "anthropic": {
        "name": "Anthropic",
        "routes": {
            "anthropic-messages": {
                "base_url": "https://api.anthropic.com",
                "send": {
                    "header": "x-api-key",
                    "value": "{key}"
                }
            }
        },
        "environment": "ANTHROPIC_API_KEY",
        "key_prefix": "sk-ant-"
    },
    "cloudflare-ai-gateway": {
        "name": "Cloudflare AI Gateway",
        "routes": {
            "openai-completions": {
                "base_url": "https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/compat",
                "send": {
                    "header": "cf-aig-authorization",
                    "value": "Bearer {token}"
                }
            },
            "anthropic-messages": {
                "base_url": "https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/anthropic",
                "send": {
                    "header": "cf-aig-authorization",
                    "value": "Bearer {token}"
                }
            }
        },
        "settings": [
            {
                "id": "account_id",
                "label": "Cloudflare account ID"
            },
            {
                "id": "gateway_id",
                "label": "Gateway name",
                "help": "The name of the gateway in the AI Gateway section of the Cloudflare dashboard."
            }
        ],
        "environment": "CLOUDFLARE_API_TOKEN",
        "key_prefix": null
    },
    "cloudflare-workers-ai": {
        "name": "Cloudflare Workers AI",
        "routes": {
            "openai-completions": {
                "base_url": "https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {token}"
                }
            }
        },
        "settings": [
            {
                "id": "account_id",
                "label": "Cloudflare account ID",
                "help": "Shown on the Workers AI page of the Cloudflare dashboard."
            }
        ],
        "environment": "CLOUDFLARE_API_KEY",
        "key_prefix": null
    },
    "deepseek": {
        "name": "DeepSeek",
        "routes": {
            "openai-completions": {
                "base_url": "https://api.deepseek.com",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            },
            "anthropic-messages": {
                "base_url": "https://api.deepseek.com/anthropic",
                "send": {
                    "header": "x-api-key",
                    "value": "{key}"
                }
            }
        },
        "environment": "DEEPSEEK_API_KEY",
        "key_prefix": null
    },
    "google-gemini": {
        "name": "Google Gemini API",
        "routes": {
            "gemini-generate-content": {
                "base_url": "https://generativelanguage.googleapis.com/v1beta",
                "send": {
                    "header": "x-goog-api-key",
                    "value": "{key}"
                }
            },
            "openai-completions": {
                "base_url": "https://generativelanguage.googleapis.com/v1beta/openai",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            }
        },
        "environment": "GEMINI_API_KEY",
        "key_prefix": null
    },
    "groq": {
        "name": "Groq",
        "routes": {
            "openai-completions": {
                "base_url": "https://api.groq.com/openai/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            }
        },
        "environment": "GROQ_API_KEY",
        "key_prefix": "gsk_"
    },
    "mistral": {
        "name": "Mistral AI",
        "routes": {
            "openai-completions": {
                "base_url": "https://api.mistral.ai/openai/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            },
            "openai-responses": {
                "base_url": "https://api.mistral.ai/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            }
        },
        "environment": "MISTRAL_API_KEY",
        "key_prefix": null
    },
    "openai": {
        "name": "OpenAI",
        "routes": {
            "openai-responses": {
                "base_url": "https://api.openai.com/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            },
            "openai-completions": {
                "base_url": "https://api.openai.com/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            }
        },
        "environment": "OPENAI_API_KEY",
        "key_prefix": null
    },
    "openrouter": {
        "name": "OpenRouter",
        "routes": {
            "openai-completions": {
                "base_url": "https://openrouter.ai/api/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            },
            "openai-responses": {
                "base_url": "https://openrouter.ai/api/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            },
            "anthropic-messages": {
                "base_url": "https://openrouter.ai/api",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            }
        },
        "environment": "OPENROUTER_API_KEY",
        "key_prefix": "sk-or-v1-"
    },
    "together": {
        "name": "Together AI",
        "routes": {
            "openai-completions": {
                "base_url": "https://api.together.ai/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            }
        },
        "environment": "TOGETHER_API_KEY",
        "key_prefix": null
    },
    "vercel-ai-gateway": {
        "name": "Vercel AI Gateway",
        "routes": {
            "openai-completions": {
                "base_url": "https://ai-gateway.vercel.sh/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            },
            "anthropic-messages": {
                "base_url": "https://ai-gateway.vercel.sh",
                "send": {
                    "header": "x-api-key",
                    "value": "{key}"
                }
            }
        },
        "environment": "AI_GATEWAY_API_KEY",
        "key_prefix": null
    },
    "xai": {
        "name": "xAI",
        "routes": {
            "openai-responses": {
                "base_url": "https://api.x.ai/v1",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            }
        },
        "environment": "XAI_API_KEY",
        "key_prefix": null
    }
};
