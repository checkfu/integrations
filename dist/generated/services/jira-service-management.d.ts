declare const _default: {
    readonly format: 1;
    readonly id: "jira-service-management";
    readonly name: "Jira Service Management";
    readonly reference: {
        readonly domain: "atlassian.com";
        readonly categories: readonly ["customer-support", "it-service-management"];
        readonly settings: readonly [{
            readonly id: "cloud_id";
            readonly label: "Atlassian Cloud ID";
            readonly placeholder: "00000000-0000-0000-0000-000000000001";
            readonly pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?:-[a-z0-9][a-z0-9-]{0,62})?$";
            readonly help: "Use the complete site ID returned by Atlassian's OAuth accessible-resources endpoint for the selected Jira Service Management Cloud site.";
        }, {
            readonly id: "service_desk_id";
            readonly label: "Jira service desk ID";
            readonly placeholder: "1";
            readonly pattern: "^[1-9][0-9]{0,18}$";
            readonly help: "Enter the numeric ID of the one service desk. Atlassian's project key and prefixed identifier aliases are outside this read.";
        }];
        readonly credentials: {
            readonly cloud_sign_in: {
                readonly type: "oauth";
                readonly label: "Atlassian OAuth 2.0 for service desk metadata";
                readonly permissions: "Request read:servicedesk:jira-service-management. The consenting user needs access to the selected service desk. Atlassian applies that user's permissions and app access rules.";
                readonly authorization_url: "https://auth.atlassian.com/authorize";
                readonly token_url: "https://auth.atlassian.com/oauth/token";
                readonly authorization_params: {
                    readonly audience: "api.atlassian.com";
                    readonly prompt: "consent";
                };
                readonly client_auth: "client_secret_post";
                readonly scopes: readonly ["read:servicedesk:jira-service-management"];
                readonly client: {
                    readonly setup: readonly ["Use the integration's registered Atlassian OAuth 2.0 application with a resource-level grant and Jira Service Management API permission.", "Configure the application's exact callback URL: {redirect_url}", "Consent to the intended Jira Service Management Cloud site as a user with access to the service desk."];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.atlassian.com";
                readonly url: "https://developer.atlassian.com/cloud/jira/service-desk/rest/api-group-servicedesk/#api-rest-servicedeskapi-servicedesk-servicedeskid-get";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "cloud_sign_in";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /ex/jira/{cloud_id}/rest/servicedeskapi/servicedesk/{service_desk_id}";
                    readonly response_fields: readonly ["id", "projectId", "projectKey"];
                };
                readonly actions: readonly [{
                    readonly name: "get_service_desk";
                    readonly request: "GET /ex/jira/{cloud_id}/rest/servicedeskapi/servicedesk/{service_desk_id}";
                    readonly summary: "Read one configured service desk's ID, linked project identifiers, names, project type and API link.";
                    readonly response_media_type: "application/json";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.atlassian.com/cloud/jira/service-desk/rest/api-group-servicedesk/#api-rest-servicedeskapi-servicedesk-servicedeskid-get", "https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#project-identifiers", "https://dac-static.atlassian.com/cloud/jira/service-desk/swagger.v3.json"];
                readonly quote: "Permission to access the Service Desk.";
            };
            readonly authorization: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.atlassian.com/cloud/jira/service-desk/rest/intro", "https://developer.atlassian.com/cloud/jira/service-desk/scopes-for-oauth-2-3LO-and-forge-apps.md", "https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps.md", "https://ecosystem.atlassian.net/_edge/tenant_info"];
                readonly quote: "https://auth.atlassian.com/oauth/token";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.atlassian.com/atlassian-ai-gateway/docs/supported-tools/", "https://support.atlassian.com/atlassian-ai-gateway/docs/configure-authentication-via-api-token/", "https://support.atlassian.com/security-and-access-policies/docs/control-atlassian-mcp-server-settings/", "https://mcp.atlassian.com/.well-known/oauth-protected-resource/v2/mcp", "https://auth.atlassian.com/.well-known/oauth-authorization-server/VCeDsk8ZHncYF1g234fKtc4lNipbBhu3"];
                readonly quote: "read:jsm:agent-interface";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.atlassian.com/jira-service-management-cloud/docs/integrate-with-webhook/", "https://developer.atlassian.com/cloud/jira/platform/webhooks/"];
                readonly quote: "You can also define custom headers to add the Webhook call.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.jira_service_management_owner_desk_receipt";
            readonly detail: "The scoped read requires a registered application, site consent, and access to the service desk. Atlassian's gateway returned 401 for an anonymous request with an Atlassian-owned public Cloud ID and a synthetic desk ID. The receipt's id identifies a desk, so the check exports no Atlassian account identity. An authorized receipt and a registered-client round trip remain unverified. The named action covers desk metadata. The full service API includes customer lists, requests, and mutations.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.jira_service_management_host_client";
            readonly detail: "Atlassian documents a registered OAuth 2.0 app and resource-level grants restricted to consented sites. The catalog API setup has no OAuth credential ingestion. The credential header builder accepts a separately issued 3LO access token. Jira REST uses a JSON token exchange distinct from the MCP OAuth flow. An end-to-end host sign-in and exchange remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.jira_service_management_atlassian_gateway_scope";
            readonly detail: "The shared Atlassian MCP gateway at https://mcp.atlassian.com/v2/mcp returned 401 with matching protected-resource metadata. It advertises a distinct issuer, dynamic registration, client ID metadata documents, and S256. It includes JSM request and Operations tools under JSM agent-interface permissions, alongside cross-product tools. Enriched Teamwork Graph calls can use Rovo credits. Organization approval, a metadata-only grant, and an authorized listing remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.jira_service_management_operations_delivery_proof";
            readonly detail: "Jira Service Management Operations supports outgoing alert webhooks on Service Collection Premium and Enterprise, with configurable HTTP headers. The Jira platform documents signed work-item webhooks separately. The Operations integration's own signing scheme and a matching vendor delivery fixture remain unverified.";
        }];
    };
};
export default _default;
