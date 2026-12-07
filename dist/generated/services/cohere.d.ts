declare const _default: {
    readonly format: 1;
    readonly id: "cohere";
    readonly name: "Cohere";
    readonly reference: {
        readonly domain: "cohere.com";
        readonly categories: readonly ["infrastructure"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Cohere Platform API key";
                readonly permissions: "Use a key for the Cohere Platform API. Trial, production, and evaluation keys have different limits and eligibility for inference. The catalog checks key validity and reads model metadata.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Copy a Cohere API key from API Keys in the Cohere dashboard.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.cohere.com/v1";
                readonly url: "https://docs.cohere.com/v2/reference/get-model";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "POST /check-api-key";
                    readonly expect: {
                        readonly valid: true;
                    };
                };
                readonly actions: readonly [{
                    readonly name: "get_model_metadata";
                    readonly request: "GET /models/{model_id}";
                    readonly summary: "Read one listed model's metadata, including its name, API compatibility, context length, tokenizer URL, model status flags, features, and sampling defaults when returned.";
                    readonly input: {
                        readonly model_id: {
                            readonly type: "string";
                            readonly required: true;
                            readonly enum: readonly ["command-a-03-2025", "rerank-v5.0-fast"];
                            readonly description: "Select the published identifier for Command A or Rerank 5 Fast.";
                        };
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.cohere.com/v2/reference/check-api-key", "https://docs.cohere.com/docs/rate-limits"];
                readonly quote: "Checks that the api key in the Authorization header is valid and active";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.cohere.com/v2/reference/get-model", "https://docs.cohere.com/v2/docs/models", "https://raw.githubusercontent.com/cohere-ai/cohere-developer-experience/main/cohere-openapi.yaml", "https://cohere.com/pricing"];
                readonly quote: "Returns the details of a model, provided its name.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.cohere.com/docs/welcome", "https://cohere.com/blog/north-ga"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.cohere.com/v2/reference/listevents"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.cohere_owner_key_and_openapi_projection";
            readonly detail: "The key check returned HTTP 200 with valid false anonymously. Both selected model metadata routes returned 401 anonymously. Successful owner-key validation and metadata access remain unverified. The upstream OpenAPI also includes inference and management operations. This catalog action fixes the model choices to published base model IDs.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.cohere_platform_endpoint";
            readonly detail: "Cohere documents North connecting to external MCP servers. A hosted MCP endpoint for the Cohere Platform API remains unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.cohere_delivery_proof";
            readonly detail: "Cohere documents a paginated read of fine-tuning status history. Webhook registration and signed delivery remain unverified.";
        }];
    };
};
export default _default;
