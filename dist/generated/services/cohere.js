export default {
    "format": 1,
    "id": "cohere",
    "name": "Cohere",
    "reference": {
        "domain": "cohere.com",
        "categories": [
            "infrastructure"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Cohere Platform API key",
                "permissions": "Use a key for the Cohere Platform API. Trial, production, and evaluation keys have different limits and eligibility for inference. The catalog checks key validity and reads model metadata.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Copy a Cohere API key from API Keys in the Cohere dashboard."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.cohere.com/v1",
                "url": "https://docs.cohere.com/v2/reference/get-model",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "POST /check-api-key",
                    "expect": {
                        "valid": true
                    }
                },
                "actions": [
                    {
                        "name": "get_model_metadata",
                        "request": "GET /models/{model_id}",
                        "summary": "Read one listed model's metadata, including its name, API compatibility, context length, tokenizer URL, model status flags, features, and sampling defaults when returned.",
                        "input": {
                            "model_id": {
                                "type": "string",
                                "required": true,
                                "enum": [
                                    "command-a-03-2025",
                                    "rerank-v5.0-fast"
                                ],
                                "description": "Select the published identifier for Command A or Rerank 5 Fast."
                            }
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cohere.com/v2/reference/check-api-key",
                    "https://docs.cohere.com/docs/rate-limits"
                ],
                "quote": "Checks that the api key in the Authorization header is valid and active"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cohere.com/v2/reference/get-model",
                    "https://docs.cohere.com/v2/docs/models",
                    "https://raw.githubusercontent.com/cohere-ai/cohere-developer-experience/main/cohere-openapi.yaml",
                    "https://cohere.com/pricing"
                ],
                "quote": "Returns the details of a model, provided its name."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cohere.com/docs/welcome",
                    "https://cohere.com/blog/north-ga"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cohere.com/v2/reference/listevents"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.cohere_owner_key_and_openapi_projection",
                "detail": "The key check returned HTTP 200 with valid false anonymously. Both selected model metadata routes returned 401 anonymously. Successful owner-key validation and metadata access remain unverified. The upstream OpenAPI also includes inference and management operations. This catalog action fixes the model choices to published base model IDs."
            },
            {
                "surface": "mcp",
                "needs": "mcp.cohere_platform_endpoint",
                "detail": "Cohere documents North connecting to external MCP servers. A hosted MCP endpoint for the Cohere Platform API remains unverified."
            },
            {
                "surface": "events",
                "needs": "events.cohere_delivery_proof",
                "detail": "Cohere documents a paginated read of fine-tuning status history. Webhook registration and signed delivery remain unverified."
            }
        ]
    }
};
