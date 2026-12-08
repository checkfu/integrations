export default {
    "format": 1,
    "id": "brave-search",
    "name": "Brave Search",
    "reference": {
        "domain": "search.brave.com",
        "categories": [
            "infrastructure"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Brave Search API subscription key",
                "permissions": "Quotas, result types and permitted use depend on the key's subscription. These catalog requests use Web Search.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Brave Search subscription key",
                        "secret": true,
                        "help": "In the Brave Search API dashboard, generate a key for a plan that includes Web Search."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://api-dashboard.search.brave.com/api-reference/web/search/get",
                "base_url": "https://api.search.brave.com/res",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-Subscription-Token",
                            "value": "{key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v1/web/search?q=example&count=1&result_filter=web",
                    "expect": {
                        "type": "search"
                    },
                    "response_fields": [
                        "type"
                    ]
                },
                "actions": [
                    {
                        "name": "search_web_pages",
                        "request": "GET /v1/web/search?q={query}&count=5&result_filter=web",
                        "summary": "Find up to five web pages for a query. The query is sent to Brave Search.",
                        "input": {
                            "query": {
                                "type": "string",
                                "description": "Search terms, up to 600 characters and 75 words.",
                                "required": true
                            }
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://api-dashboard.search.brave.com/documentation/guides/authentication"
                ],
                "quote": "All requests to the Brave Search API must include an API key in the `X-Subscription-Token` HTTP header."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://api-dashboard.search.brave.com/api-reference/web/search/get",
                    "https://api-dashboard.search.brave.com/documentation/services/web-search"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://api-dashboard.search.brave.com/documentation/quickstart",
                    "https://github.com/brave/brave-search-mcp-server"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.brave_search_owner_web_receipt",
                "detail": "An anonymous request returned a 422 validation response. The credential check submits one fixed search and can use one request of the subscription quota. A positive receipt with a subscription key remains pending."
            },
            {
                "surface": "mcp",
                "needs": "mcp.brave_search_hosted_endpoint",
                "detail": "Brave publishes an MCP server that an operator can run. A first-party hosted URL for the remote catalog remains unverified."
            }
        ]
    }
};
