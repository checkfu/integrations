export default {
    "format": 1,
    "id": "firecrawl",
    "name": "Firecrawl",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "firecrawl.dev",
        "categories": [
            "infrastructure"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Firecrawl team API key",
                "permissions": "A key grants access to its Firecrawl team and uses that team's credits. Enterprise account teams can enable key restrictions. When endpoint restrictions apply, the usage read requires the account endpoint group.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Firecrawl API key",
                        "secret": true,
                        "help": "Create a key in the intended Firecrawl team's API Keys page. Team admins can restrict an eligible key to the account endpoint group for these usage reads."
                    }
                ]
            },
            "api_app": {
                "type": "oauth",
                "label": "Firecrawl REST app sign-in",
                "permissions": "The firecrawl:global scope grants full REST API access on the team the user selects and uses that team's credits.",
                "authorization_url": "https://www.firecrawl.dev/api/oauth/authorize",
                "token_url": "https://www.firecrawl.dev/api/oauth/token",
                "client_auth": "none",
                "authorization_params": {
                    "resource": "https://api.firecrawl.dev/"
                },
                "scopes": [
                    "firecrawl:global"
                ],
                "client": {
                    "setup": [
                        "Use a public client registered through Firecrawl Dynamic Client Registration, or host a client ID metadata document over HTTPS.",
                        "Use this exact callback URL: {redirect_url}",
                        "Use S256 PKCE and the REST API resource https://api.firecrawl.dev/ in the authorization code flow."
                    ]
                }
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Firecrawl",
                "permissions": "The user signs in and approves a Firecrawl team. Each MCP connection gets its own team key, which the client does not see. Available tools and credit usage follow the selected team's plan.",
                "discover": "https://mcp.firecrawl.dev/v2/mcp-oauth",
                "registration": "client_id_document"
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Firecrawl webhook signing secret",
                "permissions": "Used to authenticate webhook deliveries for the account. Firecrawl provides a distinct webhook secret in the Advanced tab of account settings.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Firecrawl webhook secret",
                        "secret": true,
                        "help": "Obtain the account's webhook signing secret from the Advanced tab in Firecrawl settings."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.firecrawl.dev/v2",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    },
                    {
                        "credential": "api_app",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /team/credit-usage",
                    "expect": {
                        "success": true
                    },
                    "response_fields": [
                        "data.remainingCredits",
                        "data.planCredits"
                    ]
                },
                "actions": [
                    {
                        "name": "get_credit_usage",
                        "request": "GET /team/credit-usage",
                        "summary": "Read the authenticated team's remaining credits, plan credits, and billing period dates."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.firecrawl.dev/v2/mcp-oauth",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "requires": "An HTTPS receiver and the account webhook secret. The upstream job must be configured to send events to the receiver.",
                "by_hand": true,
                "setup": [
                    "In a Firecrawl job request that supports callbacks, set the webhook URL and select the events to send.",
                    "Copy the webhook signing secret from the Advanced tab in Firecrawl account settings."
                ],
                "deliveries_repeat": true,
                "verify": {
                    "type": "hmac_sha256",
                    "credential": "webhook_secret",
                    "encoding": "hex",
                    "header": "X-Firecrawl-Signature",
                    "header_format": "sha256={signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{body.type}",
                "event_id": "{body.webhookId}",
                "field_formats": {
                    "id": "uuid"
                },
                "examples": [
                    {
                        "name": "Firecrawl direct sender with a completed synthetic crawl",
                        "source": "https://raw.githubusercontent.com/firecrawl/firecrawl/ff6af9ab20bc04503afb61a754f5f519c5e2abde/apps/api/src/services/webhook/delivery.ts",
                        "at": "2026-12-07T00:00:00Z",
                        "secret": "test-hmac-secret",
                        "headers": {
                            "Content-Type": "application/json",
                            "X-Firecrawl-Signature": "sha256=ecd92a1da4d0eb765f50da47e8e21fc485d386cd7de08535e4d16cdfdfa7ca75"
                        },
                        "body": "{\"success\":true,\"type\":\"crawl.completed\",\"id\":\"crawl-1\",\"webhookId\":\"c530b577-3a9c-4784-a9e7-ecabc0209212\",\"data\":[],\"metadata\":{\"env\":\"test\"}}",
                        "expected": {
                            "proof": "signature",
                            "event": "crawl.completed",
                            "id": "c530b577-3a9c-4784-a9e7-ecabc0209212",
                            "account": null
                        }
                    }
                ],
                "types": [
                    {
                        "type": "crawl.started",
                        "summary": "A crawl job starts processing."
                    },
                    {
                        "type": "crawl.page",
                        "summary": "A crawl page finishes processing."
                    },
                    {
                        "type": "crawl.completed",
                        "summary": "A crawl reaches its terminal state."
                    },
                    {
                        "type": "batch_scrape.started",
                        "summary": "A batch scrape starts processing."
                    },
                    {
                        "type": "batch_scrape.page",
                        "summary": "A batch scrape URL finishes processing."
                    },
                    {
                        "type": "batch_scrape.completed",
                        "summary": "A batch scrape reaches its terminal state."
                    },
                    {
                        "type": "extract.started",
                        "summary": "An extraction job starts processing."
                    },
                    {
                        "type": "extract.completed",
                        "summary": "An extraction job succeeds."
                    },
                    {
                        "type": "extract.failed",
                        "summary": "An extraction job fails."
                    },
                    {
                        "type": "agent.started",
                        "summary": "An agent job starts processing."
                    },
                    {
                        "type": "agent.action",
                        "summary": "An agent executes a tool."
                    },
                    {
                        "type": "agent.completed",
                        "summary": "An agent job succeeds."
                    },
                    {
                        "type": "agent.failed",
                        "summary": "An agent job fails."
                    },
                    {
                        "type": "agent.cancelled",
                        "summary": "An agent job is canceled."
                    },
                    {
                        "type": "monitor.page",
                        "summary": "A monitored page finishes scraping."
                    },
                    {
                        "type": "monitor.check.completed",
                        "summary": "A monitor check finishes and reports page changes."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.firecrawl.dev/authentication.md",
                    "https://docs.firecrawl.dev/features/key-restrictions.md"
                ],
                "quote": "A key has full access to the team that owns it"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.firecrawl.dev/api-reference/endpoint/credit-usage.md"
                ]
            },
            "api_oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.firecrawl.dev/oauth.md"
                ],
                "quote": "Required, S256 only"
            },
            "openapi": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.firecrawl.dev/api-reference/v2-openapi.json"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.firecrawl.dev/mcp-server/oauth.md",
                    "https://docs.firecrawl.dev/mcp-server/keyless.md"
                ],
                "quote": "A human must complete the browser sign-in and approve a team."
            },
            "mcp_oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://mcp.firecrawl.dev/.well-known/oauth-protected-resource/v2/mcp-oauth",
                    "https://www.firecrawl.dev/.well-known/oauth-authorization-server"
                ],
                "quote": "https://www.firecrawl.dev/api/oauth/register"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.firecrawl.dev/webhooks/security.md",
                    "https://docs.firecrawl.dev/webhooks/events.md",
                    "https://docs.firecrawl.dev/webhooks/overview.md",
                    "https://docs.firecrawl.dev/api-reference/webhooks-openapi.json"
                ],
                "quote": "Each webhook request includes an X-Firecrawl-Signature header"
            },
            "event_signer": {
                "read": "2026-12-07",
                "from": [
                    "https://raw.githubusercontent.com/firecrawl/firecrawl/ff6af9ab20bc04503afb61a754f5f519c5e2abde/apps/api/src/services/webhook/delivery.ts",
                    "https://raw.githubusercontent.com/firecrawl/firecrawl/ff6af9ab20bc04503afb61a754f5f519c5e2abde/apps/api/src/services/webhook/delivery.test.ts"
                ],
                "quote": "const hmac = createHmac(\"sha256\", this.secret);"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.firecrawl_team_identity",
                "detail": "GET /team/credit-usage requires credentials and returns credit and billing-period data. The response has no team identifier."
            },
            {
                "surface": "api",
                "needs": "api.firecrawl_scoped_openapi",
                "detail": "Firecrawl's v2 OpenAPI includes credit-consuming operations. This definition exposes the team credit usage read while a scoped document import remains unqualified."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.firecrawl_rest_resource_round_trip",
                "detail": "The REST OAuth flow uses the API resource and a public client. An authenticated code exchange and team selection remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.firecrawl_account_round_trip",
                "detail": "The public OAuth challenge and resource metadata match /v2/mcp-oauth. The issuer advertises S256 and client ID metadata documents, with Dynamic Client Registration available as an alternative. Authenticated tool access and user approval of the selected team remain unverified. The separate /v2/mcp endpoint supports keyless initialization and a Firecrawl API key in the Authorization header."
            },
            {
                "surface": "events",
                "needs": "events.firecrawl_hosted_signed_fixture",
                "detail": "The documented signature is an HMAC-SHA256 hex digest of the raw body with a sha256 prefix. The offline fixture was captured from the pinned direct sender with the vendor test key. An owner-authorized hosted delivery remains unverified. The signed webhookId identifies an individual delivery where present, and id identifies the job."
            },
            {
                "surface": "events",
                "needs": "events.firecrawl_job_scoped_registration",
                "detail": "A webhook URL and event selection belong to a crawl, batch scrape, extract, agent job, or monitor. Verifying setup requires authorized team credentials and an operation that can consume credits."
            }
        ]
    }
};
