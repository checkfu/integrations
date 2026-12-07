declare const _default: {
    readonly format: 1;
    readonly id: "workday";
    readonly name: "Workday";
    readonly reference: {
        readonly domain: "workday.com";
        readonly categories: readonly ["hr", "accounting", "recruiting"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "discovery";
                readonly url: "https://developer.workday.com/rest-api-explorer/";
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.workday.com/doc/mwt1529971840344.md", "https://developer.workday.com/bundles/rest-directory-ui/public/static/services_oas3.json", "https://developer.workday.com/doc/jas1401209342562.md"];
                readonly quote: "/currency/vers/latest/items/{id}";
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.workday.com/doc/axg1518029552225.md", "https://developer.workday.com/doc/dlh1653340161856.md", "https://developer.workday.com/doc/vel1628698852360.md", "https://developer.workday.com/doc/GUID-49bcc9b8-b3d6-453b-b3da-5f5024effc44-enHYPHENus.md"];
                readonly quote: "The Workday Extend REST APIs only support the use of bearer tokens for access tokens.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.workday.com/doc/GUID-949559e7-10c3-438a-abb2-e452c23d9da8-enHYPHENus.md", "https://developer.workday.com/doc/GUID-03605c39-71d3-4314-bf71-97f274df457c-enHYPHENus.md"];
                readonly quote: "MCP calls use the Agent System User (ASU) OAuth flow at runtime.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.workday.com/doc/GUID-2c736e32-c984-4779-b000-4fdd3fae4c23-enHYPHENus.md", "https://developer.workday.com/doc/pmt1545076237838.md"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.workday_reference_data_receipt";
            readonly detail: "Workday's Reference Data v1 directory lists GET /currency/vers/latest/items/{id} for one currency record. The currency dataset is public reference data. The directory alone supplies neither a known item ID with a success/error receipt nor proof the operation requires a tenant credential. Keep the directory as evidence until the exact service URL, permission boundary, response, and host import are qualified. No worker, applicant, payroll, or other HR records are offered.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.workday_tenant_and_audience";
            readonly detail: "Extend REST uses a bearer token and a regional API gateway and authorization base identified in the developer account. The US authorization example uses https://auth.api.workday.com/v1/authorize and https://auth.api.workday.com/v1/token. Traditional integrations use tenant-specific hosts and routes, and Workday configures security domains per operation. Setup requires an owner to confirm the intended integration mode, region, tenant, and permissions before dispatch.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.workday_registered_agent_and_tenant";
            readonly detail: "Workday limits this external setup to Extend Professional customers. Universal Main Service Agreement customers get the capability automatically. Main Service Agreement customers must enable it through Innovation Services. Workday requires agent registration in Agent System of Record, approved tools, and a Workday Agent System User token. Its documentation gives https://us.agent.workday.com/{tenantName}/mcp as the US tenant template. The setup guide also shows a bare /mcp in one sample. The US issuer metadata probe returned HTTP 401. An activated subscription, tenant route, OAuth setup, and granted tool scope remain unqualified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.workday_owner_configured_callback";
            readonly detail: "Workday documents asynchronous Orchestrate completion callbacks and outbound integration configuration. These are tenant-defined operations. A generic vendor-signed delivery fixture, event authorization, and registration lifecycle remain unverified.";
        }];
    };
};
export default _default;
