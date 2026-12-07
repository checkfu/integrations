export default {
    "format": 1,
    "id": "workable",
    "name": "Workable",
    "reference": {
        "domain": "workable.com",
        "categories": [
            "hr"
        ],
        "settings": [
            {
                "id": "subdomain",
                "label": "Workable account subdomain",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$",
                "help": "Enter the account label before .workable.com without the scheme, domain, or path."
            }
        ],
        "credentials": {
            "spi_token": {
                "type": "secret",
                "label": "Workable SPI access token",
                "permissions": "Use the r_jobs scope for this credential check and the named job read. The action returns data that the token may access, including a job that has not been published.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "In the Workable account, ask a Super Admin to open Integrations, then Apps, and generate an API access token with r_jobs."
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Workable",
                "discover": "https://mcp.workable.com/mcp",
                "registration": "dynamic",
                "permissions": "The hosted server offers recruitment and HR reads and writes within the signed-in user's Workable permissions. Review the consent scopes. A callback URI outside the approved list fails until Workable Support adds it."
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://workable.readme.io/reference/jobs",
                "base_url": "https://{subdomain}.workable.com/spi/v3",
                "accepts": [
                    {
                        "credential": "spi_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /jobs?state=published&limit=1",
                    "response_fields": [
                        "jobs"
                    ]
                },
                "actions": [
                    {
                        "name": "get_job",
                        "request": "GET /jobs/{shortcode}",
                        "summary": "Read one job visible to the access token by its system-generated shortcode.",
                        "input": {
                            "shortcode": {
                                "type": "string",
                                "required": true,
                                "description": "System-generated job shortcode from Workable, such as AE84C38EE2."
                            }
                        }
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.workable.com/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://help.workable.com/hc/en-us/articles/115015785428-Generating-revoking-access-tokens-for-Workable-s-API",
                    "https://help.workable.com/hc/en-us/articles/115012771647-Using-the-Workable-API-to-create-a-careers-page"
                ],
                "quote": "Authorization: Bearer <your_api_key>"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://workable.readme.io/reference/jobs.md",
                    "https://workable.readme.io/reference/jobsshortcode.md",
                    "https://workable.readme.io/llms.txt"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://help.workable.com/hc/en-us/articles/39415735712407-Using-the-Workable-MCP-server-to-connect-to-AI-assistant",
                    "https://help.workable.com/hc/en-us/articles/44377648655639-Connecting-Workable-to-Microsoft-Copilot-Studio",
                    "https://mcp.workable.com/.well-known/oauth-protected-resource/mcp",
                    "https://mcp.workable.com/.well-known/oauth-authorization-server"
                ],
                "quote": "You do not need to enter a client ID or client secret when using dynamic discovery."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://workable.readme.io/reference/webhook-subscriptions-candidates-employees.md",
                    "https://workable.readme.io/reference/webhook-subscriptions.md",
                    "https://workable.readme.io/reference/subscriptions.md",
                    "https://workable.readme.io/reference/subscriptionsid.md"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.workable_live_job_read",
                "detail": "The credential probe requests at most one published job and accepts an empty jobs collection. It does not infer an account identity. Verify on a tenant with an owner-issued r_jobs token."
            },
            {
                "surface": "mcp",
                "needs": "mcp.workable_callback_and_consent",
                "detail": "Anonymous initialize returned a Bearer challenge. Public discovery advertises dynamic registration and S256. Workable documents an approved callback list; Live registration for an additional client, consent and a scoped tool call remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.workable_signature_and_registration",
                "detail": "Workable documents subscriptions with r_candidates or r_employees and a unique callback URL, plus HMAC-SHA256 in X-Workable-Signature using the account token or OAuth app secret. Exact signature encoding, a vendor-signed fixture, key custody and lifecycle checks are pending."
            }
        ]
    }
};
