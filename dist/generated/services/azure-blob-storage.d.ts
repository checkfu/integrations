declare const _default: {
    readonly format: 1;
    readonly id: "azure-blob-storage";
    readonly name: "Azure Blob Storage";
    readonly reference: {
        readonly domain: "azure.microsoft.com";
        readonly categories: readonly ["storage"];
        readonly settings: readonly [{
            readonly id: "subscription_id";
            readonly label: "Azure subscription ID";
            readonly placeholder: "00000000-0000-0000-0000-000000000000";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Copy the subscription ID for the storage account from its Azure portal overview.";
        }, {
            readonly id: "resource_group";
            readonly label: "Azure resource group";
            readonly pattern: "^(?!.*\\.$)[A-Za-z0-9_.()-]{1,90}$";
            readonly help: "Enter the resource group's name. This setup accepts letters, digits, dots, underscores, hyphens, and parentheses.";
        }, {
            readonly id: "account_name";
            readonly label: "Storage account name";
            readonly pattern: "^[a-z0-9]{3,24}$";
            readonly help: "Enter the name of a storage account with a Blob service in the Azure public cloud.";
        }];
        readonly credentials: {
            readonly arm_access_token: {
                readonly type: "secret";
                readonly label: "Azure Resource Manager access token";
                readonly permissions: "Use a Microsoft Entra access token for Azure Resource Manager. Grant Microsoft.Storage/storageAccounts/read on this account, for example by assigning Reader at the account scope. The credential check does not establish blob-data access.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Resource Manager access token";
                    readonly secret: true;
                    readonly help: "Use an unexpired Resource Manager token from your Microsoft Entra sign-in. Azure CLI's az account get-access-token uses Azure Resource Manager by default.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://management.azure.com";
                readonly url: "https://learn.microsoft.com/en-us/rest/api/storagerp/storage-accounts/get-properties?view=rest-storagerp-2025-06-01";
                readonly accepts: readonly [{
                    readonly credential: "arm_access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /subscriptions/{subscription_id}/resourceGroups/{resource_group}/providers/Microsoft.Storage/storageAccounts/{account_name}?api-version=2025-06-01";
                    readonly response_fields: readonly ["id", "name"];
                    readonly account: "{id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_storage_account_properties";
                    readonly request: "GET /subscriptions/{subscription_id}/resourceGroups/{resource_group}/providers/Microsoft.Storage/storageAccounts/{account_name}?api-version=2025-06-01";
                    readonly summary: "Read one configured storage account's Azure Resource Manager properties, including its Blob endpoint, when provisioned.";
                }];
            };
        };
        readonly sources: {
            readonly authorization: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/manage-resources-rest", "https://learn.microsoft.com/en-us/cli/azure/account#az-account-get-access-token", "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/general#reader", "https://learn.microsoft.com/en-us/azure/role-based-access-control/permissions/storage#microsoftstorage"];
                readonly quote: "Microsoft.Storage/storageAccounts/read";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/rest/api/storagerp/storage-accounts/get-properties?view=rest-storagerp-2025-06-01", "https://learn.microsoft.com/en-us/rest/api/storagerp/srp_json_get_storage_account_properties", "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/resource-name-rules"];
                readonly quote: "The ListKeys operation should be used to retrieve storage keys.";
            };
            readonly data_plane: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/rest/api/storageservices/list-containers2", "https://learn.microsoft.com/en-us/rest/api/storageservices/get-blob-properties", "https://learn.microsoft.com/en-us/azure/storage/blobs/authorize-access-azure-active-directory"];
                readonly quote: "Storage Blob Data Reader";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/tools/azure-storage", "https://github.com/microsoft/mcp/blob/main/servers/Azure.Mcp.Server/README.md"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/azure/event-grid/event-schema-blob-storage", "https://learn.microsoft.com/en-us/azure/event-grid/end-point-validation-event-grid-events-schema", "https://learn.microsoft.com/en-us/azure/event-grid/secure-webhook-delivery"];
                readonly quote: "Microsoft.Storage.BlobCreated";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.azure_blob_owner_arm_and_data_plane";
            readonly detail: "Azure Resource Manager's subscription list returned 401 anonymously. The example account route returned SubscriptionNotFound for its fixture subscription. Owner authentication for the one-account read is pending. Blob-service REST uses a different token audience and grant, and its List Containers response is XML. Blob headers and reads need a separate data-plane setup. The catalog does not retrieve keys or blob content.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.azure_blob_hosted_storage_endpoint";
            readonly detail: "Microsoft Azure MCP documents Azure Storage tools and self-hosting a configured remote server. A public Microsoft-hosted storage-specific MCP endpoint and authenticated admission remain unqualified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.azure_blob_event_grid_authenticated_delivery";
            readonly detail: "Azure Event Grid delivers BlobCreated and other storage events through a separately configured subscription. Event Grid schema webhook validation uses a challenge, and Microsoft Entra delivery authentication separately verifies the caller. Registration, payload identity, and owner delivery need end-to-end qualification.";
        }];
    };
};
export default _default;
