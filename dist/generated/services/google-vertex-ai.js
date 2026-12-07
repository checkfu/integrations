export default {
    "format": 1,
    "id": "google-vertex-ai",
    "name": "Google Vertex AI",
    "reference": {
        "domain": "cloud.google.com",
        "categories": [
            "infrastructure"
        ],
        "settings": [
            {
                "id": "project_id",
                "label": "Google Cloud project ID",
                "pattern": "^[a-z][a-z0-9-]{4,28}[a-z0-9]$",
                "help": "Enter the project ID that contains your deployed endpoints."
            },
            {
                "id": "location",
                "placeholder": "us-central1",
                "label": "Google Cloud endpoint region",
                "pattern": "^[a-z]+(?:-[a-z]+){1,3}[0-9]+$",
                "help": "Enter the region of those endpoints, such as us-central1."
            }
        ],
        "credentials": {
            "google_oauth": {
                "type": "oauth",
                "label": "Sign in with your Google OAuth client",
                "authorization_url": "https://accounts.google.com/o/oauth2/v2/auth",
                "token_url": "https://oauth2.googleapis.com/token",
                "client_auth": "client_secret_post",
                "authorization_params": {
                    "access_type": "offline"
                },
                "scopes": [
                    "https://www.googleapis.com/auth/aiplatform"
                ],
                "permissions": "The aiplatform OAuth scope allows other operations within the signed-in principal's IAM grants. Use a dedicated principal with a custom role granting aiplatform.endpoints.list in the selected project.",
                "client": {
                    "setup": [
                        "Enable the Agent Platform API (aiplatform.googleapis.com) and create a Web application OAuth client in Google Cloud.",
                        "Register this exact authorized redirect URI: {redirect_url}",
                        "Select a project and region where the caller can list at least one endpoint to verify credential access."
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{location}-aiplatform.googleapis.com/v1",
                "accepts": [
                    {
                        "credential": "google_oauth",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /projects/{project_id}/locations/{location}/endpoints?pageSize=1&readMask=name",
                    "response_fields": [
                        "endpoints.0.name"
                    ]
                },
                "actions": [
                    {
                        "name": "list_one_endpoint",
                        "request": "GET /projects/{project_id}/locations/{location}/endpoints?pageSize=1&readMask=name,displayName,createTime,updateTime",
                        "summary": "Read the resource name, display name, and timestamps of at most one visible endpoint in the configured project and region."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/identity/protocols/oauth2/web-server",
                    "https://accounts.google.com/.well-known/openid-configuration"
                ],
                "quote": "Authorization: Bearer access_token"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cloud.google.com/gemini-enterprise-agent-platform/reference/rest/v1/projects.locations.endpoints/list",
                    "https://docs.cloud.google.com/gemini-enterprise-agent-platform/reference/rpc/google.cloud.aiplatform.v1#google-cloud-aiplatform-v1-endpointservice",
                    "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/deploy-model-api",
                    "https://docs.cloud.google.com/resource-manager/docs/creating-managing-projects"
                ],
                "quote": "IAM permission on the parent resource: aiplatform.endpoints.list"
            },
            "discovery": {
                "read": "2026-12-07",
                "from": [
                    "https://aiplatform.googleapis.com/$discovery/rest?version=v1",
                    "https://docs.cloud.google.com/docs/discovery/apis",
                    "https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes",
                    "https://aistudio.google.com/docs/api-key.md"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cloud.google.com/gemini-enterprise-agent-platform/reference/use-agent-platform-mcp",
                    "https://docs.cloud.google.com/gemini-enterprise-agent-platform/reference/mcp",
                    "https://docs.cloud.google.com/mcp/authenticate-mcp",
                    "https://aiplatform.googleapis.com/.well-known/oauth-protected-resource/mcp/endpoints",
                    "https://accounts.google.com/.well-known/oauth-authorization-server"
                ],
                "quote": "Google and Google Cloud remote MCP servers don't support Dynamic Client Registration or OAuth Client ID Metadata Documents."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/general/audit-logging",
                    "https://docs.cloud.google.com/eventarc/standard/docs/run/route-trigger-cloud-audit-logs"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.vertex_ai_owner_credential_check",
                "detail": "The anonymous regional request returns 401. The positive check requires an existing visible endpoint. An empty list cannot establish the credential receipt, and an endpoint name provides no caller identity. A live positive check in an owner-authorized project remains unverified."
            },
            {
                "surface": "api",
                "needs": "api.vertex_ai_document_projection",
                "detail": "Google calls this control plane Gemini Enterprise Agent Platform, formerly Vertex AI. Its REST Discovery document covers administration and inference. The named action reads endpoint metadata only. The separate Google Gemini API provider uses an AI Studio key and the Gemini Developer API."
            },
            {
                "surface": "mcp",
                "needs": "mcp.vertex_ai_read_restriction_and_owner_consent",
                "detail": "The managed endpoints server publishes the aiplatform OAuth scope. Anonymous stateless tools/list advertises create_endpoint, get_endpoint, list_endpoints, update_endpoint, delete_endpoint, and get_operation. Google requires a preregistered OAuth client, roles/mcp.toolUser, and the IAM grants for each operation. The catalog has no confirmed read-only MCP setup or owner-authorized tool result. Other managed routes can run inference and tune models."
            },
            {
                "surface": "events",
                "needs": "events.vertex_ai_routed_audit_logs",
                "detail": "Google publishes product audit log events, and Eventarc can route Cloud Audit Logs through managed triggers. A direct signed product callback and its registration lifecycle remain unverified."
            }
        ]
    }
};
