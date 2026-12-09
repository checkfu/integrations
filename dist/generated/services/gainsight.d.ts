declare const _default: {
    readonly format: 1;
    readonly id: "gainsight";
    readonly name: "Gainsight";
    readonly reference: {
        readonly domain: "gainsight.com";
        readonly categories: readonly ["crm", "customer-support"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Gainsight CS tenant hostname";
            readonly placeholder: "your-org.gainsightcloud.com";
            readonly host: {
                readonly suffixes: readonly ["gainsightcloud.com"];
            };
            readonly pattern: "^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\\.gainsightcloud\\.com$";
            readonly help: "Enter the Gainsight CS tenant hostname under gainsightcloud.com, without a scheme, port, or path.";
        }];
        readonly credentials: {
            readonly access_key: {
                readonly type: "secret";
                readonly label: "Gainsight CS REST Access Key";
                readonly permissions: "Gainsight issues one non-expiring Access Key per organization. The documentation gives no narrower scope for this key. The catalog check uses it for a metadata-only GET.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Access Key";
                    readonly secret: true;
                    readonly help: "An active Super Admin can generate the key in Administration → Connectors 2.0 → Create Connection → Gainsight API → Access_Key. Use the key from the selected tenant. Regenerating it replaces the existing key for that tenant.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://support.gainsight.com/docs/data-management-apis-1#get-lite-api-call-omd";
                readonly base_url: "https://{host}";
                readonly accepts: readonly [{
                    readonly credential: "access_key";
                    readonly send: {
                        readonly header: "accesskey";
                        readonly value: "{key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/meta/services/objects/list?po=company&em=false";
                    readonly expect: {
                        readonly result: true;
                    };
                    readonly response_fields: readonly ["requestId", "data.0.objectName"];
                    readonly examples: readonly [{
                        readonly credential: "access_key";
                        readonly credential_values: {
                            readonly key: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://fixture.gainsightcloud.com/v1/meta/services/objects/list?po=company&em=false";
                        };
                        readonly auth_headers: {
                            readonly accesskey: "fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly result: true;
                                readonly requestId: "req";
                                readonly data: readonly [{
                                    readonly objectName: "company";
                                }];
                            };
                            readonly account: null;
                        };
                        readonly settings: {
                            readonly host: "fixture.gainsightcloud.com";
                        };
                        readonly refused_responses: readonly [{
                            readonly result: true;
                            readonly requestId: "req";
                            readonly data: readonly [];
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "list_company_object_metadata";
                    readonly request: "GET /v1/meta/services/objects/list?po=company&em=false";
                    readonly summary: "Read the metadata list for the Company parent marker, including related objects. It can expose standard, system, and custom object names, labels, types, key prefixes, and schema capability flags.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://support.gainsight.com/docs/data-management-apis-1"];
                readonly quote: "https://<customer-domain>/v1/meta/services/objects/list?po=company&em=false";
            };
            readonly settings: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://support.gainsight.com/docs/company-api-documentation", "https://support.gainsight.com/docs/gainsight-cs-vocabulary"];
                readonly quote: "make sure that required sub-domain or custom domain is created";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://support.gainsight.com/docs/generate-rest-api-key-1", "https://support.gainsight.com/docs/data-management-apis-1"];
                readonly quote: "must pass the access key as part of the request header";
            };
            readonly packages: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://support.gainsight.com/docs/gainsight-cs-packaging-overview"];
            };
            readonly machine_oauth: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://support.gainsight.com/docs/generate-rest-api-key-1", "https://support.gainsight.com/docs/scim-api"];
                readonly quote: "https://<<tenant-url>>/v1/users/m2m/oauth/token";
            };
            readonly user_oauth: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://support.gainsight.com/docs/oauth-for-gainsight-apis"];
                readonly quote: "Only two scopes can be provided, read or read_write.";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://support.gainsight.com/docs/set-up-gainsight-cs-mcp-server-integration", "https://support.gainsight.com/docs/gainsight-cs-mcp-faq"];
                readonly quote: "https://[your-domain].gainsightcloud.com/v1/ds-mcp/mcp";
            };
            readonly mcp_registration: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://support.gainsight.com/docs/ja/connect-gainsight-cs-mcp-server-to-ai-clients-using-dynamic-client-registration"];
                readonly quote: "Gainsight Support has enabled the DCR feature for your instance.";
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://support.gainsight.com/docs/configure-external-action-from-gainsight-1", "https://support.gainsight.com/docs/call-external-api-action-type-1", "https://support.gainsight.com/gainsight_nxt/API_and_Developer_Docs/Events_API/Events_API"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.gainsight_owner_metadata";
            readonly detail: "Confirm this exact request with the intended tenant's Access Key and confirm denial with the key absent or invalid on the same host. The documented positive has result true, a request ID, and a nonempty object list. The request ID and returned object names identify the request and schema objects, respectively. Check the response size on tenants with many objects. Custom domains need separate owner binding before guided setup. Current packaging lists Data Management and API capacity in both Essentials and Enterprise.";
        }, {
            readonly surface: "api";
            readonly needs: "api.gainsight_public_openapi";
            readonly detail: "The Gainsight CS documentation describes the resources in prose. A vendor-published OpenAPI document for the tenant REST surface could not be verified.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.gainsight_owner_m2m";
            readonly detail: "A Super Admin can issue a client ID and secret and exchange them using HTTP Basic at POST /v1/users/m2m/oauth/token on the tenant. The response contains a Bearer token, with a sample lifetime of 86400 seconds. SCIM explicitly documents the client-credentials flow. Confirm the exact token request body and the Data Management GET with a tenant-issued machine token. The generation guide excludes Event APIs and describes read and write access by role without documenting a read-only M2M scope selector.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.gainsight_owner_read";
            readonly detail: "Gainsight documents a tenant user-authorization flow at /v1/authorize and /v1/users/oauth/access/token, with read or read_write and the authorizing user's existing permissions. Confirm an approved read-only client and the metadata GET. The general REST OAuth example uses vendor-specific request field names.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.gainsight_owner_discovery";
            readonly detail: "The tenant's Streamable HTTP MCP server is at /v1/ds-mcp/mcp. Confirm the protected-resource document and matching OAuth issuer metadata on an owner-approved tenant. Manual setup requires a Gainsight-admin OAuth app with PKCE, the client's callback URL, and user consent. Use a Viewer or another read-only non–Super Admin principal with read scope. Gainsight says Super Admins can perform writes even when the MCP environment has read-only scope. Verify client setup, consent, and tool access separately.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.gainsight_owner_dynamic_registration";
            readonly detail: "Dynamic registration is a limited release enabled per tenant. Confirm tenant eligibility, metadata and actual registration separately from user consent and permitted tool access. The vendor describes read_write defaults for some clients and a read-only default for ChatGPT.";
        }, {
            readonly surface: "events";
            readonly needs: "events.gainsight_cs_signed_delivery";
            readonly detail: "The CS Events API publishes events into Gainsight. Rules Engine External Actions can call owner-configured third-party endpoints with configured authorization. A CS delivery signature, signed fixture, and retry contract could not be verified.";
        }];
    };
};
export default _default;
