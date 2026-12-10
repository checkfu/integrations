declare const _default: {
    readonly format: 1;
    readonly id: "meilisearch";
    readonly name: "Meilisearch";
    readonly reference: {
        readonly domain: "meilisearch.com";
        readonly categories: readonly ["infrastructure"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Meilisearch hostname";
            readonly placeholder: "search.example.com";
            readonly host: {
                readonly owner_named: true;
            };
            readonly pattern: "^(?:[A-Za-z0-9-]+\\.)+[A-Za-z][A-Za-z0-9-]*$";
            readonly help: "Enter the HTTPS hostname of the intended deployment, without a path or port. Require API key authentication on the deployment.";
        }, {
            readonly id: "index_uid";
            readonly label: "Meilisearch index UID";
            readonly placeholder: "fixture_index";
            readonly pattern: "^[A-Za-z0-9_-]+$";
            readonly help: "Enter the UID of the one index this credential can read.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Meilisearch index stats key";
                readonly permissions: "Use a dedicated API key with only the stats.get action and access to the selected index.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Have the deployment administrator issue a restricted key for the selected index.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{host}";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /indexes/{index_uid}/stats";
                    readonly require_anonymous_denial: true;
                    readonly response_type: "object";
                    readonly response_fields: readonly ["numberOfDocuments", "isIndexing", "fieldDistribution"];
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly settings: {
                            readonly host: "search.example.com";
                            readonly index_uid: "fixture_index";
                        };
                        readonly credential_values: {
                            readonly token: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://search.example.com/indexes/fixture_index/stats";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly numberOfDocuments: 0;
                                readonly isIndexing: false;
                                readonly fieldDistribution: {};
                            };
                            readonly account: null;
                        };
                        readonly denied_status: 403;
                        readonly refused_responses: readonly [{
                            readonly numberOfDocuments: 0;
                            readonly isIndexing: false;
                        }];
                        readonly rejected_settings: readonly [{
                            readonly setting: "host";
                            readonly value: "127.0.0.1";
                        }, {
                            readonly setting: "index_uid";
                            readonly value: "../other";
                        }];
                        readonly action: "get_index_stats";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_index_stats";
                    readonly request: "GET /indexes/{index_uid}/stats";
                    readonly summary: "Read the selected index's document count, indexing status, and field distribution.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-10";
                readonly from: readonly ["https://www.meilisearch.com/docs/reference/api/indexes/get-stats-of-index"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://github.com/meilisearch/specifications/blob/main/text/0085-api-keys.md", "https://www.meilisearch.com/docs/resources/self_hosting/security/protected_unprotected"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "A live read with an owner-issued index stats key on the selected protected deployment is pending.";
        }];
    };
};
export default _default;
