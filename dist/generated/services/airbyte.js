export default {
    "format": 1,
    "id": "airbyte",
    "name": "Airbyte",
    "reference": {
        "domain": "airbyte.com",
        "categories": [
            "databases",
            "infrastructure"
        ],
        "settings": [
            {
                "id": "workspace_id",
                "label": "Airbyte Cloud workspace UUID",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$",
                "help": "Use the UUID of the existing workspace you want to check."
            }
        ],
        "credentials": {
            "cloud_application": {
                "type": "client_credentials",
                "label": "Airbyte Cloud application",
                "token_url": "https://api.airbyte.com/v1/applications/token",
                "permissions": "The short-lived API token acts with the application's owner permissions. Use a dedicated application for a Workspace Reader where Airbyte Cloud RBAC is available. The check reads only the configured workspace and uses its workspace UUID as the receipt.",
                "client": {
                    "setup": [
                        "In Airbyte Cloud, open Settings, Account, and Applications to create an application for the intended workspace.",
                        "Obtain a short-lived access token with Airbyte's documented JSON application token request. Tokens expire after 900 seconds."
                    ]
                }
            },
            "knowledge_oauth": {
                "type": "oauth_discovered",
                "label": "Connect to Airbyte's documentation MCP",
                "discover": "https://airbyte.mcp.kapa.ai/",
                "registration": "dynamic",
                "permissions": "The Airbyte Knowledge MCP searches public Airbyte documentation, API specifications, videos, issues, and pull requests. It uses Kapa's OAuth issuer and does not access Airbyte workspace data or connector credentials."
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://reference.airbyte.com/reference/getworkspace",
                "base_url": "https://api.airbyte.com/v1",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "cloud_application",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {access_token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /workspaces/{workspace_id}",
                    "account": "{workspaceId}",
                    "response_fields": [
                        "workspaceId",
                        "name",
                        "dataResidency"
                    ]
                }
            },
            "mcp": {
                "url": "https://airbyte.mcp.kapa.ai/",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "knowledge_oauth"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.airbyte.com/platform/using-airbyte/configuring-api-access",
                    "https://reference.airbyte.com/reference/createaccesstoken.md",
                    "https://docs.airbyte.com/developers/api-documentation"
                ],
                "quote": "Access tokens expire in 15 minutes."
            },
            "permissions": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.airbyte.com/platform/access-management/rbac",
                    "https://docs.airbyte.com/platform/access-management/manage-users"
                ],
                "quote": "In a workspace role, Airbyte scopes permissions to that specific workspace."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://reference.airbyte.com/reference/getworkspace.md",
                    "https://reference.airbyte.com/reference/getting-started"
                ],
                "quote": "Get a Workspace by the id in the path."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.airbyte.com/platform/airbyte-knowledge-mcp",
                    "https://airbyte.mcp.kapa.ai/.well-known/oauth-protected-resource",
                    "https://mcp.kapa.ai/.well-known/oauth-authorization-server/auth/public"
                ],
                "quote": "https://mcp.kapa.ai/auth/public/register"
            },
            "operational_mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.airbyte.com/platform/airbyte-mcp/install",
                    "https://docs.airbyte.com/platform/airbyte-mcp/self-managed",
                    "https://docs.airbyte.com/platform/context-layer/manage-access"
                ],
                "quote": "https://mcp.airbyte.com/mcp?read-only=true"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.airbyte.com/release_notes/self-managed/v-1.5",
                    "https://reference.airbyte.com/reference/getworkspace.md"
                ],
                "quote": "Use the Airbyte API to view and change email and webhook notification settings in your workspace."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.airbyte_cloud_owner_read_and_response_projection",
                "detail": "The selected-workspace route returned 401 for an anonymous request with a synthetic UUID. The official response schema includes notification callback URLs that can contain secrets. The credential check reads the workspace UUID as its receipt. A named action requires a response projection that excludes callback URLs. An owner-authorized Cloud response and self-managed API auth remain unverified."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.airbyte_json_application_exchange",
                "detail": "Airbyte Cloud issues 900-second bearer tokens through its JSON application token route. The guide uses grant-type, while the token OpenAPI schema requires grant_type and declares a grant-type property. The request planner accepts an already issued token. Automated issuance and the exact grant field remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.airbyte_knowledge_consent_and_cloud_permissions",
                "detail": "Airbyte's Knowledge server returned 401 and published resource-bound Kapa metadata for Dynamic Client Registration and S256. Actual registration, consent, and tool access remain unverified. The Cloud operations MCP is separate. Its read-only mode can still read underlying source and destination data when an admin enables agent access. That variant and the separate self-managed Core server remain outside the catalog MCP preset."
            },
            {
                "surface": "events",
                "needs": "events.airbyte_workspace_notification_proof",
                "detail": "Airbyte documents workspace email and webhook settings for sync failures and other notifications. A vendor-signed fixture and a receiver-owned subscription or cleanup lifecycle remain unverified."
            }
        ]
    }
};
