export default {
    "format": 1,
    "id": "google-agent-search",
    "name": "Google Agent Search",
    "reference": {
        "domain": "cloud.google.com",
        "categories": [
            "infrastructure"
        ],
        "settings": [
            {
                "id": "project_id",
                "label": "Google Cloud project ID",
                "placeholder": "catalog-project",
                "pattern": "^[a-z][a-z0-9-]{4,28}[a-z0-9]$",
                "help": "Copy the project ID from the Google Cloud project selector."
            },
            {
                "id": "engine_id",
                "label": "Agent Search app ID",
                "placeholder": "catalog-search",
                "pattern": "^[a-z0-9][a-z0-9_-]{0,62}$",
                "help": "Use the app ID shown in Google Cloud AI Applications for the app in the global location and default collection."
            }
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Google Cloud access token",
                "permissions": "Use a short-lived Google OAuth access token for an identity with discoveryengine.engines.get on the selected app. Accepted OAuth scopes are cloud-platform, discoveryengine.readwrite, and discoveryengine.serving.readwrite. The app read returns configuration metadata, including data store identifiers.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Google OAuth access token",
                        "secret": true,
                        "help": "Generate a short-lived access token for an identity granted read access to the selected Agent Search app."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://discoveryengine.googleapis.com",
                "url": "https://docs.cloud.google.com/generative-ai-app-builder/docs/reference/rest/v1/projects.locations.collections.engines/get",
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v1/projects/{project_id}/locations/global/collections/default_collection/engines/{engine_id}?fields=name,displayName,solutionType,dataStoreIds",
                    "response_fields": [
                        "name",
                        "displayName"
                    ]
                },
                "actions": [
                    {
                        "name": "get_search_app",
                        "request": "GET /v1/projects/{project_id}/locations/global/collections/default_collection/engines/{engine_id}?fields=name,displayName,solutionType,dataStoreIds",
                        "summary": "Read configuration metadata for the selected global Agent Search app.",
                        "response_media_type": "application/json"
                    }
                ]
            }
        },
        "sources": {
            "migration": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/custom-search/v1/overview",
                    "https://programmablesearchengine.googleblog.com/2026/01/updates-to-our-web-search-products.html"
                ],
                "quote": "service discontinuation on January 1, 2027"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cloud.google.com/generative-ai-app-builder/docs/reference/rest/v1/projects.locations.collections.engines/get",
                    "https://docs.cloud.google.com/generative-ai-app-builder/docs/reference/rest/v1/projects.locations.collections.engines",
                    "https://docs.cloud.google.com/generative-ai-app-builder/docs/create-engine-es",
                    "https://docs.cloud.google.com/resource-manager/docs/creating-managing-projects",
                    "https://discoveryengine.googleapis.com/$discovery/rest?version=v1"
                ],
                "quote": "Gets an Engine"
            },
            "authorization": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cloud.google.com/generative-ai-app-builder/docs/reference/rest/v1/projects.locations.collections.engines/get",
                    "https://docs.cloud.google.com/generative-ai-app-builder/docs/access-control",
                    "https://docs.cloud.google.com/docs/authentication/rest"
                ],
                "quote": "discoveryengine.engines.get"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cloud.google.com/mcp/supported-products"
                ],
                "quote": "https://discoveryengine.googleapis.com/mcp"
            }
        },
        "gaps": [
            {
                "surface": "mcp",
                "needs": "mcp.google_agent_search_managed_scope",
                "detail": "Public initialization and tools/list returned 200 and listed search, conversational search, and list engines. Project enablement, consent, and a restricted authenticated listing remain owner checks."
            },
            {
                "surface": "api",
                "needs": "api.google_agent_search_owner_app",
                "detail": "Anonymous access to the fixed app route returned 401. An authorized receipt requires an owner app and read grant. Regional routing, indexed-data search and generative answers require separate qualification."
            }
        ]
    }
};
