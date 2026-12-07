export default {
    "format": 1,
    "id": "azure-openai",
    "name": "Azure OpenAI",
    "reference": {
        "domain": "azure.microsoft.com",
        "categories": [
            "infrastructure"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Azure OpenAI resource hostname",
                "placeholder": "example-resource.openai.azure.com",
                "pattern": "^[a-z0-9][a-z0-9-]{0,61}[a-z0-9]\\.openai\\.azure\\.com$",
                "host": {
                    "suffixes": [
                        "openai.azure.com"
                    ]
                },
                "help": "Copy the Azure OpenAI resource hostname from Keys and Endpoint, without the scheme or path."
            },
            {
                "id": "model_id",
                "label": "Model identifier",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$",
                "help": "Enter one model identifier returned by the selected resource's Models API using letters, numbers, periods, underscores, or hyphens."
            }
        ],
        "credentials": {
            "resource_api_key": {
                "type": "secret",
                "label": "Azure OpenAI resource API key",
                "permissions": "Use the key from the selected Azure OpenAI resource with local authentication enabled. Store it in host credential custody scoped to that resource. A resource key can authorize operations beyond this catalog's model metadata read.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Resource API key",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{host}/openai/v1",
                "url": "https://learn.microsoft.com/en-us/rest/api/microsoft-foundry/azureopenai/models",
                "accepts": [
                    {
                        "credential": "resource_api_key",
                        "send": {
                            "header": "api-key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /models/{model_id}",
                    "expect": {
                        "object": "model"
                    },
                    "response_fields": [
                        "id",
                        "owned_by",
                        "created"
                    ]
                },
                "actions": [
                    {
                        "name": "get_model_metadata",
                        "request": "GET /models/{model_id}",
                        "summary": "Read the identifier, timestamp, and owner of the configured model offering on the selected Azure OpenAI resource."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/rest/api/microsoft-foundry/azureopenai/models",
                    "https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/configure-entra-id",
                    "https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/role-based-access-control"
                ],
                "quote": "Pass your API key in the api-key header."
            },
            "endpoint": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/endpoints",
                    "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/resource-name-rules"
                ],
                "quote": "https://<resource-name>.openai.azure.com/openai/v1/"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/rest/api/microsoft-foundry/azureopenai/models"
                ],
                "quote": "GET {endpoint}/openai/v1/models/{model}"
            },
            "openapi": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/azure/api-management/azure-openai-api-from-specification",
                    "https://raw.githubusercontent.com/Azure/azure-rest-api-specs/main/specification/cognitiveservices/data-plane/OpenAIInference/stable/2024-10-21/inference.json"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/tools/azure-foundry"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/monitor-models"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.azure_openai_owner_model_receipt",
                "detail": "This metadata read is scoped to one model offering on the configured Azure OpenAI resource. The response's owned_by field identifies the model owner. The check does not use it as an Azure tenant or caller identity. A positive receipt with an owner-authorized resource key remains unverified. The versioned Azure OpenAPI document covers deployment-scoped inference and is separate from the v1 metadata read. No OpenAPI import is qualified."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.azure_openai_resource_binding",
                "detail": "Microsoft Entra authorization uses the Cognitive Services audience https://cognitiveservices.azure.com/.default and resource-scoped Azure permissions. Resources can disable local key authentication. Inference on this endpoint needs an Azure model deployment and uses its deployment name as model, separate from the model identifier in the metadata API. Host custody and rotation for Entra tokens and tenant-checked inference remain unqualified. This is separate from the direct OpenAI provider."
            },
            {
                "surface": "mcp",
                "needs": "mcp.azure_openai_foundry_tool_access",
                "detail": "Microsoft's Azure MCP Server includes Foundry deployment and inference tools. The configured Azure OpenAI v1 URL is its REST data plane. A resource-bound MCP setup and approved tools are unverified for this entry."
            },
            {
                "surface": "events",
                "needs": "events.azure_openai_diagnostic_delivery",
                "detail": "Azure Monitor can collect Azure OpenAI diagnostics after configuring a destination. A direct signed Azure OpenAI callback and registration and delivery lifecycle remain unqualified."
            }
        ]
    }
};
