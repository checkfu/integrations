export default {
    "format": 1,
    "id": "microsoft-power-bi",
    "name": "Microsoft Power BI",
    "reference": {
        "domain": "microsoft.com",
        "categories": [
            "analytics"
        ],
        "settings": [
            {
                "id": "workspace_id",
                "label": "Power BI workspace ID",
                "placeholder": "00000000-0000-0000-0000-000000000001",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
                "help": "Enter the UUID of the existing Power BI workspace. The REST API calls this the group ID."
            }
        ],
        "credentials": {
            "entra_app": {
                "type": "oauth",
                "label": "Sign in with your Microsoft Entra app",
                "authorization_url": "https://login.microsoftonline.com/organizations/oauth2/v2.0/authorize",
                "token_url": "https://login.microsoftonline.com/organizations/oauth2/v2.0/token",
                "client_auth": "client_secret_post",
                "scopes": [
                    "https://analysis.windows.net/powerbi/api/Workspace.Read.All"
                ],
                "permissions": "Delegated Power BI Service Workspace.Read.All can read workspaces available to the signed-in user. Use a work or school account that can access the intended workspace. Entra tenant consent policy applies.",
                "client": {
                    "setup": [
                        "Register a web app for organizational accounts in Microsoft Entra. Add the delegated Workspace.Read.All permission under Power BI Service.",
                        "Register the exact Web redirect URI: {redirect_url}",
                        "Obtain a Power BI Service access token in the tenant that hosts the workspace. Use that tenant's authority in the host for single-tenant apps or guest sign-in."
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.powerbi.com/v1.0/myorg",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "entra_app",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /groups/{workspace_id}",
                    "response_fields": [
                        "id",
                        "name"
                    ]
                },
                "actions": [
                    {
                        "name": "get_workspace_metadata",
                        "request": "GET /groups/{workspace_id}",
                        "summary": "Read one configured workspace's ID, name, read-only and capacity status, plus storage and Azure Log Analytics references when present.",
                        "response_media_type": "application/json"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow",
                    "https://login.microsoftonline.com/organizations/v2.0/.well-known/openid-configuration"
                ],
                "quote": "https://login.microsoftonline.com/organizations/oauth2/v2.0/token"
            },
            "permissions": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/rest/api/power-bi/",
                    "https://learn.microsoft.com/en-us/rest/api/power-bi/groups/get-group",
                    "https://learn.microsoft.com/en-us/power-bi/developer/mcp/remote-mcp-server-external-clients"
                ],
                "quote": "Workspace.Read.All or Workspace.ReadWrite.All"
            },
            "oauth_resource": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/power-bi/developer/mcp/remote-mcp-server-external-clients"
                ],
                "quote": "Resource URI: https://analysis.windows.net/powerbi/api"
            },
            "bearer": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/power-bi/developer/embedded/troubleshoot-rest-api"
                ],
                "quote": "Authorization: Bearer"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/power-bi/developer/mcp/mcp-servers-overview",
                    "https://learn.microsoft.com/en-us/power-bi/developer/mcp/remote-mcp-server-external-clients",
                    "https://api.fabric.microsoft.com/.well-known/oauth-protected-resource/v1/mcp/powerbi",
                    "https://api.fabric.microsoft.com/.well-known/oauth-protected-resource/v1/mcp/powerbi/authoring"
                ],
                "quote": "Users can use the Power BI Model Context Protocol server endpoint (preview)."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/connectors/powerbi/",
                    "https://learn.microsoft.com/en-us/fabric/real-time-hub/create-streams-fabric-workspace-item-events"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.microsoft_power_bi_owner_workspace_receipt",
                "detail": "The documented sample workspace returned HTTP 403 with an empty body without a token. The positive receipt describes a workspace and cannot identify the signed-in user or the token's tenant. An owner-issued delegated token and successful read remain unverified. Power BI Embedded service principal profiles, Power BI Report Server, and Fabric REST have separate setup."
            },
            {
                "surface": "api",
                "needs": "api.microsoft_power_bi_product_action_projection",
                "detail": "The named SDK action reads one owner-configured workspace and exposes no report or semantic-model query. Settings-bound request paths are unavailable to the guided product OpenAPI projection. The wider Power BI REST reference lists administration, content changes, and embedding operations. No workspace-only first-party import document is qualified."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.microsoft_power_bi_catalog_setup",
                "detail": "The guided catalog API connection currently accepts key-based credentials. The SDK request takes a host-acquired token for the Power BI Service resource, separate from Graph and Fabric audiences. The host's end-to-end tenant consent and exchange remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.microsoft_power_bi_owner_grant",
                "detail": "Anonymous initialization returned HTTP 401 for the hosted Consumption and Authoring servers at https://api.fabric.microsoft.com/v1/mcp/powerbi and https://api.fabric.microsoft.com/v1/mcp/powerbi/authoring. Both advertise the Fabric https://api.fabric.microsoft.com/.default scope in public metadata. Microsoft documents tenant enablement, a preregistered Entra app with its exact callback, and separate delegated Power BI permissions for each server. The Consumption setup includes dataset reads and ML model execution and the Authoring setup includes semantic-model writes. A restricted grant and authorized tool discovery remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.microsoft_power_bi_native_delivery",
                "detail": "Microsoft documents Power Automate triggers for Power BI alerts and goals, and separate Fabric workspace item streams with documented Power BI item limitations. A signed direct callback for the workspace metadata API and its registration lifecycle remain unverified."
            }
        ]
    }
};
