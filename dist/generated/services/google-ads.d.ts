declare const _default: {
    readonly format: 1;
    readonly id: "google-ads";
    readonly name: "Google Ads";
    readonly reference: {
        readonly domain: "ads.google.com";
        readonly categories: readonly ["marketing", "analytics"];
        readonly credentials: {
            readonly google_oauth: {
                readonly type: "oauth";
                readonly label: "Sign in to Google Ads";
                readonly authorization_url: "https://accounts.google.com/o/oauth2/v2/auth";
                readonly token_url: "https://oauth2.googleapis.com/token";
                readonly client_auth: "client_secret_post";
                readonly authorization_params: {
                    readonly access_type: "offline";
                };
                readonly scopes: readonly ["https://www.googleapis.com/auth/adwords"];
                readonly permissions: "Acts within the signed-in person's Google Ads account roles. The scope allows reads and writes where those roles permit.";
                readonly client: {
                    readonly setup: readonly ["Enable the Google Ads API and create a Web application OAuth client in the Google Cloud project.", "Check that the project has access to the intended test or production accounts.", "Register this authorized redirect URI: {redirect_url}"];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://googleads.googleapis.com";
                readonly accepts: readonly [{
                    readonly credential: "google_oauth";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v26/customers:listAccessibleCustomers";
                    readonly response_fields: readonly ["resourceNames"];
                };
                readonly actions: readonly [{
                    readonly name: "list_accessible_customers";
                    readonly request: "GET /v26/customers:listAccessibleCustomers";
                    readonly summary: "List customer resource names directly accessible to the signed-in person.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/google-ads/api/docs/oauth/internals", "https://developers.google.com/google-ads/api/docs/api-policy/developer-token", "https://developers.google.com/google-ads/api/docs/oauth/access-model"];
                readonly quote: "pass the access token through the HTTP header";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/google-ads/api/reference/rpc/v26/CustomerService/ListAccessibleCustomers", "https://developers.google.com/google-ads/api/reference/rpc/v26/ListAccessibleCustomersResponse"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/google-ads/api/docs/developer-toolkit/mcp-server"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.checked_empty_customers";
            readonly detail: "The access check requires the documented resourceNames field. An empty protobuf list can omit that field.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.owner_deployed";
            readonly detail: "The vendor's MCP server runs locally with application credentials or on the owner's Cloud Run service. Its hosted address is specific to that deployment.";
        }];
    };
};
export default _default;
