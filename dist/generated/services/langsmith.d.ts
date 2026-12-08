declare const _default: {
    readonly format: 1;
    readonly id: "langsmith";
    readonly name: "LangSmith";
    readonly reference: {
        readonly domain: "langchain.com";
        readonly categories: readonly ["monitoring"];
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "LangSmith data region";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US";
                readonly hosts: {
                    readonly api: "api.smith.langchain.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "eu";
                readonly label: "EU";
                readonly hosts: {
                    readonly api: "eu.api.smith.langchain.com";
                };
                readonly surfaces: readonly ["api"];
            }];
        }, {
            readonly id: "project_id";
            readonly label: "LangSmith project or experiment ID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Use a tracing project or experiment UUID in the region and workspace that issued the API key.";
        }, {
            readonly id: "workspace_id";
            readonly label: "LangSmith workspace UUID";
            readonly placeholder: "00000000-0000-4000-8000-000000000001";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Copy the ID of the workspace that owns the selected project or experiment.";
        }];
        readonly credentials: {
            readonly workspace_key: {
                readonly type: "secret";
                readonly label: "LangSmith workspace API key";
                readonly permissions: "Use a service key scoped to the workspace that owns the selected tracing project. Permission depends on the workspace and its key configuration.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Workspace API key";
                    readonly secret: true;
                    readonly help: "Generate the key in the selected workspace's region and keep the key with that regional API address.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{region.api}/api/v2";
                readonly headers: {
                    readonly "X-Tenant-Id": "{workspace_id}";
                };
                readonly accepts: readonly [{
                    readonly credential: "workspace_key";
                    readonly send: {
                        readonly header: "X-API-Key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /sessions/{project_id}?include_stats=false";
                    readonly response_fields: readonly ["id", "tenant_id", "type"];
                };
                readonly actions: readonly [{
                    readonly name: "get_tracing_project";
                    readonly request: "GET /sessions/{project_id}?include_stats=false";
                    readonly summary: "Read the selected project or experiment's workspace identifiers, description, and metadata. The request sets include_stats=false.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://api.smith.langchain.com/openapi.json", "https://eu.api.smith.langchain.com/openapi.json"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.langchain.com/langsmith/create-account-api-key", "https://docs.langchain.com/langsmith/administration-overview#service-keys", "https://docs.langchain.com/langsmith/manage-organization-by-api", "https://kb.langchain.com/articles/4711692847-managing-model-configurations-via-the-api"];
                readonly quote: "Include your workspace API key as";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.langsmith_owner_project_key";
            readonly detail: "Verify a workspace-scoped key and UUID with a selected project in its own region. The complete upstream API also defines write operations.";
        }];
    };
};
export default _default;
