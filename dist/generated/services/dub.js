export default {
    "format": 1,
    "id": "dub",
    "name": "Dub",
    "reference": {
        "domain": "dub.co",
        "categories": [
            "marketing",
            "analytics"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Dub workspace API key with Domains read access",
                "permissions": "Use a restricted key with only Domains read access (domains.read) in the intended workspace. The check reads one domain and needs a workspace with at least one non-archived domain.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Open Settings > API Keys in the intended Dub workspace. Create a key associated with your user, choose Restricted, and give it read access to Domains. Copy the key when Dub displays it."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.dub.co",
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
                    "request": "GET /domains?page=1&pageSize=1",
                    "expect": {
                        "length": 1
                    },
                    "response_fields": [
                        "0.id",
                        "0.slug"
                    ]
                },
                "actions": [
                    {
                        "name": "list_one_workspace_domain",
                        "request": "GET /domains?page=1&pageSize=1",
                        "summary": "Read the first page of non-archived workspace domain metadata, with at most one domain, including its name, verification status, fallback URLs, app association settings and registration metadata when present."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://dub.co/docs/api-reference/introduction.md",
                    "https://dub.co/docs/api-reference/authentication.md"
                ],
                "quote": "Authentication to Dub's API is performed via the Authorization header with a Bearer token."
            },
            "domains": {
                "read": "2026-12-07",
                "from": [
                    "https://raw.githubusercontent.com/dubinc/dub/main/apps/web/app/api/domains/route.ts",
                    "https://dub.co/openapi.json"
                ],
                "quote": "requiredPermissions: [\"domains.read\"]"
            },
            "availability": {
                "read": "2026-12-07",
                "from": [
                    "https://dub.co/docs/api-reference/rate-limits.md",
                    "https://dub.co/pricing"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://dub.co/docs/mcp-server.md",
                    "https://mcp.dub.sh/.well-known/oauth-protected-resource/mcp/dub-links",
                    "https://mcp.dub.sh/.well-known/oauth-authorization-server/mcp/dub-links",
                    "https://dub.co/docs/partner-api-reference/mcp-server.md"
                ],
                "quote": "https://mcp.dub.sh/mcp/dub-links/token"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://dub.co/docs/webhooks/introduction.md",
                    "https://dub.co/docs/webhooks/verify-webhook-requests.md",
                    "https://dub.co/docs/webhooks/events/link-created.md"
                ],
                "quote": "Calculate the HMAC of the raw body using the `SHA-256` hash function and the secret."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.dub_workspace_source_verification",
                "detail": "Anonymous domain listing returned HTTP 401. Confirm the bounded read with a workspace-issued key limited to Domains read. An empty domain list contains no domain row to qualify the check. A domain ID identifies a domain, so the check exports no workspace identity."
            },
            {
                "surface": "api",
                "needs": "api.dub_bounded_openapi_projection",
                "detail": "The full Dub OpenAPI includes link and domain mutations and link responses with a password field. This entry exposes only the fixed one-domain read. Dub applies a plan-specific REST rate limit per key."
            },
            {
                "surface": "mcp",
                "needs": "mcp.dub_links_workspace_grant",
                "detail": "Dub lists a separate hosted Links server at https://mcp.dub.sh/mcp/dub-links. GET is method-not-allowed for the MCP transport. The anonymous initialization challenge names matching resource and issuer metadata, with S256, Dynamic Client Registration and client ID metadata documents advertised. The listed tools can create and delete links and domains. A bounded OAuth grant and authenticated tool use remain unverified. Dub Partners and the separate Partner API MCP have different resources and permissions."
            },
            {
                "surface": "events",
                "needs": "events.dub_signed_delivery_fixture",
                "detail": "Business and higher plans can create webhooks in workspace settings. Dub documents a hex HMAC-SHA256 in Dub-Signature over the raw body and a secret issued per webhook. The header example has no matching public body and secret. Link events can include a password field. Vendor delivery proof and API registration remain unqualified."
            }
        ]
    }
};
