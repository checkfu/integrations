declare const _default: {
    readonly format: 1;
    readonly id: "google-agent-search";
    readonly name: "Google Agent Search";
    readonly reference: {
        readonly domain: "cloud.google.com";
        readonly categories: readonly ["infrastructure"];
        readonly settings: readonly [{
            readonly id: "project_id";
            readonly label: "Google Cloud project ID";
            readonly placeholder: "catalog-project";
            readonly pattern: "^[a-z][a-z0-9-]{4,28}[a-z0-9]$";
            readonly help: "Copy the project ID from the Google Cloud project selector.";
        }, {
            readonly id: "engine_id";
            readonly label: "Agent Search app ID";
            readonly placeholder: "catalog-search";
            readonly pattern: "^[a-z0-9][a-z0-9_-]{0,62}$";
            readonly help: "Use the app ID shown in Google Cloud AI Applications for the app in the global location and default collection.";
        }];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Google Cloud access token";
                readonly permissions: "Use a short-lived Google OAuth access token for an identity with discoveryengine.engines.get on the selected app. Accepted OAuth scopes are cloud-platform, discoveryengine.readwrite, and discoveryengine.serving.readwrite. The app read returns configuration metadata, including data store identifiers.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Google OAuth access token";
                    readonly secret: true;
                    readonly help: "Generate a short-lived access token for an identity granted read access to the selected Agent Search app.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://discoveryengine.googleapis.com";
                readonly url: "https://docs.cloud.google.com/generative-ai-app-builder/docs/reference/rest/v1/projects.locations.collections.engines/get";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/projects/{project_id}/locations/global/collections/default_collection/engines/{engine_id}?fields=name,displayName,solutionType,dataStoreIds";
                    readonly response_fields: readonly ["name", "displayName"];
                };
                readonly actions: readonly [{
                    readonly name: "get_search_app";
                    readonly request: "GET /v1/projects/{project_id}/locations/global/collections/default_collection/engines/{engine_id}?fields=name,displayName,solutionType,dataStoreIds";
                    readonly summary: "Read configuration metadata for the selected global Agent Search app.";
                    readonly response_media_type: "application/json";
                }];
            };
        };
        readonly sources: {
            readonly migration: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/custom-search/v1/overview", "https://programmablesearchengine.googleblog.com/2026/01/updates-to-our-web-search-products.html"];
                readonly quote: "service discontinuation on January 1, 2027";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.cloud.google.com/generative-ai-app-builder/docs/reference/rest/v1/projects.locations.collections.engines/get", "https://docs.cloud.google.com/generative-ai-app-builder/docs/reference/rest/v1/projects.locations.collections.engines", "https://docs.cloud.google.com/generative-ai-app-builder/docs/create-engine-es", "https://docs.cloud.google.com/resource-manager/docs/creating-managing-projects", "https://discoveryengine.googleapis.com/$discovery/rest?version=v1"];
                readonly quote: "Gets an Engine";
            };
            readonly authorization: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.cloud.google.com/generative-ai-app-builder/docs/reference/rest/v1/projects.locations.collections.engines/get", "https://docs.cloud.google.com/generative-ai-app-builder/docs/access-control", "https://docs.cloud.google.com/docs/authentication/rest"];
                readonly quote: "discoveryengine.engines.get";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.cloud.google.com/mcp/supported-products"];
                readonly quote: "https://discoveryengine.googleapis.com/mcp";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "mcp";
            readonly needs: "mcp.google_agent_search_managed_scope";
            readonly detail: "Public initialization and tools/list returned 200 and listed search, conversational search, and list engines. Project enablement, consent, and a restricted authenticated listing remain owner checks.";
        }, {
            readonly surface: "api";
            readonly needs: "api.google_agent_search_owner_app";
            readonly detail: "Anonymous access to the fixed app route returned 401. An authorized receipt requires an owner app and read grant. Regional routing, indexed-data search and generative answers require separate qualification.";
        }];
    };
};
export default _default;
