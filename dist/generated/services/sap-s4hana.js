export default {
    "format": 1,
    "id": "sap-s4hana",
    "name": "SAP S/4HANA",
    "reference": {
        "domain": "sap.com",
        "categories": [
            "accounting"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://help.sap.com/docs/SAP_S4HANA_CLOUD/6b39bd1d0e5e4099a5b65d835c29c696/b52aac521dc0441aba00d65c859ad9c6.html"
            }
        },
        "sources": {
            "editions": {
                "read": "2026-12-08",
                "from": [
                    "https://help.sap.com/docs/SAP_S4HANA_CLOUD_PE/b89b8b9026e1456bb2a1df7c0d59c937/1485d139460246d2a4b936c0bb0ca272.html",
                    "https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/2628c891a3a04f05a293c7ca5d23e4b6/1e60f14bdc224c2c975c8fa8bcfd7f3f.html"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://help.sap.com/docs/SAP_S4HANA_CLOUD/0f69f8fb28ac4bf48d2b57b9637e81fa/a0771f6765f54e1c8193ad8582a32edb.html?locale=en-US",
                    "https://help.sap.com/doc/6ce62b6bdda340ffbeae3f138c3cb71b/SHIP/en-US/Set_Up_Authentication_for_SAP_S4HANA_Cloud_Extensions.pdf"
                ]
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://api.sap.com/odata/1.0/catalog.svc/ContentPackages('SAPS4HANACloud')/Artifacts?$filter=Name%20eq%20%27API_COMPANYCODE_SRV%27&$format=json",
                    "https://help.sap.com/docs/SAP_S4HANA_CLOUD/6b39bd1d0e5e4099a5b65d835c29c696/b52aac521dc0441aba00d65c859ad9c6.html",
                    "https://help.sap.com/docs/SAP_S4HANA_CLOUD/b978f98fc5884ff2aeb10c8fdeb8a43b/2ff6c07527aa4f0488ce1ffefb0f0160.html",
                    "https://help.sap.com/docs/SAP_S4HANA_CLOUD/6b39bd1d0e5e4099a5b65d835c29c696/5792333ddf3c47eaad4314b071dfd684.html"
                ],
                "quote": "Read company code master data using this inbound service"
            },
            "openapi": {
                "read": "2026-12-08",
                "from": [
                    "https://sap.github.io/cloud-sdk/docs/js/guides/api-business-hub-download-specification",
                    "https://help.sap.com/docs/help/f019964d933f4d949680ed22083e1e94/4301babedee04fd1a1712d63714f6bdb.html"
                ],
                "quote": "Click login, as this is necessary for downloading the specs."
            },
            "policy": {
                "read": "2026-12-08",
                "from": [
                    "https://help.sap.com/doc/sap-api-policy/latest/en-US/API_Policy_latest.pdf",
                    "https://userapps.support.sap.com/sap/support/knowledge/en/3790791"
                ],
                "quote": "Section 2.2.2 of SAP API Policy v.4.2026a restricts API consumption by autonomous or generative AI systems."
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://architecture.learning.sap.com/docs/ref-arch/137800",
                    "https://help.sap.com/docs/integration-suite/isuite-integrations-and-apis/govern-and-manage-mcp-server-created-from-api-artifact"
                ],
                "quote": "authentication and authorization are enforced on every connection"
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://cap.cloud.sap/docs/guides/events/s4",
                    "https://help.sap.com/docs/abap-cloud/abap-integration-connectivity/communication-management-ccd7d1029c5644918e1c4f6827af32f2?version=s4hana_cloud",
                    "https://help.sap.com/docs/integration-suite/sap-integration-suite/create-webhook-subscription",
                    "https://help.sap.com/docs/integration-suite/isuite-event-mesh/handshake-and-its-status"
                ],
                "quote": "SAP S/4HANA integrates SAP Event Mesh as well as SAP Cloud Application Event Hub for messaging."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.sap_s4hana_owner_scoped_receipt",
                "detail": "SAP lists Company Code - Read as an inbound Public Edition OData service. A candidate for deterministic qualification is GET /sap/opu/odata/sap/API_COMPANYCODE_SRV/A_CompanyCode?$top=1&$select=CompanyCode,Country,Currency&$format=json on the owner's arrangement URL. With records present it requests one row of company code, country, and currency metadata. A company code identifies an accounting object. The Business Accelerator Hub sandbox returned HTTP 401 with steps.oauth.v2.FailedToResolveAPIKey because the sandbox apikey header was absent. Production authorization and a matching success receipt still require an owner-approved arrangement. SAP lists SAP_COM_0087, SAP_COM_0443, SAP_COM_0441, and SAP_COM_0241. For example, SAP_COM_0087 and SAP_COM_0241 also include the Journal Entry Item - Read service. A grant confined to the proposed read remains unverified."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.sap_s4hana_edition_and_arrangement",
                "detail": "The Public Edition owner activates the scope item under their SAP contract and assigns a dedicated communication system and user in Communication Arrangements. Use the exact HTTPS inbound service URL shown in that arrangement. SAP illustrates myXXXXX-api.s4hana.ondemand.com for Public Edition. Select the arrangement's supported method, such as HTTP Basic with the communication user and password, client certificate, or OAuth 2.0 SAML Bearer Assertion where supported. The documented SAML token service is tenant-specific under /sap/bc/sec/oauth2/token. Private Edition and customer-managed S/4HANA on-premises have separate service catalogs, gateways and deployment access. SAP Concur uses a separate API and OAuth authority."
            },
            {
                "surface": "api",
                "needs": "api.sap_s4hana_odata_import",
                "detail": "Business Accelerator Hub exposes public package and artifact metadata, and the specification download requires SAP sign-in. SAP's SDK guide distinguishes OData EDMX from OpenAPI JSON and YAML. The selected artifact media returned an HTML sign-in response without a credential. An exact first-party OpenAPI document and a tenant-safe import remain unqualified."
            },
            {
                "surface": "api",
                "needs": "api.sap_s4hana_agentic_access_policy",
                "detail": "SAP API Policy v.4.2026a section 2.2.2 requires SAP-endorsed architectures, data services, or expressly intended service-specific pathways for API use with autonomous or generative AI that plans, selects, or executes call sequences. A named direct action or bulk access is unavailable. The OData route is discovery evidence for a deterministic owner-qualified integration."
            },
            {
                "surface": "mcp",
                "needs": "mcp.sap_s4hana_owner_managed_gateway",
                "detail": "SAP documents the Integration Suite MCP Gateway, with OAuth-protected tools and an eligible service plan, and SAP-provided MCP servers through Joule Studio for customer-managed SAP Business AI Platform subaccounts. SAP also documents customer or partner responsibility for third-party MCP deployments subject to its policy, authorization, rate limits, and security controls. A general SAP S/4HANA endpoint, client registration, and scoped owner-approved tools remain unqualified."
            },
            {
                "surface": "events",
                "needs": "events.sap_s4hana_event_mesh_delivery",
                "detail": "Enterprise Event Enablement publishes business events to SAP Event Mesh, SAP Cloud Application Event Hub, or SAP Advanced Event Mesh, using the corresponding communication arrangement. Event Mesh can relay a queue to a webhook with an OPTIONS handshake using WebHook-Request-Origin and WebHook-Allowed-Origin and separately configured delivery authentication. The handshake confirms receiver opt-in. An owner-approved broker subscription, payload signature fixture, and registration lifecycle remain unqualified."
            }
        ]
    }
};
