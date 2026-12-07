declare const _default: {
    readonly format: 1;
    readonly id: "azure-openai";
    readonly name: "Azure OpenAI";
    readonly reference: {
        readonly domain: "azure.microsoft.com";
        readonly categories: readonly ["infrastructure"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Azure OpenAI resource hostname";
            readonly placeholder: "example-resource.openai.azure.com";
            readonly pattern: "^[a-z0-9][a-z0-9-]{0,61}[a-z0-9]\\.openai\\.azure\\.com$";
            readonly host: {
                readonly suffixes: readonly ["openai.azure.com"];
            };
            readonly help: "Copy the Azure OpenAI resource hostname from Keys and Endpoint, without the scheme or path.";
        }, {
            readonly id: "model_id";
            readonly label: "Model identifier";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$";
            readonly help: "Enter one model identifier returned by the selected resource's Models API using letters, numbers, periods, underscores, or hyphens.";
        }];
        readonly credentials: {
            readonly resource_api_key: {
                readonly type: "secret";
                readonly label: "Azure OpenAI resource API key";
                readonly permissions: "Use the key from the selected Azure OpenAI resource with local authentication enabled. Store it in host credential custody scoped to that resource. A resource key can authorize operations beyond this catalog's model metadata read.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Resource API key";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{host}/openai/v1";
                readonly url: "https://learn.microsoft.com/en-us/rest/api/microsoft-foundry/azureopenai/models";
                readonly accepts: readonly [{
                    readonly credential: "resource_api_key";
                    readonly send: {
                        readonly header: "api-key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /models/{model_id}";
                    readonly expect: {
                        readonly object: "model";
                    };
                    readonly response_fields: readonly ["id", "owned_by", "created"];
                };
                readonly actions: readonly [{
                    readonly name: "get_model_metadata";
                    readonly request: "GET /models/{model_id}";
                    readonly summary: "Read the identifier, timestamp, and owner of the configured model offering on the selected Azure OpenAI resource.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/rest/api/microsoft-foundry/azureopenai/models", "https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/configure-entra-id", "https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/role-based-access-control"];
                readonly quote: "Pass your API key in the api-key header.";
            };
            readonly endpoint: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/endpoints", "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/resource-name-rules"];
                readonly quote: "https://<resource-name>.openai.azure.com/openai/v1/";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/rest/api/microsoft-foundry/azureopenai/models"];
                readonly quote: "GET {endpoint}/openai/v1/models/{model}";
            };
            readonly openapi: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/azure/api-management/azure-openai-api-from-specification", "https://raw.githubusercontent.com/Azure/azure-rest-api-specs/main/specification/cognitiveservices/data-plane/OpenAIInference/stable/2024-10-21/inference.json"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/tools/azure-foundry"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/monitor-models"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.azure_openai_owner_model_receipt";
            readonly detail: "This metadata read is scoped to one model offering on the configured Azure OpenAI resource. The response's owned_by field identifies the model owner. The check does not use it as an Azure tenant or caller identity. A positive receipt with an owner-authorized resource key remains unverified. The versioned Azure OpenAPI document covers deployment-scoped inference and is separate from the v1 metadata read. No OpenAPI import is qualified.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.azure_openai_resource_binding";
            readonly detail: "Microsoft Entra authorization uses the Cognitive Services audience https://cognitiveservices.azure.com/.default and resource-scoped Azure permissions. Resources can disable local key authentication. Inference on this endpoint needs an Azure model deployment and uses its deployment name as model, separate from the model identifier in the metadata API. Host custody and rotation for Entra tokens and tenant-checked inference remain unqualified. This is separate from the direct OpenAI provider.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.azure_openai_foundry_tool_access";
            readonly detail: "Microsoft's Azure MCP Server includes Foundry deployment and inference tools. The configured Azure OpenAI v1 URL is its REST data plane. A resource-bound MCP setup and approved tools are unverified for this entry.";
        }, {
            readonly surface: "events";
            readonly needs: "events.azure_openai_diagnostic_delivery";
            readonly detail: "Azure Monitor can collect Azure OpenAI diagnostics after configuring a destination. A direct signed Azure OpenAI callback and registration and delivery lifecycle remain unqualified.";
        }];
    };
};
export default _default;
