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
                readonly actions: readonly [{
                    readonly name: "get_index_stats";
                    readonly request: "GET /indexes/{index_uid}/stats";
                    readonly summary: "Read the selected index's document count, indexing status, and field distribution.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.meilisearch.com/docs/reference/api/indexes/get-stats-of-index"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://github.com/meilisearch/specifications/blob/main/text/0085-api-keys.md", "https://www.meilisearch.com/docs/resources/self_hosting/security/protected_unprotected"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.meilisearch_owner_index_key";
            readonly detail: "Verify a key scoped to the selected index on an authenticated deployment. A credential check needs to establish that an unauthenticated request to the same index is denied, because self-hosted instances can permit anonymous stats requests.";
        }];
    };
};
export default _default;
