export default {
    "format": 1,
    "id": "sap-concur",
    "name": "SAP Concur",
    "reference": {
        "domain": "concur.com",
        "categories": [
            "accounting"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developer.concur.com/api-reference/common/locations/v5.localities.html"
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.concur.com/api-reference/authentication/apidoc.html",
                    "https://developer.concur.com/api-reference/authentication/oauth2-app-mgmt-tool.html",
                    "https://developer.concur.com/api-reference/authentication/getting-started.html",
                    "https://developer.concur.com/api-guides/e-receipts-user-app-integration-guide.html",
                    "https://developer.concur.com/platform/base-uris.html",
                    "https://developer.concur.com/api-reference/authentication/company-auth.html"
                ],
                "quote": "When refreshing a token or when calling any other APIs, the token’s geolocation should be used as the base URI."
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.concur.com/api-reference/common/locations/v5.localities.html"
                ],
                "quote": "This API supports both company level and user level access tokens."
            },
            "policy": {
                "read": "2026-12-08",
                "from": [
                    "https://help.sap.com/doc/sap-api-policy/latest/en-US/API_Policy_latest.pdf"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.concur.com/api-reference/ess/v4.event-subscription.html",
                    "https://developer.concur.com/event-topics/index.html",
                    "https://raw.githubusercontent.com/SAP-samples/concur-event-subscription-service/main/EventSubscriptionService_PostmanCollection.json"
                ],
                "quote": "We will always use a digital signature, supplied in the request header Concur-Signature."
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://www.concur.com/products/joule"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.sap_concur_live_owner_receipt",
                "detail": "The documented GET /localities/v5/countries/AF returned HTTP 401 without a credential on US2, EU2, and APJ1. SAP's example returns country code AF, country names, and currency AFN. A successful check confirms access to that reference-data route and supplies no user or company identity. Live success requires an owner-approved app and an eligible entity. This definition covers SAP Concur Localities v5 separately from SAP S/4HANA."
            },
            {
                "surface": "api",
                "needs": "api.sap_concur_openapi_projection",
                "detail": "The Localities v5 reference documents the country request and its JSON schema. A first-party OpenAPI document and a named action with host-enforced token geolocation remain unverified."
            },
            {
                "surface": "api",
                "needs": "api.sap_concur_agent_pathway",
                "detail": "The candidate credential check is a Localities read. Where the SAP API Policy applies, agent-driven sequences require an expressly supported pathway. Check the applicable Concur terms and deployment path before enabling use as an agent tool."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.sap_concur_token_geolocation",
                "detail": "Use an owner-approved SAP Concur authorization-code application with the exact OAuth redirect URI and only locality.read. SAP documents initial authorization and exchange through GLZ. Bind the most recent token response geolocation to an allowed origin before sending the token there or refreshing it. Refuse unknown origins and mismatches. SAP lists US2, EU2, and APJ1 as production data centers for the app management tool. CCPS, China, legacy and implementation hosts, and separate company-level and application-level grants require their own qualification."
            },
            {
                "surface": "events",
                "needs": "events.sap_concur_ess_delivery_and_subscription",
                "detail": "ESS v4 sends events to the receiver using mutual TLS and a Concur-Signature digital signature. SAP documents a public key, a topic-scoped application grant, PUT registration, and DELETE cleanup. Its Client Web Services sample also uses a company JWT to activate a subscription. This definition has no verified receiver mTLS or public-key verifier, signed delivery fixture, or owner-authorized subscription lifecycle."
            },
            {
                "surface": "mcp",
                "needs": "mcp.sap_concur_first_party_endpoint",
                "detail": "SAP documents Joule as its embedded Concur assistant. A first-party SAP Concur MCP endpoint with a published client authorization and tool contract remains unverified."
            }
        ]
    }
};
