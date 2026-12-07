export default {
    "format": 1,
    "id": "serpapi",
    "name": "SerpApi",
    "reference": {
        "domain": "serpapi.com",
        "categories": [
            "infrastructure"
        ],
        "settings": [
            {
                "id": "location_query",
                "label": "Location name",
                "placeholder": "Austin",
                "pattern": "^[^\\s\\x00-\\x1f\\x7f](?:[^\\x00-\\x1f\\x7f]{0,198}[^\\s\\x00-\\x1f\\x7f])?$",
                "help": "Enter a city or location name to look up in SerpApi's location catalog."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "SerpApi API key",
                "permissions": "Hosted MCP uses the key to search and extract pages on the SerpApi account. Live searches and extraction can consume the account's search quota or credits.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Copy the private key from Manage API Key in the SerpApi dashboard."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://serpapi.com/locations-api",
                "base_url": "https://serpapi.com",
                "actions": [
                    {
                        "name": "find_supported_location",
                        "request": "GET /locations.json?q={location_query}&limit=1",
                        "summary": "Read the highest-reach matching entry in SerpApi's public location catalog, including its canonical name when found."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.serpapi.com/mcp",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            }
        },
        "sources": {
            "locations": {
                "read": "2026-12-07",
                "from": [
                    "https://serpapi.com/locations-api",
                    "https://serpapi.com/integrations/cli"
                ],
                "quote": "Free, and needs no API key."
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://serpapi.com/account-api",
                    "https://serpapi.com/manage-api-key"
                ],
                "quote": "Parameter is your SerpApi private key."
            },
            "archive": {
                "read": "2026-12-07",
                "from": [
                    "https://serpapi.com/search-archive-api",
                    "https://serpapi.com/integrations/cli"
                ],
                "quote": "Search Archive API allows you to fetch searches created with our API."
            },
            "search": {
                "read": "2026-12-07",
                "from": [
                    "https://serpapi.com/api-status-and-error-codes",
                    "https://serpapi.com/extract-api",
                    "https://serpapi.com/integrations/cli"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://serpapi.com/integrations/mcp",
                    "https://raw.githubusercontent.com/serpapi/serpapi-mcp/main/README.md"
                ],
                "quote": "Authorization: Bearer YOUR_API_KEY"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.serpapi_private_account_check",
                "detail": "The free GET /account.json endpoint takes the api_key in the query and returns it in the response body. Credential checking needs protected query placement and a receipt limited to documented account fields."
            },
            {
                "surface": "api",
                "needs": "api.serpapi_archive_transport",
                "detail": "GET /searches/{search_id}.json reads one archived search for free and documents an api_key query parameter. The JSON response contains search results and metadata. REST key placement and an archive read remain unqualified. Ordinary search requests can consume credits on a cache miss."
            },
            {
                "surface": "mcp",
                "needs": "mcp.serpapi_authenticated_tool_use",
                "detail": "Anonymous Streamable HTTP initialization and tool listing succeeded. The vendor requires an API key for tool calls and recommends the bearer header. Authenticated tool use remains unverified. The catalog uses a fixed endpoint without a key in its URL."
            },
            {
                "surface": "events",
                "needs": "events.serpapi_async_completion",
                "detail": "SerpApi documents polling Search Archive for the status of an asynchronous search. A first-party push notification, registration operation, and delivery proof remain unverified."
            }
        ]
    }
};
