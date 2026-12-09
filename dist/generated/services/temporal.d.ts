declare const _default: {
    readonly format: 1;
    readonly id: "temporal";
    readonly name: "Temporal";
    readonly reference: {
        readonly domain: "temporal.io";
        readonly categories: readonly ["infrastructure"];
        readonly settings: readonly [{
            readonly id: "namespace";
            readonly label: "Temporal Cloud namespace ID";
            readonly placeholder: "example.account";
            readonly pattern: "^[a-z0-9][a-z0-9-]{0,62}\\.[a-z0-9][a-z0-9-]{0,62}$";
            readonly help: "Copy the full namespace ID including the account suffix from Temporal Cloud.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Temporal Cloud API key";
                readonly permissions: "Use a user or service account key with read access to the selected namespace.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Cloud API key";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.temporal.io/cloud/namespaces";
                readonly base_url: "https://saas-api.tmprl.cloud";
                readonly headers: {
                    readonly Accept: "application/json";
                    readonly "temporal-cloud-api-version": "v0.27.0";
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
                            readonly namespace: "example.account";
                        };
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://saas-api.tmprl.cloud/cloud/namespaces/example.account";
                            readonly headers: {
                                readonly "temporal-cloud-api-version": "v0.27.0";
                            };
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly namespace: {
                                    readonly namespace: "example.account";
                                    readonly state: "Active";
                                };
                            };
                            readonly account: "example.account";
                        };
                        readonly action: "get_namespace";
                    }];
                    readonly request: "GET /cloud/namespaces/{namespace}";
                    readonly account: "{namespace.namespace}";
                };
                readonly actions: readonly [{
                    readonly name: "get_namespace";
                    readonly request: "GET /cloud/namespaces/{namespace}";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read metadata for the owner-selected Temporal Cloud namespace.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.temporal.io/ops", "https://docs.temporal.io/cloud/namespaces", "https://github.com/temporalio/cloud-api/blob/v0.27.0/temporal/api/cloud/cloudservice/v1/service.proto", "https://github.com/temporalio/cloud-api/blob/v0.27.0/temporal/api/cloud/cloudservice/v1/request_response.proto", "https://github.com/temporalio/cloud-api/blob/v0.27.0/temporal/api/cloud/namespace/v1/message.proto", "https://github.com/temporalio/cloud-api/releases/tag/v0.27.0"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.temporal_owner_namespace_receipt";
            readonly detail: "Verify the namespace response using an authorized read-only Cloud credential.";
        }];
    };
};
export default _default;
