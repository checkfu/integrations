declare const _default: {
    readonly format: 1;
    readonly id: "netsuite";
    readonly name: "NetSuite";
    readonly reference: {
        readonly domain: "netsuite.com";
        readonly categories: readonly ["accounting", "commerce"];
        readonly settings: readonly [{
            readonly id: "account";
            readonly label: "SuiteTalk host prefix";
            readonly placeholder: "123456-sb1";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
            readonly help: "Copy the part before .suitetalk.api.netsuite.com from the SuiteTalk URL in Company Information, then Company URLs. Use the discovery value for the intended production or sandbox account.";
        }];
        readonly credentials: {
            readonly rest_app: {
                readonly type: "oauth";
                readonly label: "Sign in with your NetSuite integration record";
                readonly authorization_url: "https://{account}.app.netsuite.com/app/login/oauth2/authorize.nl";
                readonly token_url: "https://{account}.suitetalk.api.netsuite.com/services/rest/auth/oauth2/v1/token";
                readonly client_auth: "client_secret_basic";
                readonly scopes: readonly ["rest_webservices"];
                readonly permissions: "The REST Web Services permission and assigned role govern accessible schemas and operations. The request reads only customer record schema metadata. It can expose the names and types of the account's custom fields.";
                readonly client: {
                    readonly setup: readonly ["Enable OAuth 2.0 and REST Web Services in the target account and create an OAuth 2.0 integration record for the authorization code grant.", "Register the exact redirect URI on the integration record: {redirect_url}", "Assign a role with REST Web Services and Log in Using OAuth 2.0 Access Tokens permissions. Authorize only the REST Web Services scope for this connection."];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{account}.suitetalk.api.netsuite.com/services/rest/record/v1";
                readonly headers: {
                    readonly Accept: "application/schema+json";
                };
                readonly accepts: readonly [{
                    readonly credential: "rest_app";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /metadata-catalog/customer";
                    readonly expect: {
                        readonly type: "object";
                    };
                    readonly response_fields: readonly ["properties"];
                };
                readonly actions: readonly [{
                    readonly name: "get_customer_record_schema";
                    readonly request: "GET /metadata-catalog/customer";
                    readonly summary: "Read the JSON Schema for the customer record type, including field names, types, and links. This reads schema metadata without retrieving customer records or expanding links.";
                }];
            };
        };
        readonly sources: {
            readonly settings: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_1546938065.html", "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_1498251763.html"];
                readonly quote: "Company URLs subtab";
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_158081952044.html", "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_0602033701.html", "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_157780312610.html", "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_0627022005.html", "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_157771510070.html"];
                readonly quote: "rest_webservices";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_1545129726.html", "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_1546938065.html"];
                readonly quote: "application/schema+json";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_0714082142.html", "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_4160616848.html"];
                readonly quote: "/services/mcp/v1/suiteapp/com.netsuite.mcpstandardtools";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.netsuite_owner_schema_receipt";
            readonly detail: "Oracle publishes the route and schema example. Its demo123 host in the published request does not resolve. A real success receipt, permission boundaries and response size require an authorized NetSuite account. The schema has no stable identity for the credential. The generated OpenAPI action is unavailable because the schema route needs a special Accept media type.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.netsuite_catalog_setup";
            readonly detail: "Guided catalog API setup currently exposes key credentials. The request builder takes a REST Web Services token obtained by the host for the selected account. The core OAuth token documentation names the SuiteTalk token host, while Oracle's Postman tutorial shows the account application host. The request uses the SuiteTalk address. The account's token exchange and the alternate host remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.netsuite_owner_suiteapp_scope";
            readonly detail: "Oracle documents account-specific Streamable HTTP using a non-administrator role, OAuth 2.0 authorization code with PKCE, and the MCP Server Connection permission. The namespaced standard tools are separate from the broader all-tools route. Live consent, tool listing and the exact owner role's allowed operations remain unverified.";
        }];
    };
};
export default _default;
