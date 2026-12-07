export default {
    "format": 1,
    "id": "microsoft-dataverse",
    "name": "Microsoft Dynamics 365 (Dataverse)",
    "reference": {
        "domain": "dynamics.com",
        "categories": [
            "crm"
        ],
        "settings": [
            {
                "id": "api_host",
                "label": "Dataverse Web API hostname",
                "placeholder": "example.api.crm.dynamics.com",
                "help": "Copy the Web API hostname from Developer resources in the Power Apps environment settings.",
                "pattern": "^[a-zA-Z0-9-]+\\.api\\.",
                "host": {
                    "suffixes": [
                        "api.crm.dynamics.com",
                        "api.crm2.dynamics.com",
                        "api.crm3.dynamics.com",
                        "api.crm4.dynamics.com",
                        "api.crm5.dynamics.com",
                        "api.crm6.dynamics.com",
                        "api.crm7.dynamics.com",
                        "api.crm8.dynamics.com",
                        "api.crm11.dynamics.com",
                        "api.crm12.dynamics.com",
                        "api.crm14.dynamics.com",
                        "api.crm15.dynamics.com",
                        "api.crm16.dynamics.com",
                        "api.crm17.dynamics.com",
                        "api.crm19.dynamics.com",
                        "api.crm20.dynamics.com",
                        "api.crm21.dynamics.com",
                        "api.crm22.dynamics.com"
                    ]
                }
            }
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Dataverse access token",
                "permissions": "Use a Microsoft Entra access token issued for this environment. API calls use the Dataverse permissions of the signed-in user.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{api_host}/api/data/v9.2",
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "headers": {
                    "Accept": "application/json",
                    "OData-Version": "4.0",
                    "OData-MaxVersion": "4.0"
                },
                "check": {
                    "request": "GET /WhoAmI",
                    "account": "{OrganizationId}/{UserId}"
                },
                "actions": [
                    {
                        "name": "list_accounts",
                        "request": "GET /accounts?$select=accountid,name&$top=10",
                        "summary": "List up to ten accounts visible to the signed-in user."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/power-apps/developer/data-platform/authenticate-oauth"
                ],
                "quote": "For a confidential client, use a scope of \"<environment-url>/.default\"."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/compose-http-requests-handle-errors#web-api-url-and-versions",
                    "https://learn.microsoft.com/en-us/power-platform/admin/new-datacenter-regions",
                    "https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/use-web-api-functions#functions-that-have-no-parameters",
                    "https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/reference/whoamiresponse",
                    "https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/reference/account"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp-other-clients#connect-using-the-remote-endpoint"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-web-hook#authentication-options"
                ]
            }
        },
        "gaps": [
            {
                "surface": "sign-in",
                "needs": "oauth.tenant_scope",
                "detail": "Managed sign-in needs a tenant authority and a scope derived from the environment URL."
            },
            {
                "surface": "mcp",
                "needs": "mcp.environment_app",
                "detail": "Remote MCP needs the environment's app hostname and an explicitly approved Dynamics CRM client."
            },
            {
                "surface": "events",
                "needs": "events.shared_token",
                "detail": "Dataverse webhooks authenticate with an endpoint-selected header or query value."
            },
            {
                "surface": "api",
                "needs": "api.sovereign_regions",
                "detail": "This hostname rule covers commercial Dataverse environments. Sovereign and legacy domains require separate qualification."
            }
        ]
    }
};
