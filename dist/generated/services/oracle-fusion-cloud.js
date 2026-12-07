export default {
    "format": 1,
    "id": "oracle-fusion-cloud",
    "name": "Oracle Fusion Cloud",
    "reference": {
        "domain": "oracle.com",
        "categories": [
            "accounting"
        ],
        "credentials": {
            "fusion_access_token": {
                "type": "secret",
                "label": "Oracle Fusion Applications OAuth access token",
                "permissions": "Use a token from the OCI IAM identity domain associated with the Fusion environment. The Fusion resource server scope and the user's Fusion privileges determine access. Ask the tenant administrator for the narrowest grant that can read the intended metadata.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "Obtain the token through the Fusion Applications identity domain and approved client. The resource scope comes from that tenant's registered Fusion service."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.oracle.com/en/cloud/saas/applications-common/26d/farca/Access_Metadata.html"
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.oracle.com/en/cloud/saas/applications-common/26d/oaext/configure-oauth.html"
                ],
                "quote": "The scope is defined by the resource application administrator."
            },
            "token_endpoint": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.oracle.com/en/cloud/saas/applications-common/26d/oaext/configure-oauth.html"
                ],
                "quote": "The IDCS URL appended with /oauth2/v1/token is used as the Access Token URL."
            },
            "bearer": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.oracle.com/en/cloud/saas/applications-common/26d/oaext/configure-oauth.html"
                ],
                "quote": "Authorization: Bearer"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.oracle.com/en/cloud/saas/applications-common/26d/farca/Access_Metadata.html",
                    "https://docs.oracle.com/en/cloud/saas/applications-common/26d/farca/rest-endpoints.html",
                    "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_1546938065.html"
                ],
                "quote": "https://servername.fa.us2.oraclecloud.com/fscmRestApi/resources/11.13.18.05/announcements/describe"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.oracle.com/en/cloud/saas/fusion-ai/26d/aiaas/add-mcp-tool.html",
                    "https://docs.oracle.com/en/cloud/saas/fusion-ai/26d/aiaas/access-agents-beyond-fusion.html",
                    "https://docs.oracle.com/en/cloud/paas/application-integration/aiagents/faqs-projects-mcp-servers.html"
                ],
                "quote": "Only integrations registered as agentic AI tools are discoverable through MCP."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.oracle.com/en/cloud/saas/applications-common/26d/farca/op-ess-rest-scheduler-v1-requests-requestid-subscribe-post.html",
                    "https://docs.oracle.com/en/cloud/saas/applications-common/26d/farca/op-ess-rest-scheduler-v1-requests-requestid-subscribe-delete.html"
                ],
                "quote": "Registers for the callback URL in case it is not done during request submission."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.oracle_fusion_tenant_metadata_receipt",
                "detail": "The documented GET /fscmRestApi/resources/11.13.18.05/announcements/describe reads the schema for one resource. It describes fields, links, and available operations without listing announcement records. Oracle uses a placeholder tenant hostname. No vendor public tenant is supplied for validating authentication or a successful receipt. An owner-approved Fusion host, narrow tenant grant, and matching metadata receipt are needed before exposing the read."
            },
            {
                "surface": "api",
                "needs": "api.oracle_fusion_tenant_openapi",
                "detail": "Oracle documents application/vnd.oracle.openapi3+json on the authenticated describe route. The result depends on the tenant and resource. No tenant OpenAPI import is qualified. Fusion Applications under fscmRestApi, Spectra under /api, NetSuite SuiteTalk, and OCI administration are separate APIs."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.oracle_fusion_identity_domain",
                "detail": "Obtain the authorization and token endpoints from the Fusion tenant's OCI IAM identity domain. Oracle uses /oauth2/v1/authorize and /oauth2/v1/token and requires a tenant-specific client and resource scope. The catalog has no qualified audience, privilege, or owner sign-in for this route. The guided catalog API connection currently accepts key-based credentials."
            },
            {
                "surface": "mcp",
                "needs": "mcp.oracle_fusion_owner_project",
                "detail": "Fusion AI Agent Studio connects outward to MCP servers and offers separate REST agent invocation subject to tenant roles. Oracle Integration can publish a selected project's integrations as a project-specific OAuth MCP server. No generally connectable Fusion Applications metadata MCP endpoint or owner-approved project tool scope is qualified."
            },
            {
                "surface": "events",
                "needs": "events.oracle_fusion_scheduler_callback_proof",
                "detail": "Oracle Enterprise Scheduler documents callback registration and removal on a specific request ID. Direct OAuth is one supported callback security scheme and uses owner-configured credential settings. A matching callback delivery proof, lifecycle, and scope remain unverified."
            }
        ]
    }
};
