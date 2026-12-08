declare const _default: {
    readonly format: 1;
    readonly id: "braze";
    readonly name: "Braze";
    readonly reference: {
        readonly domain: "braze.com";
        readonly categories: readonly ["marketing"];
        readonly settings: readonly [{
            readonly id: "rest_host";
            readonly label: "Braze workspace REST host";
            readonly placeholder: "rest.iad-01.braze.com";
            readonly pattern: "^rest\\.(?:(?:iad-0[1-8]|us-10|au-01|id-01|jp-01|kr-01)\\.braze\\.com|fra-0[12]\\.braze\\.eu)$";
            readonly help: "Copy the REST endpoint from Settings, APIs and Identifiers, API Keys. Enter only its hostname.";
        }];
        readonly credentials: {
            readonly rest_key: {
                readonly type: "secret";
                readonly label: "Braze segment-list REST API key";
                readonly permissions: "Choose the segments.list permission for the intended workspace. Braze can restrict key use by IP address. The check and named action read the first page of segment metadata.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "REST API key";
                    readonly secret: true;
                    readonly help: "In the workspace's API Keys page, create a key with the segments.list permission.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://www.braze.com/docs/api/endpoints/export/segments/get_segment";
                readonly base_url: "https://{rest_host}";
                readonly accepts: readonly [{
                    readonly credential: "rest_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /segments/list?page=0";
                    readonly expect: {
                        readonly message: "success";
                    };
                    readonly response_fields: readonly ["segments"];
                };
                readonly actions: readonly [{
                    readonly name: "list_segment_metadata";
                    readonly request: "GET /segments/list?page=0";
                    readonly summary: "Read names, API identifiers and analytics tracking flags for up to 100 non-archived segments from the first page.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.braze.com/docs/api/basics"];
                readonly quote: "These keys can be individually scoped to include access to specific endpoints on the API.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.braze.com/docs/api/endpoints/export/segments/get_segment", "https://www.braze.com/docs/assets/api/openapi/export_segments_get_segment.yaml"];
                readonly quote: "The segments are returned in groups of 100 sorted by time of creation";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.braze_scoped_workspace_receipt";
            readonly detail: "The check covers segment-list permission and the workspace's REST host. The response has no stable workspace ID. A scoped owner key and an authenticated segment-list receipt remain pending.";
        }];
    };
};
export default _default;
