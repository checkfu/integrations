declare const _default: {
    readonly format: 1;
    readonly id: "sap-concur";
    readonly name: "SAP Concur";
    readonly reference: {
        readonly domain: "concur.com";
        readonly categories: readonly ["accounting"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developer.concur.com/api-reference/common/locations/v5.localities.html";
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.concur.com/api-reference/authentication/apidoc.html", "https://developer.concur.com/api-reference/authentication/oauth2-app-mgmt-tool.html", "https://developer.concur.com/api-reference/authentication/getting-started.html", "https://developer.concur.com/api-guides/e-receipts-user-app-integration-guide.html", "https://developer.concur.com/platform/base-uris.html", "https://developer.concur.com/api-reference/authentication/company-auth.html"];
                readonly quote: "When refreshing a token or when calling any other APIs, the token’s geolocation should be used as the base URI.";
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.concur.com/api-reference/common/locations/v5.localities.html"];
                readonly quote: "This API supports both company level and user level access tokens.";
            };
            readonly policy: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://help.sap.com/doc/sap-api-policy/latest/en-US/API_Policy_latest.pdf"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.concur.com/api-reference/ess/v4.event-subscription.html", "https://developer.concur.com/event-topics/index.html", "https://raw.githubusercontent.com/SAP-samples/concur-event-subscription-service/main/EventSubscriptionService_PostmanCollection.json"];
                readonly quote: "We will always use a digital signature, supplied in the request header Concur-Signature.";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.concur.com/products/joule"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.sap_concur_live_owner_receipt";
            readonly detail: "The documented GET /localities/v5/countries/AF returned HTTP 401 without a credential on US2, EU2, and APJ1. SAP's example returns country code AF, country names, and currency AFN. A successful check confirms access to that reference-data route and supplies no user or company identity. Live success requires an owner-approved app and an eligible entity. This definition covers SAP Concur Localities v5 separately from SAP S/4HANA.";
        }, {
            readonly surface: "api";
            readonly needs: "api.sap_concur_openapi_projection";
            readonly detail: "The Localities v5 reference documents the country request and its JSON schema. A first-party OpenAPI document and a named action with host-enforced token geolocation remain unverified.";
        }, {
            readonly surface: "api";
            readonly needs: "api.sap_concur_agent_pathway";
            readonly detail: "The candidate credential check is a Localities read. Where the SAP API Policy applies, agent-driven sequences require an expressly supported pathway. Check the applicable Concur terms and deployment path before enabling use as an agent tool.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.sap_concur_token_geolocation";
            readonly detail: "Use an owner-approved SAP Concur authorization-code application with the exact OAuth redirect URI and only locality.read. SAP documents initial authorization and exchange through GLZ. Bind the most recent token response geolocation to an allowed origin before sending the token there or refreshing it. Refuse unknown origins and mismatches. SAP lists US2, EU2, and APJ1 as production data centers for the app management tool. CCPS, China, legacy and implementation hosts, and separate company-level and application-level grants require their own qualification.";
        }, {
            readonly surface: "events";
            readonly needs: "events.sap_concur_ess_delivery_and_subscription";
            readonly detail: "ESS v4 sends events to the receiver using mutual TLS and a Concur-Signature digital signature. SAP documents a public key, a topic-scoped application grant, PUT registration, and DELETE cleanup. Its Client Web Services sample also uses a company JWT to activate a subscription. This definition has no verified receiver mTLS or public-key verifier, signed delivery fixture, or owner-authorized subscription lifecycle.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.sap_concur_first_party_endpoint";
            readonly detail: "SAP documents Joule as its embedded Concur assistant. A first-party SAP Concur MCP endpoint with a published client authorization and tool contract remains unverified.";
        }];
    };
};
export default _default;
