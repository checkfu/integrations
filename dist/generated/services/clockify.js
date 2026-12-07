export default {
    "format": 1,
    "id": "clockify",
    "name": "Clockify",
    "reference": {
        "domain": "clockify.me",
        "categories": [
            "productivity"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Clockify API key",
                "permissions": "The key acts with its owner's Clockify roles and access. The credential check and project action use read endpoints.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Generate the key in your Clockify profile's API settings. Send it as the value of X-Api-Key."
                    }
                ]
            }
        },
        "settings": [
            {
                "id": "region",
                "label": "Clockify API data region",
                "help": "Select the data region of the workspace for REST API requests.",
                "default": "global",
                "choices": [
                    {
                        "value": "global",
                        "label": "Global",
                        "hosts": {
                            "api": "api.clockify.me"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "EU (Germany)",
                        "hosts": {
                            "api": "euc1.clockify.me"
                        }
                    },
                    {
                        "value": "us",
                        "label": "USA",
                        "hosts": {
                            "api": "use2.clockify.me"
                        }
                    },
                    {
                        "value": "uk",
                        "label": "UK",
                        "hosts": {
                            "api": "euw2.clockify.me"
                        }
                    },
                    {
                        "value": "au",
                        "label": "Australia",
                        "hosts": {
                            "api": "apse2.clockify.me"
                        }
                    }
                ]
            }
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{region.api}/api/v1",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-Api-Key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /user?include-memberships=false",
                    "account": "{id}"
                },
                "actions": [
                    {
                        "name": "list_active_projects",
                        "request": "GET /workspaces/{workspace_id}/projects?archived=false&page=1&page-size=5",
                        "summary": "Read up to five active projects visible to the API key in the workspace.",
                        "input": {
                            "workspace_id": {
                                "type": "string",
                                "description": "The Clockify workspace ID.",
                                "required": true,
                                "in": "path"
                            }
                        }
                    }
                ]
            },
            "mcp": {
                "url": "https://api.clockify.me/mcp-server/mcp",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-Api-Key",
                            "value": "{token}"
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://clockify.me/help/getting-started/clockify-api-overview",
                    "https://clockify.me/help/administration/api-webhook-settings"
                ],
                "quote": "API actions follow the same permission model as the Clockify UI."
            },
            "api_header": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.clockify.me/"
                ],
                "quote": "X-Api-Key"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.clockify.me/"
                ]
            },
            "subdomains": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.clockify.me/",
                    "https://clockify.me/help/troubleshooting/general-api-troubleshooting/api-base-endpoint-for-subdomain-data-region-users"
                ],
                "quote": "Profile Settings that will work specifically for that workspace."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.clockify.me/",
                    "https://clockify.me/help/administration/api-webhook-settings"
                ],
                "quote": "as it will always be present in the header."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://clockify.me/help/integrations-and-add-ons/use-clockify-mcp-server-to-connect-to-ai-agent"
                ],
                "quote": "x-api-key: API_KEY"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.subdomain_endpoints",
                "detail": "The vendor documents workspace subdomain URLs and workspace-specific keys. This definition uses the fixed hosts for the documented REST data regions."
            },
            {
                "surface": "api",
                "needs": "api.openapi_description",
                "detail": "Clockify embeds an OpenAPI description in its API reference. A standalone vendor document remains unverified."
            },
            {
                "surface": "events",
                "needs": "events.signed_fixture",
                "detail": "The API describes a token returned by webhook creation that appears in a delivery header. The console offers a signing secret reset. The delivery header name, its relation to the console secret, and a vendor-authenticated fixture remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.region_header",
                "detail": "The catalog connection uses X-Api-Key with the default region. Clockify documents an additional region header for workspaces hosted in other data regions."
            }
        ]
    }
};
