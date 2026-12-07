declare const _default: {
    readonly format: 1;
    readonly id: "splunk";
    readonly name: "Splunk";
    readonly reference: {
        readonly domain: "splunk.com";
        readonly categories: readonly ["analytics", "monitoring"];
        readonly settings: readonly [{
            readonly id: "management_host";
            readonly label: "Splunk management hostname";
            readonly placeholder: "deployment.splunkcloud.com";
            readonly help: "Enter the hostname only. Use the Splunk Cloud Platform deployment hostname under splunkcloud.com or the owner-provided Splunk Enterprise management hostname. Both requests use HTTPS on port 8089.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentials: {
            readonly management_token: {
                readonly type: "secret";
                readonly label: "Splunk platform authentication token";
                readonly permissions: "The token acts with its user's roles and capabilities on the issuing deployment. Use a dedicated user with read access to the intended saved searches.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Splunk authentication token";
                    readonly secret: true;
                    readonly help: "With token authentication enabled, create a static token in Splunk Web under Settings, Tokens, or obtain one from an authorized administrator. Copy the full token when it is shown. Creating your own token requires edit_tokens_own, while creating one for another user requires edit_tokens_all.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://help.splunk.com/en/splunk-enterprise/leverage-rest-apis/rest-api-user-manual/10.4/rest-api-user-manual/basic-concepts-about-the-splunk-platform-rest-api";
                readonly base_url: "https://{management_host}:8089/services";
                readonly accepts: readonly [{
                    readonly credential: "management_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /authentication/current-context?output_mode=json";
                    readonly response_fields: readonly ["entry.0.content.username"];
                    readonly account: "{entry.0.content.username}";
                };
                readonly actions: readonly [{
                    readonly name: "list_one_saved_search";
                    readonly request: "GET /saved/searches?count=1&offset=0&output_mode=json";
                    readonly summary: "Read at most one saved-search configuration in the token user's default app context without dispatching a search.";
                }];
            };
        };
        readonly sources: {
            readonly cloud_address: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.splunk.com/en/splunk-cloud-platform/leverage-rest-apis/rest-api-tutorials/10.5.2605/rest-api-tutorials/access-requirements-and-limitations-for-the-splunk-cloud-platform-rest-api"];
                readonly quote: "Splunk Support opens port 8089 for REST access.";
            };
            readonly enterprise_address: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://raw.githubusercontent.com/splunk/splunk-sdk-javascript/master/lib/context.js"];
                readonly quote: "this.port          = params.port || 8089;";
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.splunk.com/en/splunk-enterprise/administer/manage-users-and-security/10.4/authenticate-into-the-splunk-platform-with-tokens/use-authentication-tokens"];
                readonly quote: "Authorization: Bearer";
            };
            readonly token_scope: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.splunk.com/en/splunk-enterprise/administer/manage-users-and-security/10.4/authenticate-into-the-splunk-platform-with-tokens/use-authentication-tokens", "https://help.splunk.com/en/splunk-enterprise/administer/manage-users-and-security/10.6/authenticate-into-the-splunk-platform-with-tokens/create-authentication-tokens"];
                readonly quote: "Your access is the same as what you have if you logged in with credentials.";
            };
            readonly api_check: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.splunk.com/en/splunk-enterprise/leverage-rest-apis/rest-api-reference/10.4/access-endpoints/access-endpoint-descriptions", "https://help.splunk.com/en/splunk-cloud-platform/rest-api-reference/10.6/access-endpoints/access-endpoint-descriptions", "https://raw.githubusercontent.com/splunk/splunk-sdk-javascript/master/lib/paths.js", "https://raw.githubusercontent.com/splunk/splunk-sdk-javascript/master/lib/service.js"];
                readonly quote: "let username = response.data.entry[0].content.username;";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.splunk.com/en/splunk-enterprise/leverage-rest-apis/rest-api-user-manual/10.4/rest-api-user-manual/basic-concepts-about-the-splunk-platform-rest-api", "https://help.splunk.com/en/splunk-enterprise/leverage-rest-apis/rest-api-reference/10.4/search-endpoints/search-endpoint-descriptions", "https://help.splunk.com/en/splunk-cloud-platform/rest-api-reference/10.3.2512/search-endpoints/search-endpoint-descriptions"];
                readonly quote: "The maximum number of entries returned for this operation, which is the value of count in the GET operation.";
            };
            readonly openapi: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.splunk.com/en/splunk-cloud-platform/administer/admin-config-service-manual/10.4.2604/using-the-admin-config-service-acs--api/basic-setup-and-usage-concepts-for-the-admin-config-service-acs-api", "https://admin.splunk.com/service/info/specs/v2/openapi.json"];
            };
            readonly platform_mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.splunk.com/en/splunk-cloud-platform/mcp-server-for-splunk-platform/2.2/set-up-and-connect-to-splunk-mcp-server/connecting-to-the-mcp-server-and-settings"];
                readonly quote: "These tokens are intended for MCP authentication and cannot be used for direct Splunk API calls.";
            };
            readonly platform_mcp_oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.splunk.com/en/splunk-cloud-platform/mcp-server-for-splunk-platform/2.2/connect-splunk-mcp-server-to-other-products-and-clients/oauth-for-mcp-server"];
                readonly quote: "Codex requires dynamic client registration, which is not supported by the Splunk MCP Server OAuth implementation.";
            };
            readonly observability: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://dev.splunk.com/observability/reference/api/apm_profiling/latest/", "https://help.splunk.com/en/splunk-cloud-platform/mcp-server-for-splunk-platform/2.1/connect-splunk-mcp-server-to-other-products-and-clients/configure-splunk-observability-tools-with-splunk-mcp-server"];
                readonly quote: "Send an access token in the X-SF-TOKEN header.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.splunk.com/en/splunk-enterprise/alert-and-respond/alerting-manual/10.4/configure-alert-actions/use-a-webhook-alert-action", "https://help.splunk.com/en/splunk-enterprise/alert-and-respond/alerting-manual/10.4/manage-alert-and-alert-action-permissions/configure-webhook-allow-list", "https://help.splunk.com/en/splunk-cloud-platform/administer/admin-manual/10.8/configure-your-splunk-cloud-platform-deployment/configure-webhook-allow-list-using-splunk-web"];
                readonly quote: "The target URL must also be specified on the webhook allow list.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.splunk_management_access";
            readonly detail: "The Cloud Platform management API is limited to the search tier and might require a search API IP allow list or Splunk Support enablement. Cloud trial deployments lack REST API access. Enterprise can use a custom management port. The catalog uses port 8089 and live access on the configured deployment remains unverified.";
        }, {
            readonly surface: "api";
            readonly needs: "api.splunk_platform_openapi";
            readonly detail: "Splunk publishes an OpenAPI document for Cloud Admin Config Service. It describes a separate administrative API with write operations. The platform management requests use the endpoint references.";
        }, {
            readonly surface: "api";
            readonly needs: "api.splunk_observability_realm";
            readonly detail: "The Splunk Observability Cloud API uses the organization's region-specific Observability endpoint and X-SF-TOKEN access credentials. Platform management tokens and routing are separate.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.splunk_platform_deployment";
            readonly detail: "The Splunk MCP Server app uses a deployment-specific Splunk Web endpoint on HTTPS port 443 or a direct /services/mcp endpoint on the management port. It uses an encrypted MCP token. Eligible Cloud Platform stacks also support administrator-registered OAuth 2.1 clients with PKCE. Deployment discovery and tool access require owner configuration and remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.splunk_observability_gateway";
            readonly detail: "Observability tools can use the regional Splunk MCP Gateway with an Observability access token in X-SF-TOKEN and its X-SF-REALM value. The platform token connection is separate. The same gateway documents an administrator-registered OAuth client with Unified Identity, the splunk_tenant parameter, and X-SPLUNK-O11Y-TOOL-SETS. Gateway authentication and tools remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.splunk_alert_delivery_proof";
            readonly detail: "The platform's built-in webhook is an alert action on a saved search. Its destination must be allowlisted, through alert_actions.conf in Enterprise or Splunk Web in Cloud Platform. The JSON POST includes the search ID and first result row. An authenticated delivery fixture and body-signing protocol remain unverified.";
        }];
    };
};
export default _default;
