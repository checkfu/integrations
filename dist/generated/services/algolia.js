export default {
    "format": 1,
    "id": "algolia",
    "name": "Algolia",
    "reference": {
        "domain": "algolia.com",
        "categories": [
            "infrastructure"
        ],
        "settings": [
            {
                "id": "application_id",
                "label": "Algolia application ID",
                "pattern": "^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$",
                "help": "Copy the Application ID from the Algolia dashboard for the application that issued the API key. Enter the ID by itself."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Algolia API key with List indices access",
                "permissions": "Use the listIndexes ACL and restrict the key to the indices the integration needs. The credential check and action read index metadata from this application.",
                "fields": [
                    {
                        "id": "api_key",
                        "label": "API key",
                        "secret": true,
                        "help": "Create a key under API Keys in the Algolia dashboard. Give it the List indices ACL. The predefined Search-Only key includes listIndexes and settings. A custom key with only the search ACL cannot list indices."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{application_id}.algolia.net",
                "headers": {
                    "X-Algolia-Application-ID": "{application_id}"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-Algolia-API-Key",
                            "value": "{api_key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /1/indexes?page=0&hitsPerPage=1",
                    "response_fields": [
                        "items",
                        "nbPages"
                    ]
                },
                "actions": [
                    {
                        "name": "list_one_index",
                        "request": "GET /1/indexes?page=0&hitsPerPage=1",
                        "summary": "Read the first page of index metadata, with at most one index and its name, size, record count, timestamps, replica and A/B test details when present."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://www.algolia.com/doc/guides/security/api-keys",
                    "https://support.algolia.com/hc/en-us/articles/51122015335313-Why-does-my-Search-Only-API-key-include-listIndexes-and-settings-ACLs",
                    "https://www.algolia.com/doc/rest-api/search/list-indices"
                ],
                "quote": "Your Algolia API key with the necessary permissions to make the request."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://www.algolia.com/doc/rest-api/search/list-indices",
                    "https://raw.githubusercontent.com/algolia/api-clients-automation/main/specs/search/spec.yml"
                ],
                "quote": "Required ACL: listIndexes"
            },
            "anonymous_demo": {
                "read": "2026-12-07",
                "from": [
                    "https://github.com/algolia/instant-search-demo"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://www.algolia.com/doc/guides/model-context-protocol",
                    "https://www.algolia.com/doc/guides/model-context-protocol/productivity-mcp",
                    "https://changelog.algolia.com/productivity-mcp-now-supports-more-ai-developer-tools-2sVWP6",
                    "https://mcp.algolia.com/.well-known/oauth-protected-resource/mcp",
                    "https://dashboard.algolia.com/.well-known/oauth-authorization-server"
                ],
                "quote": "Each user signs in separately, and their Algolia permissions determine what they can access."
            },
            "usage": {
                "read": "2026-12-07",
                "from": [
                    "https://support.algolia.com/hc/en-us/articles/17245378392977-How-does-Algolia-count-search-requests-operations-and-records"
                ]
            },
            "insights": {
                "read": "2026-12-07",
                "from": [
                    "https://www.algolia.com/doc/rest-api/insights"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.algolia_search_openapi_projection",
                "detail": "The upstream Search API spec has relative references and includes index, data, and key mutations. The named metadata read fixes the page size and uses the application-specific base and header. Search usage and optional APIs depend on the application plan."
            },
            {
                "surface": "mcp",
                "needs": "mcp.algolia_productivity_oauth_discovery",
                "detail": "Algolia documents read-only Productivity MCP at https://mcp.algolia.com/mcp. Enable it for the account under Generative AI, MCP Servers, Productivity, and sign in per user. The vendor documents matching supported clients to redirect URIs. With a client User-Agent, public initialization returned a Bearer challenge with matching resource and issuer metadata. The issuer advertises S256, public clients, and dynamic registration. Generic client enrollment, consent, and authenticated tools remain unverified. Algolia Public MCP is configured separately for a selected application's indices and counts usage against that application's plan."
            },
            {
                "surface": "events",
                "needs": "events.algolia_search_delivery_proof",
                "detail": "The Insights API receives events sent by applications. An outbound Search API event registration, signed delivery, and verifier fixture remain unqualified."
            }
        ]
    }
};
