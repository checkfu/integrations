declare const _default: {
    readonly format: 1;
    readonly id: "qdrant";
    readonly name: "Qdrant";
    readonly reference: {
        readonly domain: "qdrant.tech";
        readonly categories: readonly ["databases"];
        readonly settings: readonly [{
            readonly id: "cluster_host";
            readonly label: "Qdrant Managed Cloud cluster host";
            readonly placeholder: "example.us-east-1.aws.cloud.qdrant.io";
            readonly pattern: "^[a-z0-9-]+\\.[a-z0-9-]+\\.[a-z0-9-]+\\.cloud\\.qdrant\\.io$";
            readonly host: {
                readonly suffixes: readonly ["cloud.qdrant.io"];
            };
        }, {
            readonly id: "collection_name";
            readonly label: "Existing collection name";
        }];
        readonly credentials: {
            readonly database_key: {
                readonly type: "secret";
                readonly label: "Qdrant Cloud database read-only key";
                readonly permissions: "Use a granular database API key with read-only access to the configured collection on this cluster.";
                readonly fields: readonly [{
                    readonly id: "api_key";
                    readonly label: "Database API key";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/qdrant/qdrant/v1.20.3/docs/redoc/master/openapi.json";
                readonly document_operations: readonly ["collection_exists"];
                readonly base_url: "https://{cluster_host}";
                readonly accepts: readonly [{
                    readonly credential: "database_key";
                    readonly send: {
                        readonly header: "api-key";
                        readonly value: "{api_key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /collections/{collection_name}/exists";
                    readonly expect: {
                        readonly status: "ok";
                        readonly "result.exists": true;
                    };
                };
                readonly actions: readonly [{
                    readonly name: "get_collection";
                    readonly request: "GET /collections/{collection_name}";
                    readonly summary: "Read configuration and health of the selected collection.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://qdrant.tech/documentation/deploy-and-scale/access-control/", "https://qdrant.tech/documentation/cloud/authentication/"];
                readonly quote: "Each key is scoped to the single cluster it was created in.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://qdrant.tech/documentation/cloud/cluster-access/", "https://api.qdrant.tech/api-reference/collections/collection-exists", "https://api.qdrant.tech/api-reference/collections/get-collection", "https://raw.githubusercontent.com/qdrant/qdrant/v1.20.3/docs/redoc/master/openapi.json"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://api.cloud.qdrant.io/.well-known/oauth-protected-resource/mcp"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "mcp";
            readonly needs: "mcp.cloud_control_plane";
            readonly detail: "The hosted Cloud management MCP uses separate OAuth credentials and is not the data-plane endpoint for the database key.";
        }];
    };
};
export default _default;
