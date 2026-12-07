export default {
    "format": 1,
    "id": "netsuite",
    "name": "NetSuite",
    "reference": {
        "domain": "netsuite.com",
        "categories": [
            "accounting",
            "commerce"
        ],
        "settings": [
            {
                "id": "account",
                "label": "SuiteTalk host prefix",
                "placeholder": "123456-sb1",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$",
                "help": "Copy the part before .suitetalk.api.netsuite.com from the SuiteTalk URL in Company Information, then Company URLs. Use the discovery value for the intended production or sandbox account."
            }
        ],
        "credentials": {
            "rest_app": {
                "type": "oauth",
                "label": "Sign in with your NetSuite integration record",
                "authorization_url": "https://{account}.app.netsuite.com/app/login/oauth2/authorize.nl",
                "token_url": "https://{account}.suitetalk.api.netsuite.com/services/rest/auth/oauth2/v1/token",
                "client_auth": "client_secret_basic",
                "scopes": [
                    "rest_webservices"
                ],
                "permissions": "The REST Web Services permission and assigned role govern accessible schemas and operations. The request reads only customer record schema metadata. It can expose the names and types of the account's custom fields.",
                "client": {
                    "setup": [
                        "Enable OAuth 2.0 and REST Web Services in the target account and create an OAuth 2.0 integration record for the authorization code grant.",
                        "Register the exact redirect URI on the integration record: {redirect_url}",
                        "Assign a role with REST Web Services and Log in Using OAuth 2.0 Access Tokens permissions. Authorize only the REST Web Services scope for this connection."
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{account}.suitetalk.api.netsuite.com/services/rest/record/v1",
                "headers": {
                    "Accept": "application/schema+json"
                },
                "accepts": [
                    {
                        "credential": "rest_app",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /metadata-catalog/customer",
                    "expect": {
                        "type": "object"
                    },
                    "response_fields": [
                        "properties"
                    ]
                },
                "actions": [
                    {
                        "name": "get_customer_record_schema",
                        "request": "GET /metadata-catalog/customer",
                        "summary": "Read the JSON Schema for the customer record type, including field names, types, and links. This reads schema metadata without retrieving customer records or expanding links."
                    }
                ]
            }
        },
        "sources": {
            "settings": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_1546938065.html",
                    "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_1498251763.html"
                ],
                "quote": "Company URLs subtab"
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_158081952044.html",
                    "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_0602033701.html",
                    "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_157780312610.html",
                    "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_0627022005.html",
                    "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_157771510070.html"
                ],
                "quote": "rest_webservices"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_1545129726.html",
                    "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_1546938065.html"
                ],
                "quote": "application/schema+json"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_0714082142.html",
                    "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_4160616848.html"
                ],
                "quote": "/services/mcp/v1/suiteapp/com.netsuite.mcpstandardtools"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.netsuite_owner_schema_receipt",
                "detail": "Oracle publishes the route and schema example. Its demo123 host in the published request does not resolve. A real success receipt, permission boundaries and response size require an authorized NetSuite account. The schema has no stable identity for the credential. The generated OpenAPI action is unavailable because the schema route needs a special Accept media type."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.netsuite_catalog_setup",
                "detail": "Guided catalog API setup currently exposes key credentials. The request builder takes a REST Web Services token obtained by the host for the selected account. The core OAuth token documentation names the SuiteTalk token host, while Oracle's Postman tutorial shows the account application host. The request uses the SuiteTalk address. The account's token exchange and the alternate host remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.netsuite_owner_suiteapp_scope",
                "detail": "Oracle documents account-specific Streamable HTTP using a non-administrator role, OAuth 2.0 authorization code with PKCE, and the MCP Server Connection permission. The namespaced standard tools are separate from the broader all-tools route. Live consent, tool listing and the exact owner role's allowed operations remain unverified."
            }
        ]
    }
};
