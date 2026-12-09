export default {
    "format": 1,
    "id": "sap-successfactors",
    "name": "SAP SuccessFactors",
    "reference": {
        "domain": "sap.com",
        "categories": [
            "hr",
            "recruiting"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "discovery",
                "url": "https://help.sap.com/docs/successfactors-platform/sap-successfactors-api-reference-guide-odata-v2"
            }
        },
        "sources": {
            "regional_api": {
                "read": "2026-12-08",
                "from": [
                    "https://help.sap.com/docs/successfactors-platform/sap-successfactors-api-reference-guide-odata-v2/list-of-sap-successfactors-api-servers",
                    "https://userapps.support.sap.com/sap/support/knowledge/en/2215682"
                ]
            },
            "metadata": {
                "read": "2026-12-08",
                "from": [
                    "https://userapps.support.sap.com/sap/support/knowledge/en/2668887",
                    "https://help.sap.com/docs/successfactors-platform/sap-successfactors-api-reference-guide-odata-v2/retrieving-metadata",
                    "https://help.sap.com/docs/successfactors-platform/sap-successfactors-api-reference-guide-odata-v2/permissions"
                ]
            },
            "saml_bearer": {
                "read": "2026-12-08",
                "from": [
                    "https://help.sap.com/docs/successfactors-platform/sap-successfactors-api-reference-guide-odata-v2/requesting-access-token?locale=en-US",
                    "https://userapps.support.sap.com/sap/support/knowledge/en/3462403"
                ]
            },
            "identity_authentication": {
                "read": "2026-12-08",
                "from": [
                    "https://help.sap.com/docs/successfactors-platform/sap-successfactors-api-reference-guide-odata-v2/accessing-apis-using-openid-connect-through-identity-authentication?q=ph",
                    "https://help.sap.com/docs/SAP_SUCCESSFACTORS_PLATFORM/568fdf1f14f14fd089a3cd15194d19cc/register-your-own-application-to-communicate-with-sap-successfactors-hcm-suite-with-openid-connect",
                    "https://userapps.support.sap.com/sap/support/knowledge/en/3666719"
                ]
            },
            "basic_retirement": {
                "read": "2026-12-08",
                "from": [
                    "https://help.sap.com/docs/successfactors-release-information/8e0d540f96474717bbf18df51e54e522/fcc05a902b4140e585d968c2fe4a96bc.html",
                    "https://userapps.support.sap.com/sap/support/knowledge/en/3796078"
                ]
            },
            "intelligent_services": {
                "read": "2026-12-08",
                "from": [
                    "https://userapps.support.sap.com/sap/support/knowledge/en/3842319",
                    "https://userapps.support.sap.com/sap/support/knowledge/en/3690009",
                    "https://help.sap.com/docs/successfactors-platform/implementing-and-managing-intelligent-services/configuring-connection-to-third-party-subscriber",
                    "https://help.sap.com/docs/successfactors-platform/using-integration-center",
                    "https://help.sap.com/docs/btp/sap-btp-neo-environment/oauth-create-new-integration"
                ]
            },
            "event_hub": {
                "read": "2026-12-08",
                "from": [
                    "https://userapps.support.sap.com/sap/support/knowledge/en/3842319",
                    "https://help.sap.com/docs/sap-cloud-application-event-hub/sap-cloud-application-event-hub-service-guide/event-delivery",
                    "https://help.sap.com/docs/sap-cloud-application-event-hub/sap-cloud-application-event-hub-service-guide/cap-application-as-subscriber",
                    "https://help.sap.com/docs/sap-cloud-application-event-hub/sap-cloud-application-event-hub-service-guide/authentication?locale=en-US&q=authentication&version=Cloud",
                    "https://help.sap.com/docs/event-broker/sap-cloud-application-event-hub-service-guide/disable-event-subscriptions",
                    "https://help.sap.com/docs/successfactors-release-information/8e0d540f96474717bbf18df51e54e522/6cdaad1e22f9438d88cd815529953cab.html?q=SAP+Document+AI"
                ]
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://help.sap.com/docs/integration-suite/isuite-integrations-and-apis/create-mcp-server-from-http-endpoint",
                    "https://help.sap.com/docs/integration-suite/sap-integration-suite/invoke-api-artifact-by-obtaining-api-credentials-through-process-integration-runtime",
                    "https://architecture.learning.sap.com/docs/ref-arch/d2e34e"
                ]
            }
        },
        "gaps": [
            {
                "surface": "settings",
                "needs": "settings.sap_successfactors_source_text_review",
                "detail": "SAP Help and SAP Support returned HTTP 200 to the source checker. Some responses were page shells or knowledge-base previews, so the route, bearer and event quotes were also checked against indexed SAP text. The 2H 2026 PDF guide also corroborates the metadata contract at https://help.sap.com/doc/a7c08a422cc14e1eaaffee83610a981d/2611/en-US/SF_HCM_OData_API_DEV.pdf#page=91."
            },
            {
                "surface": "settings",
                "needs": "settings.sap_successfactors_data_center_and_environment",
                "detail": "Use the API host SAP lists for the owning tenant's data center and environment. Toronto DC60 (old DC17) production and preview use api17.sapsf.com and api17preview.sapsf.com. Netherlands DC57 (old DC2) production and preview use api2.successfactors.eu and api2preview.sapsf.eu. SAP lists separate certificate servers for mTLS and separate hosts for other data centers. Browser login domains are distinct from API hosts. Tenant selection and credential routing require owner verification."
            },
            {
                "surface": "api",
                "needs": "api.sap_successfactors_projected_entity_metadata_receipt",
                "detail": "SAP documents GET /odata/v2/Entity('User')?$format=JSON for one User entity's schema and navigation properties. Anonymous GET returned 401 on both cited production hosts. The documentation shows a nested navigation snippet, leaving the full success envelope, minimum API role and supported field projection unverified. The XML User/$metadata alternative also describes schema. A future receipt requires a role-scoped bearer token, an owner-confirmed company and region, and a bounded status-only response parser. No employee record access, named read or OpenAPI import is qualified."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.sap_successfactors_tenant_assertion_or_ias_exchange",
                "detail": "The regional API uses Bearer access tokens. SAP's SAML bearer flow posts a company ID, registered client ID and signed SAML assertion to /oauth/token on the selected API origin. The IAS path requires an SAP Cloud Identity Services tenant, dependent app registration and a bound SuccessFactors technical user for technical access. SAP documents an initial ID token followed by a JWT bearer exchange at the tenant's /oauth2/token with an explicit SuccessFactors dependency resource. Tenant mapping, grants, token custody and renewal remain unverified. SAP schedules retirement of API Basic authentication for November 2027."
            },
            {
                "surface": "events",
                "needs": "events.sap_successfactors_legacy_owner_delivery",
                "detail": "Intelligent Services Center reached End of Development on November 13, 2026. Existing subscriptions continue. Event Connector sends SOAP to an owner-configured subscriber using configurable OAuth client credentials, X.509, Basic or no receiver authentication. Integration Center separately supports configured outbound REST and SOAP payloads, including event-driven REST JSON with a customer-defined field mapping. These sources provide no raw-body signing contract for a general SuccessFactors listener. No legacy flow ownership, verified delivery or disable receipt is qualified."
            },
            {
                "surface": "events",
                "needs": "events.sap_successfactors_event_hub_consumer_trust",
                "detail": "SAP recommends Cloud Application Event Hub for new integrations. This separate BTP service requires an entitled subaccount and a producer-consumer setup. It delivers CloudEvents over HTTPS with at-least-once semantics. SAP documents configuration-specific certificate and Cloud Identity authentication, with X.509 delivery for SAP Integration Suite consumers. Event coverage and supported regions depend on the tenant setup. Resubscribing does not recover events published while disabled. Formation, producer and consumer identity, event selection, retry, and disable behavior remain unverified with an authorized tenant."
            },
            {
                "surface": "mcp",
                "needs": "mcp.sap_successfactors_owner_deployed_gateway",
                "detail": "SAP documents customer-configured MCP artifacts and a governed MCP Gateway in SAP Integration Suite. Its Copilot reference includes SuccessFactors as a backend behind the gateway. A SuccessFactors-native public MCP endpoint, issuer, client registration and approved tools remain unverified."
            }
        ]
    }
};
