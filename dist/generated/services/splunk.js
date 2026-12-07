export default {
    "format": 1,
    "id": "splunk",
    "name": "Splunk",
    "reference": {
        "domain": "splunk.com",
        "categories": [
            "analytics",
            "monitoring"
        ],
        "settings": [
            {
                "id": "management_host",
                "label": "Splunk management hostname",
                "placeholder": "deployment.splunkcloud.com",
                "help": "Enter the hostname only. Use the Splunk Cloud Platform deployment hostname under splunkcloud.com or the owner-provided Splunk Enterprise management hostname. Both requests use HTTPS on port 8089.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentials": {
            "management_token": {
                "type": "secret",
                "label": "Splunk platform authentication token",
                "permissions": "The token acts with its user's roles and capabilities on the issuing deployment. Use a dedicated user with read access to the intended saved searches.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Splunk authentication token",
                        "secret": true,
                        "help": "With token authentication enabled, create a static token in Splunk Web under Settings, Tokens, or obtain one from an authorized administrator. Copy the full token when it is shown. Creating your own token requires edit_tokens_own, while creating one for another user requires edit_tokens_all."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://help.splunk.com/en/splunk-enterprise/leverage-rest-apis/rest-api-user-manual/10.4/rest-api-user-manual/basic-concepts-about-the-splunk-platform-rest-api",
                "base_url": "https://{management_host}:8089/services",
                "accepts": [
                    {
                        "credential": "management_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /authentication/current-context?output_mode=json",
                    "response_fields": [
                        "entry.0.content.username"
                    ],
                    "account": "{entry.0.content.username}"
                },
                "actions": [
                    {
                        "name": "list_one_saved_search",
                        "request": "GET /saved/searches?count=1&offset=0&output_mode=json",
                        "summary": "Read at most one saved-search configuration in the token user's default app context without dispatching a search."
                    }
                ]
            }
        },
        "sources": {
            "cloud_address": {
                "read": "2026-12-07",
                "from": [
                    "https://help.splunk.com/en/splunk-cloud-platform/leverage-rest-apis/rest-api-tutorials/10.5.2605/rest-api-tutorials/access-requirements-and-limitations-for-the-splunk-cloud-platform-rest-api"
                ],
                "quote": "Splunk Support opens port 8089 for REST access."
            },
            "enterprise_address": {
                "read": "2026-12-07",
                "from": [
                    "https://raw.githubusercontent.com/splunk/splunk-sdk-javascript/master/lib/context.js"
                ],
                "quote": "this.port          = params.port || 8089;"
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://help.splunk.com/en/splunk-enterprise/administer/manage-users-and-security/10.4/authenticate-into-the-splunk-platform-with-tokens/use-authentication-tokens"
                ],
                "quote": "Authorization: Bearer"
            },
            "token_scope": {
                "read": "2026-12-07",
                "from": [
                    "https://help.splunk.com/en/splunk-enterprise/administer/manage-users-and-security/10.4/authenticate-into-the-splunk-platform-with-tokens/use-authentication-tokens",
                    "https://help.splunk.com/en/splunk-enterprise/administer/manage-users-and-security/10.6/authenticate-into-the-splunk-platform-with-tokens/create-authentication-tokens"
                ],
                "quote": "Your access is the same as what you have if you logged in with credentials."
            },
            "api_check": {
                "read": "2026-12-07",
                "from": [
                    "https://help.splunk.com/en/splunk-enterprise/leverage-rest-apis/rest-api-reference/10.4/access-endpoints/access-endpoint-descriptions",
                    "https://help.splunk.com/en/splunk-cloud-platform/rest-api-reference/10.6/access-endpoints/access-endpoint-descriptions",
                    "https://raw.githubusercontent.com/splunk/splunk-sdk-javascript/master/lib/paths.js",
                    "https://raw.githubusercontent.com/splunk/splunk-sdk-javascript/master/lib/service.js"
                ],
                "quote": "let username = response.data.entry[0].content.username;"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://help.splunk.com/en/splunk-enterprise/leverage-rest-apis/rest-api-user-manual/10.4/rest-api-user-manual/basic-concepts-about-the-splunk-platform-rest-api",
                    "https://help.splunk.com/en/splunk-enterprise/leverage-rest-apis/rest-api-reference/10.4/search-endpoints/search-endpoint-descriptions",
                    "https://help.splunk.com/en/splunk-cloud-platform/rest-api-reference/10.3.2512/search-endpoints/search-endpoint-descriptions"
                ],
                "quote": "The maximum number of entries returned for this operation, which is the value of count in the GET operation."
            },
            "openapi": {
                "read": "2026-12-07",
                "from": [
                    "https://help.splunk.com/en/splunk-cloud-platform/administer/admin-config-service-manual/10.4.2604/using-the-admin-config-service-acs--api/basic-setup-and-usage-concepts-for-the-admin-config-service-acs-api",
                    "https://admin.splunk.com/service/info/specs/v2/openapi.json"
                ]
            },
            "platform_mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://help.splunk.com/en/splunk-cloud-platform/mcp-server-for-splunk-platform/2.2/set-up-and-connect-to-splunk-mcp-server/connecting-to-the-mcp-server-and-settings"
                ],
                "quote": "These tokens are intended for MCP authentication and cannot be used for direct Splunk API calls."
            },
            "platform_mcp_oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://help.splunk.com/en/splunk-cloud-platform/mcp-server-for-splunk-platform/2.2/connect-splunk-mcp-server-to-other-products-and-clients/oauth-for-mcp-server"
                ],
                "quote": "Codex requires dynamic client registration, which is not supported by the Splunk MCP Server OAuth implementation."
            },
            "observability": {
                "read": "2026-12-07",
                "from": [
                    "https://dev.splunk.com/observability/reference/api/apm_profiling/latest/",
                    "https://help.splunk.com/en/splunk-cloud-platform/mcp-server-for-splunk-platform/2.1/connect-splunk-mcp-server-to-other-products-and-clients/configure-splunk-observability-tools-with-splunk-mcp-server"
                ],
                "quote": "Send an access token in the X-SF-TOKEN header."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://help.splunk.com/en/splunk-enterprise/alert-and-respond/alerting-manual/10.4/configure-alert-actions/use-a-webhook-alert-action",
                    "https://help.splunk.com/en/splunk-enterprise/alert-and-respond/alerting-manual/10.4/manage-alert-and-alert-action-permissions/configure-webhook-allow-list",
                    "https://help.splunk.com/en/splunk-cloud-platform/administer/admin-manual/10.8/configure-your-splunk-cloud-platform-deployment/configure-webhook-allow-list-using-splunk-web"
                ],
                "quote": "The target URL must also be specified on the webhook allow list."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.splunk_management_access",
                "detail": "The Cloud Platform management API is limited to the search tier and might require a search API IP allow list or Splunk Support enablement. Cloud trial deployments lack REST API access. Enterprise can use a custom management port. The catalog uses port 8089 and live access on the configured deployment remains unverified."
            },
            {
                "surface": "api",
                "needs": "api.splunk_platform_openapi",
                "detail": "Splunk publishes an OpenAPI document for Cloud Admin Config Service. It describes a separate administrative API with write operations. The platform management requests use the endpoint references."
            },
            {
                "surface": "api",
                "needs": "api.splunk_observability_realm",
                "detail": "The Splunk Observability Cloud API uses the organization's region-specific Observability endpoint and X-SF-TOKEN access credentials. Platform management tokens and routing are separate."
            },
            {
                "surface": "mcp",
                "needs": "mcp.splunk_platform_deployment",
                "detail": "The Splunk MCP Server app uses a deployment-specific Splunk Web endpoint on HTTPS port 443 or a direct /services/mcp endpoint on the management port. It uses an encrypted MCP token. Eligible Cloud Platform stacks also support administrator-registered OAuth 2.1 clients with PKCE. Deployment discovery and tool access require owner configuration and remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.splunk_observability_gateway",
                "detail": "Observability tools can use the regional Splunk MCP Gateway with an Observability access token in X-SF-TOKEN and its X-SF-REALM value. The platform token connection is separate. The same gateway documents an administrator-registered OAuth client with Unified Identity, the splunk_tenant parameter, and X-SPLUNK-O11Y-TOOL-SETS. Gateway authentication and tools remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.splunk_alert_delivery_proof",
                "detail": "The platform's built-in webhook is an alert action on a saved search. Its destination must be allowlisted, through alert_actions.conf in Enterprise or Splunk Web in Cloud Platform. The JSON POST includes the search ID and first result row. An authenticated delivery fixture and body-signing protocol remain unverified."
            }
        ]
    }
};
