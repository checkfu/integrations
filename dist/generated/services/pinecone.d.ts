declare const _default: {
    readonly format: 1;
    readonly id: "pinecone";
    readonly name: "Pinecone";
    readonly reference: {
        readonly domain: "pinecone.io";
        readonly categories: readonly ["databases", "infrastructure"];
        readonly settings: readonly [{
            readonly id: "index_name";
            readonly label: "Existing index name";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,43}[a-z0-9])?$";
        }];
        readonly credentials: {
            readonly control_plane_key: {
                readonly type: "secret";
                readonly label: "Pinecone ControlPlaneViewer key";
                readonly permissions: "Read the project's control plane. These requests need no data-plane grant.";
                readonly fields: readonly [{
                    readonly id: "api_key";
                    readonly label: "Project API key";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/pinecone-io/pinecone-api/refs/heads/main/2026-07/db_control_2026-07.oas.yaml";
                readonly document_operations: readonly ["list_indexes"];
                readonly base_url: "https://api.pinecone.io";
                readonly headers: {
                    readonly "X-Pinecone-Api-Version": "2026-07";
                };
                readonly accepts: readonly [{
                    readonly credential: "control_plane_key";
                    readonly send: {
                        readonly header: "Api-Key";
                        readonly value: "{api_key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /indexes/{index_name}";
                    readonly response_fields: readonly ["name", "host"];
                };
                readonly actions: readonly [{
                    readonly name: "describe_index";
                    readonly request: "GET /indexes/{index_name}";
                    readonly summary: "Read the existing index's host and configuration.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.pinecone.io/admin/projects/projects-overview#control-plane-permissions"];
                readonly quote: "Permissions to list and describe indexes, backups, collections, and assistants.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.pinecone.io/reference/api/2026-07/control-plane/describe_index", "https://docs.pinecone.io/reference/api/versioning", "https://docs.pinecone.io/guides/indexes/target-an-index", "https://raw.githubusercontent.com/pinecone-io/pinecone-api/refs/heads/main/2026-07/db_control_2026-07.oas.yaml"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.pinecone.io/guides/agents/mcp-server"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.discovered_index_host";
            readonly detail: "Data operations use the index host returned by DescribeIndex. Private endpoints require a separate configured address.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.local_process";
            readonly detail: "The official Database MCP server runs locally and supports indexes with integrated embedding.";
        }];
    };
};
export default _default;
