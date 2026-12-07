export default {
    "format": 1,
    "id": "phantombuster",
    "name": "PhantomBuster",
    "reference": {
        "domain": "phantombuster.com",
        "categories": [
            "sales",
            "marketing"
        ],
        "credentials": {
            "workspace_key": {
                "type": "secret",
                "label": "PhantomBuster workspace API key",
                "permissions": "A workspace key can launch Phantoms and manage workspace resources. It is revoked if its creator leaves the workspace or loses admin access.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Workspace API key",
                        "secret": true,
                        "help": "Have a Workspace Owner or Admin create a key under API keys and save it when first displayed."
                    }
                ]
            },
            "mcp_oauth": {
                "type": "oauth_discovered",
                "label": "PhantomBuster MCP OAuth",
                "discover": "https://mcp.phantombuster.com",
                "registration": "client_id_document",
                "permissions": "The sign-in grants MCP access to the selected workspace, including documented write tools. Choose the intended workspace when authorizing."
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://hub.phantombuster.com/reference",
                "base_url": "https://api.phantombuster.com/api/v2",
                "accepts": [
                    {
                        "credential": "workspace_key",
                        "send": {
                            "header": "X-Phantombuster-Key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /orgs/fetch-resources",
                    "response_fields": [
                        "agentCount",
                        "dailyExecutionTime"
                    ]
                },
                "actions": [
                    {
                        "name": "read_workspace_usage",
                        "request": "GET /orgs/fetch-resources",
                        "summary": "Read resource limits and usage for the connected workspace."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.phantombuster.com",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "mcp_oauth"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://support.phantombuster.com/hc/en-us/articles/4401916698130-How-to-Get-Started-with-the-PhantomBuster-API",
                    "https://hub.phantombuster.com/reference/get_orgs-fetch-resources.md"
                ],
                "quote": "\"name\": \"X-Phantombuster-Key\""
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://hub.phantombuster.com/reference/get_orgs-fetch-resources",
                    "https://hub.phantombuster.com/reference/get_orgs-fetch-resources.md",
                    "https://raw.githubusercontent.com/phantombuster/public-gists/master/swagger-api-v2.json"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://hub.phantombuster.com/docs/using-webhooks#sending-a-secret",
                    "https://support.phantombuster.com/hc/en-us/articles/37314212444818-How-to-Send-Your-Phantom-Results-to-Make-in-Real-Time-Using-a-Webhook"
                ],
                "quote": "Custom webhooks are called at the end of an agent’s execution"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://hub.phantombuster.com/docs/mcp-server"
                ],
                "quote": "The MCP server only ever acts within that selected workspace"
            },
            "mcp_registration": {
                "read": "2026-12-07",
                "from": [
                    "https://mcp.phantombuster.com/.well-known/oauth-protected-resource",
                    "https://prairie-dead-9812.customers.stytch.dev/.well-known/oauth-authorization-server"
                ]
            },
            "plan_availability": {
                "read": "2026-12-07",
                "from": [
                    "https://support.phantombuster.com/hc/en-us/articles/4401916698130-How-to-Get-Started-with-the-PhantomBuster-API",
                    "https://support.phantombuster.com/hc/en-us/articles/4494623647250-What-Each-PhantomBuster-Plan-Includes-Features-Limits-and-Pricing",
                    "https://support.phantombuster.com/hc/en-us/articles/360007079180-How-to-Connect-PhantomBuster-with-Zapier"
                ]
            }
        },
        "gaps": [
            {
                "surface": "sign-in",
                "needs": "api.free_plan_availability",
                "detail": "The API guide lists paid plans. The plan table lists limited API access for Free and trial workspaces, and the Zapier guide documents trial keys. Free-plan API key creation remains unverified."
            },
            {
                "surface": "api",
                "needs": "api.full_document_operation_review",
                "detail": "The full v2 OpenAPI document describes both reads and writes. The catalog action covers only the organization resource usage read."
            },
            {
                "surface": "events",
                "needs": "events.vendor_webhook_proof",
                "detail": "PhantomBuster documents a POST to an owner-provided URL when an execution ends. The vendor documents a shared secret in the delivery URL query. The package does not interpret query-token proofs. A body signature or signed delivery fixture remains unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.workspace_authorization",
                "detail": "The public endpoint and client ID document discovery passed. Workspace authorization and tool listing require an authenticated user with access to the chosen workspace."
            }
        ]
    }
};
