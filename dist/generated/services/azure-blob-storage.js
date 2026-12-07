export default {
    "format": 1,
    "id": "azure-blob-storage",
    "name": "Azure Blob Storage",
    "reference": {
        "domain": "azure.microsoft.com",
        "categories": [
            "storage"
        ],
        "settings": [
            {
                "id": "subscription_id",
                "label": "Azure subscription ID",
                "placeholder": "00000000-0000-0000-0000-000000000000",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
                "help": "Copy the subscription ID for the storage account from its Azure portal overview."
            },
            {
                "id": "resource_group",
                "label": "Azure resource group",
                "pattern": "^(?!.*\\.$)[A-Za-z0-9_.()-]{1,90}$",
                "help": "Enter the resource group's name. This setup accepts letters, digits, dots, underscores, hyphens, and parentheses."
            },
            {
                "id": "account_name",
                "label": "Storage account name",
                "pattern": "^[a-z0-9]{3,24}$",
                "help": "Enter the name of a storage account with a Blob service in the Azure public cloud."
            }
        ],
        "credentials": {
            "arm_access_token": {
                "type": "secret",
                "label": "Azure Resource Manager access token",
                "permissions": "Use a Microsoft Entra access token for Azure Resource Manager. Grant Microsoft.Storage/storageAccounts/read on this account, for example by assigning Reader at the account scope. The credential check does not establish blob-data access.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Resource Manager access token",
                        "secret": true,
                        "help": "Use an unexpired Resource Manager token from your Microsoft Entra sign-in. Azure CLI's az account get-access-token uses Azure Resource Manager by default."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://management.azure.com",
                "url": "https://learn.microsoft.com/en-us/rest/api/storagerp/storage-accounts/get-properties?view=rest-storagerp-2025-06-01",
                "accepts": [
                    {
                        "credential": "arm_access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /subscriptions/{subscription_id}/resourceGroups/{resource_group}/providers/Microsoft.Storage/storageAccounts/{account_name}?api-version=2025-06-01",
                    "response_fields": [
                        "id",
                        "name"
                    ],
                    "account": "{id}"
                },
                "actions": [
                    {
                        "name": "get_storage_account_properties",
                        "request": "GET /subscriptions/{subscription_id}/resourceGroups/{resource_group}/providers/Microsoft.Storage/storageAccounts/{account_name}?api-version=2025-06-01",
                        "summary": "Read one configured storage account's Azure Resource Manager properties, including its Blob endpoint, when provisioned."
                    }
                ]
            }
        },
        "sources": {
            "authorization": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/manage-resources-rest",
                    "https://learn.microsoft.com/en-us/cli/azure/account#az-account-get-access-token",
                    "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/general#reader",
                    "https://learn.microsoft.com/en-us/azure/role-based-access-control/permissions/storage#microsoftstorage"
                ],
                "quote": "Microsoft.Storage/storageAccounts/read"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/rest/api/storagerp/storage-accounts/get-properties?view=rest-storagerp-2025-06-01",
                    "https://learn.microsoft.com/en-us/rest/api/storagerp/srp_json_get_storage_account_properties",
                    "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/resource-name-rules"
                ],
                "quote": "The ListKeys operation should be used to retrieve storage keys."
            },
            "data_plane": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/rest/api/storageservices/list-containers2",
                    "https://learn.microsoft.com/en-us/rest/api/storageservices/get-blob-properties",
                    "https://learn.microsoft.com/en-us/azure/storage/blobs/authorize-access-azure-active-directory"
                ],
                "quote": "Storage Blob Data Reader"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/tools/azure-storage",
                    "https://github.com/microsoft/mcp/blob/main/servers/Azure.Mcp.Server/README.md"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/azure/event-grid/event-schema-blob-storage",
                    "https://learn.microsoft.com/en-us/azure/event-grid/end-point-validation-event-grid-events-schema",
                    "https://learn.microsoft.com/en-us/azure/event-grid/secure-webhook-delivery"
                ],
                "quote": "Microsoft.Storage.BlobCreated"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.azure_blob_owner_arm_and_data_plane",
                "detail": "Azure Resource Manager's subscription list returned 401 anonymously. The example account route returned SubscriptionNotFound for its fixture subscription. Owner authentication for the one-account read is pending. Blob-service REST uses a different token audience and grant, and its List Containers response is XML. Blob headers and reads need a separate data-plane setup. The catalog does not retrieve keys or blob content."
            },
            {
                "surface": "mcp",
                "needs": "mcp.azure_blob_hosted_storage_endpoint",
                "detail": "Microsoft Azure MCP documents Azure Storage tools and self-hosting a configured remote server. A public Microsoft-hosted storage-specific MCP endpoint and authenticated admission remain unqualified."
            },
            {
                "surface": "events",
                "needs": "events.azure_blob_event_grid_authenticated_delivery",
                "detail": "Azure Event Grid delivers BlobCreated and other storage events through a separately configured subscription. Event Grid schema webhook validation uses a challenge, and Microsoft Entra delivery authentication separately verifies the caller. Registration, payload identity, and owner delivery need end-to-end qualification."
            }
        ]
    }
};
