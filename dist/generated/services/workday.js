export default {
    "format": 1,
    "id": "workday",
    "name": "Workday",
    "reference": {
        "domain": "workday.com",
        "categories": [
            "hr",
            "accounting",
            "recruiting"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "discovery",
                "url": "https://developer.workday.com/rest-api-explorer/"
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.workday.com/doc/mwt1529971840344.md",
                    "https://developer.workday.com/bundles/rest-directory-ui/public/static/services_oas3.json",
                    "https://developer.workday.com/doc/jas1401209342562.md"
                ],
                "quote": "/currency/vers/latest/items/{id}"
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.workday.com/doc/axg1518029552225.md",
                    "https://developer.workday.com/doc/dlh1653340161856.md",
                    "https://developer.workday.com/doc/vel1628698852360.md",
                    "https://developer.workday.com/doc/GUID-49bcc9b8-b3d6-453b-b3da-5f5024effc44-enHYPHENus.md"
                ],
                "quote": "The Workday Extend REST APIs only support the use of bearer tokens for access tokens."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.workday.com/doc/GUID-949559e7-10c3-438a-abb2-e452c23d9da8-enHYPHENus.md",
                    "https://developer.workday.com/doc/GUID-03605c39-71d3-4314-bf71-97f274df457c-enHYPHENus.md"
                ],
                "quote": "MCP calls use the Agent System User (ASU) OAuth flow at runtime."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.workday.com/doc/GUID-2c736e32-c984-4779-b000-4fdd3fae4c23-enHYPHENus.md",
                    "https://developer.workday.com/doc/pmt1545076237838.md"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.workday_reference_data_receipt",
                "detail": "Workday's Reference Data v1 directory lists GET /currency/vers/latest/items/{id} for one currency record. The currency dataset is public reference data. The directory alone supplies neither a known item ID with a success/error receipt nor proof the operation requires a tenant credential. Keep the directory as evidence until the exact service URL, permission boundary, response, and host import are qualified. No worker, applicant, payroll, or other HR records are offered."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.workday_tenant_and_audience",
                "detail": "Extend REST uses a bearer token and a regional API gateway and authorization base identified in the developer account. The US authorization example uses https://auth.api.workday.com/v1/authorize and https://auth.api.workday.com/v1/token. Traditional integrations use tenant-specific hosts and routes, and Workday configures security domains per operation. Setup requires an owner to confirm the intended integration mode, region, tenant, and permissions before dispatch."
            },
            {
                "surface": "mcp",
                "needs": "mcp.workday_registered_agent_and_tenant",
                "detail": "Workday limits this external setup to Extend Professional customers. Universal Main Service Agreement customers get the capability automatically. Main Service Agreement customers must enable it through Innovation Services. Workday requires agent registration in Agent System of Record, approved tools, and a Workday Agent System User token. Its documentation gives https://us.agent.workday.com/{tenantName}/mcp as the US tenant template. The setup guide also shows a bare /mcp in one sample. The US issuer metadata probe returned HTTP 401. An activated subscription, tenant route, OAuth setup, and granted tool scope remain unqualified."
            },
            {
                "surface": "events",
                "needs": "events.workday_owner_configured_callback",
                "detail": "Workday documents asynchronous Orchestrate completion callbacks and outbound integration configuration. These are tenant-defined operations. A generic vendor-signed delivery fixture, event authorization, and registration lifecycle remain unverified."
            }
        ]
    }
};
