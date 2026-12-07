export default {
    "format": 1,
    "id": "tavily",
    "name": "Tavily",
    "reference": {
        "domain": "tavily.com",
        "categories": [
            "infrastructure"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Tavily API key",
                "permissions": "Uses the account and workspace assigned to the key, under its credit limits. The usage endpoint returns both key counters and account plan and pay-as-you-go counters.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Tavily API key",
                        "secret": true,
                        "help": "Create a key in the intended workspace in the Tavily dashboard. Key management and visibility depend on your workspace role and the organization's key policies."
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Tavily",
                "permissions": "Calls Tavily tools using the selected personal or organization account's mcp_auth_default key. Members can use the organization key outside its workspace and under restrictive key visibility policies. Tavily can create it in the Default workspace when needed. Organizations can disable the personal account option.",
                "discover": "https://mcp.tavily.com/mcp",
                "registration": "client_id_document"
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.tavily.com",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /usage",
                    "response_fields": [
                        "key.usage",
                        "account.current_plan"
                    ]
                },
                "actions": [
                    {
                        "name": "get_api_usage",
                        "request": "GET /usage",
                        "summary": "Read current-cycle credits for the selected key and the account's plan and pay-as-you-go usage and limits, including endpoint-level counters."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.tavily.com/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    },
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
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.tavily.com/documentation/api-headers.md",
                    "https://docs.tavily.com/documentation/platform/managing-organizations.md"
                ],
                "quote": "Authorization: Bearer tvly-YOUR_API_KEY"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.tavily.com/documentation/api-reference/endpoint/usage.md",
                    "https://docs.tavily.com/documentation/api-credits.md"
                ]
            },
            "openapi": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.tavily.com/documentation/api-reference/openapi.json"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.tavily.com/documentation/mcp.md",
                    "https://raw.githubusercontent.com/tavily-ai/tavily-mcp/main/README.md"
                ],
                "quote": "the account's mcp_auth_default key"
            },
            "mcp_oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://mcp.tavily.com/.well-known/oauth-protected-resource/mcp",
                    "https://mcp.tavily.com/.well-known/oauth-authorization-server"
                ],
                "quote": "https://mcp.tavily.com/register"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.tavily.com/llms.txt",
                    "https://docs.tavily.com/documentation/api-reference/endpoint/research-get.md"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.tavily_account_identity",
                "detail": "GET /usage requires a key and returns usage and plan data. The response has no account identifier."
            },
            {
                "surface": "api",
                "needs": "api.tavily_scoped_openapi",
                "detail": "The vendor OpenAPI includes credit-consuming search, extract, crawl, map, and research operations. This entry exposes the usage request while a scoped document import remains unqualified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.tavily_oauth_and_tool_access",
                "detail": "The public protected-resource document names the URL without a trailing slash. Its issuer advertises S256 and client ID metadata documents, with Dynamic Client Registration available as an alternative. Sign-in asks the user to choose an account. Real registration, account consent, any default-key creation, and authenticated tool access remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.tavily_vendor_delivery",
                "detail": "The vendor documents retrieving research status and results by request ID. First-party webhook registration, delivery, and signature evidence remain unverified."
            }
        ]
    }
};
