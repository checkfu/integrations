export default {
    "format": 1,
    "id": "gainsight",
    "name": "Gainsight",
    "reference": {
        "domain": "gainsight.com",
        "categories": [
            "crm",
            "customer-support"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Gainsight CS tenant hostname",
                "placeholder": "your-org.gainsightcloud.com",
                "host": {
                    "suffixes": [
                        "gainsightcloud.com"
                    ]
                },
                "pattern": "^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\\.gainsightcloud\\.com$",
                "help": "Enter the Gainsight CS tenant hostname under gainsightcloud.com, without a scheme, port, or path."
            }
        ],
        "credentials": {
            "access_key": {
                "type": "secret",
                "label": "Gainsight CS REST Access Key",
                "permissions": "Gainsight issues one non-expiring Access Key per organization. The documentation gives no narrower scope for this key. The catalog check uses it for a metadata-only GET.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Access Key",
                        "secret": true,
                        "help": "An active Super Admin can generate the key in Administration → Connectors 2.0 → Create Connection → Gainsight API → Access_Key. Use the key from the selected tenant. Regenerating it replaces the existing key for that tenant."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://support.gainsight.com/docs/data-management-apis-1#get-lite-api-call-omd",
                "base_url": "https://{host}",
                "accepts": [
                    {
                        "credential": "access_key",
                        "send": {
                            "header": "accesskey",
                            "value": "{key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v1/meta/services/objects/list?po=company&em=false",
                    "expect": {
                        "result": true
                    },
                    "response_fields": [
                        "requestId",
                        "data.0.objectName"
                    ],
                    "examples": [
                        {
                            "credential": "access_key",
                            "credential_values": {
                                "key": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://fixture.gainsightcloud.com/v1/meta/services/objects/list?po=company&em=false"
                            },
                            "auth_headers": {
                                "accesskey": "fixture"
                            },
                            "response": {
                                "body": {
                                    "result": true,
                                    "requestId": "req",
                                    "data": [
                                        {
                                            "objectName": "company"
                                        }
                                    ]
                                },
                                "account": null
                            },
                            "settings": {
                                "host": "fixture.gainsightcloud.com"
                            },
                            "refused_responses": [
                                {
                                    "result": true,
                                    "requestId": "req",
                                    "data": []
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "list_company_object_metadata",
                        "request": "GET /v1/meta/services/objects/list?po=company&em=false",
                        "summary": "Read the metadata list for the Company parent marker, including related objects. It can expose standard, system, and custom object names, labels, types, key prefixes, and schema capability flags."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://support.gainsight.com/docs/data-management-apis-1"
                ],
                "quote": "https://<customer-domain>/v1/meta/services/objects/list?po=company&em=false"
            },
            "settings": {
                "read": "2026-12-08",
                "from": [
                    "https://support.gainsight.com/docs/company-api-documentation",
                    "https://support.gainsight.com/docs/gainsight-cs-vocabulary"
                ],
                "quote": "make sure that required sub-domain or custom domain is created"
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://support.gainsight.com/docs/generate-rest-api-key-1",
                    "https://support.gainsight.com/docs/data-management-apis-1"
                ],
                "quote": "must pass the access key as part of the request header"
            },
            "packages": {
                "read": "2026-12-08",
                "from": [
                    "https://support.gainsight.com/docs/gainsight-cs-packaging-overview"
                ]
            },
            "machine_oauth": {
                "read": "2026-12-08",
                "from": [
                    "https://support.gainsight.com/docs/generate-rest-api-key-1",
                    "https://support.gainsight.com/docs/scim-api"
                ],
                "quote": "https://<<tenant-url>>/v1/users/m2m/oauth/token"
            },
            "user_oauth": {
                "read": "2026-12-08",
                "from": [
                    "https://support.gainsight.com/docs/oauth-for-gainsight-apis"
                ],
                "quote": "Only two scopes can be provided, read or read_write."
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://support.gainsight.com/docs/set-up-gainsight-cs-mcp-server-integration",
                    "https://support.gainsight.com/docs/gainsight-cs-mcp-faq"
                ],
                "quote": "https://[your-domain].gainsightcloud.com/v1/ds-mcp/mcp"
            },
            "mcp_registration": {
                "read": "2026-12-08",
                "from": [
                    "https://support.gainsight.com/docs/ja/connect-gainsight-cs-mcp-server-to-ai-clients-using-dynamic-client-registration"
                ],
                "quote": "Gainsight Support has enabled the DCR feature for your instance."
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://support.gainsight.com/docs/configure-external-action-from-gainsight-1",
                    "https://support.gainsight.com/docs/call-external-api-action-type-1",
                    "https://support.gainsight.com/gainsight_nxt/API_and_Developer_Docs/Events_API/Events_API"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.gainsight_owner_metadata",
                "detail": "Confirm this exact request with the intended tenant's Access Key and confirm denial with the key absent or invalid on the same host. The documented positive has result true, a request ID, and a nonempty object list. The request ID and returned object names identify the request and schema objects, respectively. Check the response size on tenants with many objects. Custom domains need separate owner binding before guided setup. Current packaging lists Data Management and API capacity in both Essentials and Enterprise."
            },
            {
                "surface": "api",
                "needs": "api.gainsight_public_openapi",
                "detail": "The Gainsight CS documentation describes the resources in prose. A vendor-published OpenAPI document for the tenant REST surface could not be verified."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.gainsight_owner_m2m",
                "detail": "A Super Admin can issue a client ID and secret and exchange them using HTTP Basic at POST /v1/users/m2m/oauth/token on the tenant. The response contains a Bearer token, with a sample lifetime of 86400 seconds. SCIM explicitly documents the client-credentials flow. Confirm the exact token request body and the Data Management GET with a tenant-issued machine token. The generation guide excludes Event APIs and describes read and write access by role without documenting a read-only M2M scope selector."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.gainsight_owner_read",
                "detail": "Gainsight documents a tenant user-authorization flow at /v1/authorize and /v1/users/oauth/access/token, with read or read_write and the authorizing user's existing permissions. Confirm an approved read-only client and the metadata GET. The general REST OAuth example uses vendor-specific request field names."
            },
            {
                "surface": "mcp",
                "needs": "mcp.gainsight_owner_discovery",
                "detail": "The tenant's Streamable HTTP MCP server is at /v1/ds-mcp/mcp. Confirm the protected-resource document and matching OAuth issuer metadata on an owner-approved tenant. Manual setup requires a Gainsight-admin OAuth app with PKCE, the client's callback URL, and user consent. Use a Viewer or another read-only non–Super Admin principal with read scope. Gainsight says Super Admins can perform writes even when the MCP environment has read-only scope. Verify client setup, consent, and tool access separately."
            },
            {
                "surface": "mcp",
                "needs": "mcp.gainsight_owner_dynamic_registration",
                "detail": "Dynamic registration is a limited release enabled per tenant. Confirm tenant eligibility, metadata and actual registration separately from user consent and permitted tool access. The vendor describes read_write defaults for some clients and a read-only default for ChatGPT."
            },
            {
                "surface": "events",
                "needs": "events.gainsight_cs_signed_delivery",
                "detail": "The CS Events API publishes events into Gainsight. Rules Engine External Actions can call owner-configured third-party endpoints with configured authorization. A CS delivery signature, signed fixture, and retry contract could not be verified."
            }
        ]
    }
};
