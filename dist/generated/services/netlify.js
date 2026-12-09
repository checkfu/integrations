export default {
    "format": 1,
    "id": "netlify",
    "name": "Netlify",
    "reference": {
        "domain": "netlify.com",
        "categories": [
            "hosting"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.netlify.com/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://open-api.netlify.com/swagger.json",
                "document_base_url": "https://api.netlify.com/api/v1",
                "document_operations": [
                    "getCurrentUser"
                ],
                "base_url": "https://api.netlify.com",
                "accepts": [
                    {
                        "credential": "token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /api/v1/sites"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signature_secret"
                    }
                ],
                "requires": "A Netlify organization on the Enterprise plan, and a personal access token of an Organization Owner.",
                "setup": [
                    "Choose a signature secret and enter it in the box below.",
                    "For each event, send POST https://api.netlify.com/api/v1/organizations/ORGANIZATION_ID/hooks with the Owner's personal access token and the body {\"event\": \"site_created\", \"data\": {\"url\": \"{events_url}\", \"signature_secret\": \"SECRET\"}}, and again with site_published.",
                    "If deliveries keep failing Netlify disables the webhook; re-enable it with POST https://api.netlify.com/api/v1/organizations/hooks/HOOK_ID/enable."
                ],
                "by_hand": true,
                "verify": {
                    "type": "jws",
                    "header": "X-Webhook-Signature",
                    "algorithm": "HS256",
                    "issuer": "netlify",
                    "claims": {
                        "sha256": "{body_sha256}"
                    }
                },
                "event_type": "{header.X-Netlify-Event}",
                "types": [
                    {
                        "type": "site_created",
                        "summary": "A project was created in a team of the organization; the body is the project, with published_deploy null."
                    },
                    {
                        "type": "site_published",
                        "summary": "A production deploy became the published version of a project; the body is the deploy."
                    }
                ]
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Netlify",
                "permissions": "What the signed-in person can see and do in Netlify through the MCP server. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://mcp.netlify.com/mcp"
            },
            "token": {
                "type": "secret",
                "label": "Personal access token",
                "permissions": "Lets the holder act as the person who created the token on every Netlify team and project they can reach, including creating and deleting webhooks. Netlify's own page shows organization webhooks being created with a personal access token of an Organization Owner.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true
                    }
                ]
            },
            "signature_secret": {
                "type": "secret",
                "label": "Organization webhook signature secret",
                "permissions": "Proves an organization webhook request came from Netlify. Grants no access to Netlify.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signature secret",
                        "secret": true,
                        "help": "The signature_secret you sent when you created the organization webhook."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.netlify.com/index.md",
                    "https://www.netlify.com/about/#press"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.netlify.com/build/build-with-ai/agent-setup-guides/agent-setup-overview/#mcp-server-support",
                    "https://mcp.netlify.com/.well-known/oauth-protected-resource"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.netlify.com/manage/accounts-and-billing/organization-webhooks"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://open-api.netlify.com/swagger.json"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.netlify.com/deploy/deploy-notifications.md",
                    "https://docs.netlify.com/manage/accounts-and-billing/organization-webhooks"
                ]
            }
        }
    }
};
