declare const _default: {
    readonly format: 1;
    readonly id: "weaviate";
    readonly name: "Weaviate";
    readonly reference: {
        readonly domain: "weaviate.io";
        readonly categories: readonly ["databases", "infrastructure"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Weaviate Cloud REST hostname";
            readonly placeholder: "example.weaviate.cloud";
            readonly host: {
                readonly suffixes: readonly ["weaviate.cloud"];
            };
            readonly help: "Copy the REST hostname from the Weaviate Cloud console.";
        }, {
            readonly id: "collection";
            readonly label: "Collection name";
            readonly placeholder: "Products";
            readonly pattern: "^[A-Z][A-Za-z0-9_]{0,127}$";
            readonly help: "Enter a collection whose definition the API key can read.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Weaviate Cloud API key";
                readonly permissions: "Give the key read access to the selected collection definition.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Weaviate API key";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.weaviate.io/weaviate/api/rest";
                readonly base_url: "https://{host}/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly settings: {
                            readonly host: "fixture.weaviate.cloud";
                            readonly collection: "Products";
                        };
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://fixture.weaviate.cloud/v1/schema/Products";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly class: "Products";
                                readonly properties: readonly [];
                            };
                            readonly account: null;
                        };
                        readonly action: "get_collection";
                        readonly denied_status: 403;
                    }];
                    readonly request: "GET /schema/{collection}";
                    readonly response_fields: readonly ["class", "properties"];
                };
                readonly actions: readonly [{
                    readonly name: "get_collection";
                    readonly request: "GET /schema/{collection}";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read the selected collection definition from Weaviate Cloud.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.weaviate.io/weaviate/api/rest", "https://docs.weaviate.io/openapi.json", "https://docs.weaviate.io/cloud/manage-clusters/connect"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.weaviate_owner_collection_receipt";
            readonly detail: "Verify the collection read and denied-key response on a cloud database with authentication enabled. Bulk import of the published Swagger 2.0 document is separate.";
        }];
    };
};
export default _default;
