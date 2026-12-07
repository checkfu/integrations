declare const _default: {
    readonly format: 1;
    readonly id: "oracle-fusion-cloud";
    readonly name: "Oracle Fusion Cloud";
    readonly reference: {
        readonly domain: "oracle.com";
        readonly categories: readonly ["accounting"];
        readonly credentials: {
            readonly fusion_access_token: {
                readonly type: "secret";
                readonly label: "Oracle Fusion Applications OAuth access token";
                readonly permissions: "Use a token from the OCI IAM identity domain associated with the Fusion environment. The Fusion resource server scope and the user's Fusion privileges determine access. Ask the tenant administrator for the narrowest grant that can read the intended metadata.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "Obtain the token through the Fusion Applications identity domain and approved client. The resource scope comes from that tenant's registered Fusion service.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.oracle.com/en/cloud/saas/applications-common/26d/farca/Access_Metadata.html";
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.oracle.com/en/cloud/saas/applications-common/26d/oaext/configure-oauth.html"];
                readonly quote: "The scope is defined by the resource application administrator.";
            };
            readonly token_endpoint: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.oracle.com/en/cloud/saas/applications-common/26d/oaext/configure-oauth.html"];
                readonly quote: "The IDCS URL appended with /oauth2/v1/token is used as the Access Token URL.";
            };
            readonly bearer: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.oracle.com/en/cloud/saas/applications-common/26d/oaext/configure-oauth.html"];
                readonly quote: "Authorization: Bearer";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.oracle.com/en/cloud/saas/applications-common/26d/farca/Access_Metadata.html", "https://docs.oracle.com/en/cloud/saas/applications-common/26d/farca/rest-endpoints.html", "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_1546938065.html"];
                readonly quote: "https://servername.fa.us2.oraclecloud.com/fscmRestApi/resources/11.13.18.05/announcements/describe";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.oracle.com/en/cloud/saas/fusion-ai/26d/aiaas/add-mcp-tool.html", "https://docs.oracle.com/en/cloud/saas/fusion-ai/26d/aiaas/access-agents-beyond-fusion.html", "https://docs.oracle.com/en/cloud/paas/application-integration/aiagents/faqs-projects-mcp-servers.html"];
                readonly quote: "Only integrations registered as agentic AI tools are discoverable through MCP.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.oracle.com/en/cloud/saas/applications-common/26d/farca/op-ess-rest-scheduler-v1-requests-requestid-subscribe-post.html", "https://docs.oracle.com/en/cloud/saas/applications-common/26d/farca/op-ess-rest-scheduler-v1-requests-requestid-subscribe-delete.html"];
                readonly quote: "Registers for the callback URL in case it is not done during request submission.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.oracle_fusion_tenant_metadata_receipt";
            readonly detail: "The documented GET /fscmRestApi/resources/11.13.18.05/announcements/describe reads the schema for one resource. It describes fields, links, and available operations without listing announcement records. Oracle uses a placeholder tenant hostname. No vendor public tenant is supplied for validating authentication or a successful receipt. An owner-approved Fusion host, narrow tenant grant, and matching metadata receipt are needed before exposing the read.";
        }, {
            readonly surface: "api";
            readonly needs: "api.oracle_fusion_tenant_openapi";
            readonly detail: "Oracle documents application/vnd.oracle.openapi3+json on the authenticated describe route. The result depends on the tenant and resource. No tenant OpenAPI import is qualified. Fusion Applications under fscmRestApi, Spectra under /api, NetSuite SuiteTalk, and OCI administration are separate APIs.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.oracle_fusion_identity_domain";
            readonly detail: "Obtain the authorization and token endpoints from the Fusion tenant's OCI IAM identity domain. Oracle uses /oauth2/v1/authorize and /oauth2/v1/token and requires a tenant-specific client and resource scope. The catalog has no qualified audience, privilege, or owner sign-in for this route. The guided catalog API connection currently accepts key-based credentials.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.oracle_fusion_owner_project";
            readonly detail: "Fusion AI Agent Studio connects outward to MCP servers and offers separate REST agent invocation subject to tenant roles. Oracle Integration can publish a selected project's integrations as a project-specific OAuth MCP server. No generally connectable Fusion Applications metadata MCP endpoint or owner-approved project tool scope is qualified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.oracle_fusion_scheduler_callback_proof";
            readonly detail: "Oracle Enterprise Scheduler documents callback registration and removal on a specific request ID. Direct OAuth is one supported callback security scheme and uses owner-configured credential settings. A matching callback delivery proof, lifecycle, and scope remain unverified.";
        }];
    };
};
export default _default;
