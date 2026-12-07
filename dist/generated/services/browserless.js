export default {
    "format": 1,
    "id": "browserless",
    "name": "Browserless",
    "reference": {
        "domain": "browserless.io",
        "categories": [
            "infrastructure"
        ],
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Browserless API token",
                "permissions": "A Browserless API token grants access to the account's Browserless services. The read-only Connector exposes public web reads, text exports, search, site maps, and performance audits. Browser-backed calls consume account units. Free plans reject new requests after the allowance is exhausted, and paid plans can incur overage charges.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true,
                        "help": "Copy your token from the Browserless account dashboard. Account owners and admins can create or revoke additional tokens under API Keys."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.browserless.io/open-api/overview"
            },
            "mcp": {
                "url": "https://mcp.browserless.io/mcp/connector",
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            }
        },
        "sources": {
            "availability": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.browserless.io/overview/intro",
                    "https://status.browserless.io/"
                ]
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.browserless.io/overview/api-keys",
                    "https://docs.browserless.io/mcp/browserless-mcp-server/connector"
                ],
                "quote": "Authorization: Bearer YOUR_API_TOKEN_HERE"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.browserless.io/open-api/overview",
                    "https://docs.browserless.io/overview/unit-consumption#usage-api",
                    "https://docs.browserless.io/enterprise/utility-functions/pressure"
                ],
                "quote": "Include your API token as a query parameter on every request:"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.browserless.io/mcp/browserless-mcp-server/connector",
                    "https://docs.browserless.io/mcp/browserless-mcp-server/setup",
                    "https://docs.browserless.io/mcp/account-tools",
                    "https://mcp.browserless.io/.well-known/oauth-protected-resource/mcp",
                    "https://mcp.browserless.io/.well-known/oauth-authorization-server"
                ],
                "quote": "The Connector is a separate, read-only MCP endpoint for AI assistants and app directories."
            },
            "pricing": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.browserless.io/overview/unit-consumption",
                    "https://www.browserless.io/pricing"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.browserless.io/rest-apis/agent-run"
                ],
                "quote": "X-Browserless-Signature: sha256=<hmac>"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.browserless_query_credential",
                "detail": "GET https://api.browserless.io/v1/account/usage reads account consumption. GET /pressure reads instance load on Private Deployment and Enterprise Docker. Both document a URL query token, and both returned 401 anonymously. Protected query credential placement is needed before either read can be offered."
            },
            {
                "surface": "mcp",
                "needs": "mcp.browserless_connector_oauth_and_owner_check",
                "detail": "The read-only Connector returned 401 to anonymous Streamable HTTP initialization and identified bearer-header authentication. The Connector intentionally shares OAuth metadata with the full /mcp resource. The Connector-specific metadata URL returned 404, so a host must qualify the shared metadata flow against the Connector URL. Connector OAuth consent and authenticated tool discovery remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.browserless_agent_run_signing",
                "detail": "An Agent Run may deliver terminal and human-handoff callbacks. The vendor documents an optional SHA-256 signature header when an operator sets a signing key. Hosted key provisioning, the signed content, and a verification fixture remain unverified."
            }
        ]
    }
};
