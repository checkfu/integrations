export default {
    "format": 1,
    "id": "adp-workforce-now",
    "name": "ADP Workforce Now",
    "reference": {
        "domain": "adp.com",
        "categories": [
            "hr"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "discovery",
                "url": "https://developers.adp.com/guides/api-guides"
            }
        },
        "sources": {
            "eligibility": {
                "read": "2026-12-07",
                "from": [
                    "https://apps.adp.com/en-us/apps/410612/adp-api-central-for-adp-workforce-now/overview",
                    "https://developers.adp.com/getting-started/getting-started-as-a-client/guides/api-guides/api-central-quick-start-guide"
                ],
                "quote": "API Central leverages mutual Transport Layer Security (mTLS) encryption and OAuth 2.0 authentication and authorization"
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.adp.com/learn/key-concepts/application-types",
                    "https://developers.adp.com/getting-started/getting-started-as-a-partner/guides/adp-marketplace-integration-guides/partner-development-learning-guide",
                    "https://developers.adp.com/guides/adp-marketplace-integration-guides/Making-Your-First-API-Call-With-POSTMAN",
                    "https://accounts.adp.com/.well-known/openid-configuration"
                ],
                "quote": "tls_client_auth"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://marketplace-cdn.adp.com/dev-portal/pdf/Worker_Management_API_Guide_for_ADP_Workforce_Now#page=24"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://apps.adp.com/en-us/apps/410612/adp-api-central-for-adp-workforce-now/features",
                    "https://developers.adp.com/getting-started/getting-started-as-a-client/guides/api-guides/api-central-quick-start-guide"
                ],
                "quote": "Organization-level data access (coming soon)"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.adp.com/learn/key-concepts/adp-event-apis-and-event-notification-guide",
                    "https://marketplace-cdn.adp.com/dev-portal/pdf/Webhooks#page=10"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.adp_workforce_now_mtls_metadata_receipt",
                "detail": "GET https://api.adp.com/hr/v2/workers/meta documents supported worker schema and OData filters. ADP assigns it the project scope hr/workerInformationManagement/workerManagement/workerProfileManagement/worker.read, which also permits entitled access to worker records. An anonymous GET returned 401. The catalog requires an authorized metadata receipt and client-certificate transport before dispatch. Worker records, unmasking, payroll and applicant data remain outside the catalog. No OpenAPI import is qualified."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.adp_workforce_now_client_certificate",
                "detail": "API Central is an ADP Marketplace offering for Workforce Now and Workforce Now Next Generation, with project entitlements and permissions. The US B2B example obtains a client_credentials token at https://accounts.adp.com/auth/oauth/v2/token and sends the ADP-issued X.509 certificate and matching key. The Marketplace gateway requires the certificate for API calls as well. ADP's public OIDC metadata also advertises API port 8443 endpoints. The owner must confirm the project mode, regional endpoint, entitlements, and certificate custody."
            },
            {
                "surface": "mcp",
                "needs": "mcp.adp_workforce_now_project_and_consent",
                "detail": "ADP API Central documents user-level MCP projects with individual ADP login, provisioned permissions, and selected read or update capabilities. The Marketplace describes organization-level MCP access via client ID, secret, and certificate as coming soon. No approved project URL, issuer discovery, consent, or scoped tool list is qualified."
            },
            {
                "surface": "events",
                "needs": "events.adp_workforce_now_authenticated_event_body",
                "detail": "ADP documents queue polling and push webhooks after subscription to supported data changes. Push configuration supports API key, Basic authentication, or OAuth 2.0. The adpx-messageauthentication header is HMAC-SHA256 over the data connector client ID using its client secret. That contract supplies no proof covering the individual event, delivery identifier, or raw body. ADP expects HTTP 200, 201, or 202 with a JSON success status and timestamp. A trusted delivery, owner event authorization, registration lifecycle, and host acknowledgment remain unqualified."
            }
        ]
    }
};
