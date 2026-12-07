export default {
    "format": 1,
    "id": "customer-io",
    "name": "Customer.io",
    "reference": {
        "domain": "customer.io",
        "categories": [
            "email",
            "marketing"
        ],
        "credentials": {
            "app_key": {
                "type": "secret",
                "label": "Customer.io private workspace key",
                "permissions": "A private key gives broad API access within its workspace. A legacy App API key can also read the configured automation. An audit-logs-only key cannot use this read.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Private API key",
                        "secret": true,
                        "help": "Create a Private API key under API Credentials for the intended workspace. Leave integration source empty for direct App API access."
                    }
                ]
            },
            "mcp_oauth": {
                "type": "oauth_discovered",
                "label": "Customer.io MCP sign-in",
                "discover": "https://{region.mcp}/mcp",
                "registration": "dynamic",
                "permissions": "Sign in to the account that has access to the intended workspace. MCP tools can use account data according to granted access and workspace AI settings."
            }
        },
        "settings": [
            {
                "id": "region",
                "label": "Customer.io data region",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "United States",
                        "hosts": {
                            "api": "api.customer.io",
                            "mcp": "mcp.customer.io"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "European Union",
                        "hosts": {
                            "api": "api-eu.customer.io",
                            "mcp": "mcp-eu.customer.io"
                        }
                    }
                ]
            },
            {
                "id": "campaign_id",
                "label": "Automation ID",
                "help": "Select the numeric ID of an existing automation in the connected workspace.",
                "placeholder": "42",
                "pattern": "^[1-9][0-9]{0,18}$"
            }
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.customer.io/integrations/api/app/tag/automations/getcampaigns/",
                "base_url": "https://{region.api}",
                "accepts": [
                    {
                        "credential": "app_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v1/campaigns/{campaign_id}",
                    "response_fields": [
                        "campaign.id"
                    ]
                },
                "actions": [
                    {
                        "name": "get_automation",
                        "request": "GET /v1/campaigns/{campaign_id}",
                        "summary": "Read details for the configured automation."
                    }
                ]
            },
            "mcp": {
                "url": "https://{region.mcp}/mcp",
                "registration": "dynamic",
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
                    "https://docs.customer.io/accounts/settings/managing-credentials/",
                    "https://docs.customer.io/integrations/api/customerio-apis/"
                ],
                "quote": "Unlike the Pipelines and Track APIs, the App API uses bearer authorization."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.customer.io/integrations/api/app/",
                    "https://docs.customer.io/integrations/api/app/tag/automations/getcampaigns/"
                ]
            },
            "openapi": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.customer.io/files/journeys-app.json"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.customer.io/ai/mcp/get-started/",
                    "https://docs.customer.io/ai/mcp/ide/",
                    "https://docs.customer.io/accounts/security/ai-settings/"
                ]
            },
            "mcp_registration": {
                "read": "2026-12-07",
                "from": [
                    "https://mcp.customer.io/.well-known/oauth-protected-resource",
                    "https://mcp.customer.io/.well-known/oauth-authorization-server",
                    "https://mcp-eu.customer.io/.well-known/oauth-protected-resource",
                    "https://mcp-eu.customer.io/.well-known/oauth-authorization-server"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.customer.io/integrations/data-out/connections/webhooks/",
                    "https://docs.customer.io/integrations/api/webhooks/",
                    "https://raw.githubusercontent.com/customerio/customerio-node/main/docs/webhooks.md",
                    "https://raw.githubusercontent.com/customerio/customerio-node/main/test/webhooks.ts"
                ],
                "quote": "v0:<timestamp>:<body>"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.full_document_operation_review",
                "detail": "The vendor JSON exceeds 16 MiB and covers both reads and writes. The catalog action reads one configured automation."
            },
            {
                "surface": "mcp",
                "needs": "mcp.customerio_workspace_consent",
                "detail": "The public US and EU challenges both advertised exact resources, matching issuers, dynamic registration and S256. Account consent and authenticated tool access remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.customerio_timestamp_policy",
                "detail": "Customer.io publishes a reporting webhook signature fixture in its SDK. Its SDK signs the timestamp and body without defining a fixed delivery-age limit. Receiver freshness policy and live delivery remain unqualified."
            }
        ]
    }
};
