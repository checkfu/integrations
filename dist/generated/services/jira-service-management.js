export default {
    "format": 1,
    "id": "jira-service-management",
    "name": "Jira Service Management",
    "reference": {
        "domain": "atlassian.com",
        "categories": [
            "customer-support",
            "it-service-management"
        ],
        "settings": [
            {
                "id": "cloud_id",
                "label": "Atlassian Cloud ID",
                "placeholder": "00000000-0000-0000-0000-000000000001",
                "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?:-[a-z0-9][a-z0-9-]{0,62})?$",
                "help": "Use the complete site ID returned by Atlassian's OAuth accessible-resources endpoint for the selected Jira Service Management Cloud site."
            },
            {
                "id": "service_desk_id",
                "label": "Jira service desk ID",
                "placeholder": "1",
                "pattern": "^[1-9][0-9]{0,18}$",
                "help": "Enter the numeric ID of the one service desk. Atlassian's project key and prefixed identifier aliases are outside this read."
            }
        ],
        "credentials": {
            "cloud_sign_in": {
                "type": "oauth",
                "label": "Atlassian OAuth 2.0 for service desk metadata",
                "permissions": "Request read:servicedesk:jira-service-management. The consenting user needs access to the selected service desk. Atlassian applies that user's permissions and app access rules.",
                "authorization_url": "https://auth.atlassian.com/authorize",
                "token_url": "https://auth.atlassian.com/oauth/token",
                "authorization_params": {
                    "audience": "api.atlassian.com",
                    "prompt": "consent"
                },
                "client_auth": "client_secret_post",
                "scopes": [
                    "read:servicedesk:jira-service-management"
                ],
                "client": {
                    "setup": [
                        "Use the integration's registered Atlassian OAuth 2.0 application with a resource-level grant and Jira Service Management API permission.",
                        "Configure the application's exact callback URL: {redirect_url}",
                        "Consent to the intended Jira Service Management Cloud site as a user with access to the service desk."
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.atlassian.com",
                "url": "https://developer.atlassian.com/cloud/jira/service-desk/rest/api-group-servicedesk/#api-rest-servicedeskapi-servicedesk-servicedeskid-get",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "cloud_sign_in",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /ex/jira/{cloud_id}/rest/servicedeskapi/servicedesk/{service_desk_id}",
                    "response_fields": [
                        "id",
                        "projectId",
                        "projectKey"
                    ]
                },
                "actions": [
                    {
                        "name": "get_service_desk",
                        "request": "GET /ex/jira/{cloud_id}/rest/servicedeskapi/servicedesk/{service_desk_id}",
                        "summary": "Read one configured service desk's ID, linked project identifiers, names, project type and API link.",
                        "response_media_type": "application/json"
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.atlassian.com/cloud/jira/service-desk/rest/api-group-servicedesk/#api-rest-servicedeskapi-servicedesk-servicedeskid-get",
                    "https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#project-identifiers",
                    "https://dac-static.atlassian.com/cloud/jira/service-desk/swagger.v3.json"
                ],
                "quote": "Permission to access the Service Desk."
            },
            "authorization": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.atlassian.com/cloud/jira/service-desk/rest/intro",
                    "https://developer.atlassian.com/cloud/jira/service-desk/scopes-for-oauth-2-3LO-and-forge-apps.md",
                    "https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps.md",
                    "https://ecosystem.atlassian.net/_edge/tenant_info"
                ],
                "quote": "https://auth.atlassian.com/oauth/token"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://support.atlassian.com/atlassian-ai-gateway/docs/supported-tools/",
                    "https://support.atlassian.com/atlassian-ai-gateway/docs/configure-authentication-via-api-token/",
                    "https://support.atlassian.com/security-and-access-policies/docs/control-atlassian-mcp-server-settings/",
                    "https://mcp.atlassian.com/.well-known/oauth-protected-resource/v2/mcp",
                    "https://auth.atlassian.com/.well-known/oauth-authorization-server/VCeDsk8ZHncYF1g234fKtc4lNipbBhu3"
                ],
                "quote": "read:jsm:agent-interface"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://support.atlassian.com/jira-service-management-cloud/docs/integrate-with-webhook/",
                    "https://developer.atlassian.com/cloud/jira/platform/webhooks/"
                ],
                "quote": "You can also define custom headers to add the Webhook call."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.jira_service_management_owner_desk_receipt",
                "detail": "The scoped read requires a registered application, site consent, and access to the service desk. Atlassian's gateway returned 401 for an anonymous request with an Atlassian-owned public Cloud ID and a synthetic desk ID. The receipt's id identifies a desk, so the check exports no Atlassian account identity. An authorized receipt and a registered-client round trip remain unverified. The named action covers desk metadata. The full service API includes customer lists, requests, and mutations."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.jira_service_management_host_client",
                "detail": "Atlassian documents a registered OAuth 2.0 app and resource-level grants restricted to consented sites. The catalog API setup has no OAuth credential ingestion. The credential header builder accepts a separately issued 3LO access token. Jira REST uses a JSON token exchange distinct from the MCP OAuth flow. An end-to-end host sign-in and exchange remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.jira_service_management_atlassian_gateway_scope",
                "detail": "The shared Atlassian MCP gateway at https://mcp.atlassian.com/v2/mcp returned 401 with matching protected-resource metadata. It advertises a distinct issuer, dynamic registration, client ID metadata documents, and S256. It includes JSM request and Operations tools under JSM agent-interface permissions, alongside cross-product tools. Enriched Teamwork Graph calls can use Rovo credits. Organization approval, a metadata-only grant, and an authorized listing remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.jira_service_management_operations_delivery_proof",
                "detail": "Jira Service Management Operations supports outgoing alert webhooks on Service Collection Premium and Enterprise, with configurable HTTP headers. The Jira platform documents signed work-item webhooks separately. The Operations integration's own signing scheme and a matching vendor delivery fixture remain unverified."
            }
        ]
    }
};
