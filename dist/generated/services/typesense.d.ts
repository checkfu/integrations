declare const _default: {
    readonly format: 1;
    readonly id: "typesense";
    readonly name: "Typesense";
    readonly reference: {
        readonly domain: "typesense.org";
        readonly categories: readonly ["databases", "infrastructure"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Typesense Cloud nearest-node hostname";
            readonly placeholder: "example.a1.typesense.net";
            readonly host: {
                readonly suffixes: readonly ["a1.typesense.net"];
            };
            readonly help: "Copy the HTTPS nearest-node hostname from the Typesense Cloud cluster.";
        }, {
            readonly id: "collection";
            readonly label: "Collection name";
            readonly placeholder: "products";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$";
            readonly help: "Enter the name of the one collection the API key is allowed to read.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Typesense collection API key";
                readonly permissions: "Use a cluster key restricted to reading the selected collection's metadata.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Collection API key";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://typesense.org/docs/latest/api/collections.html#retrieve-a-collection";
                readonly base_url: "https://{host}";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-TYPESENSE-API-KEY";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly settings: {
                            readonly host: "cluster.a1.typesense.net";
                            readonly collection: "products";
                        };
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://cluster.a1.typesense.net/collections/products";
                        };
                        readonly auth_headers: {
                            readonly "X-TYPESENSE-API-KEY": "fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly name: "products";
                                readonly num_documents: 0;
                            };
                            readonly account: null;
                        };
                        readonly action: "get_collection";
                    }];
                    readonly request: "GET /collections/{collection}";
                    readonly response_fields: readonly ["name", "num_documents"];
                };
                readonly actions: readonly [{
                    readonly name: "get_collection";
                    readonly request: "GET /collections/{collection}";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read the selected collection's schema and metadata.";
                    readonly examples: readonly [{
                        readonly settings: {
                            readonly host: "cluster.a1.typesense.net";
                            readonly collection: "products";
                        };
                        readonly input: {};
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://cluster.a1.typesense.net/collections/products";
                            readonly headers: {
                                readonly Accept: "application/json";
                            };
                        };
                        readonly operation: {
                            readonly path: "/collections/products";
                            readonly status: 200;
                            readonly media_type: "application/json";
                        };
                    }];
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://typesense.org/docs/latest/api/collections.html", "https://typesense.org/docs/latest/api/api-keys.html", "https://typesense.org/docs/guide/typesense-cloud/search-delivery-network.html"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.typesense_owner_collection_receipt";
            readonly detail: "Verify collection metadata with the owner-authorized cluster key. This route is for the documented Cloud nearest-node hostname.";
        }];
    };
};
export default _default;
