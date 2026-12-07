declare const _default: {
    readonly format: 1;
    readonly id: "freshsales";
    readonly name: "Freshsales";
    readonly reference: {
        readonly domain: "freshworks.com";
        readonly categories: readonly ["crm", "sales"];
        readonly settings: readonly [{
            readonly id: "crm_host";
            readonly label: "Freshsales CRM hostname";
            readonly placeholder: "your-company.myfreshworks.com";
            readonly help: "Enter the hostname from the Bundle alias shown under Profile Settings, then API Settings. This setup covers the documented /crm/sales bundle and accepts myfreshworks.com and freshworks.com tenant hostnames.";
            readonly host: {
                readonly suffixes: readonly ["myfreshworks.com", "freshworks.com"];
            };
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.(?:myfreshworks|freshworks)\\.com$";
        }];
        readonly credentials: {
            readonly user_key: {
                readonly type: "secret";
                readonly label: "Freshsales user API key";
                readonly permissions: "Uses the Freshsales user's permissions and record scope. The check and action need deal view access within the selected CRM account.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Freshsales API key";
                    readonly secret: true;
                    readonly help: "Open your profile picture, Profile Settings, then API Settings. Copy Your API key and use the Bundle alias shown beneath it to select the corresponding CRM hostname.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{settings.crm_host}/crm/sales/api";
                readonly accepts: readonly [{
                    readonly credential: "user_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Token token={token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /deals/filters";
                    readonly expect: {
                        readonly "filters.0.model_class_name": "Deal";
                    };
                    readonly response_fields: readonly ["filters.0.id"];
                };
                readonly actions: readonly [{
                    readonly name: "get_deal";
                    readonly request: "GET /deals/{deal_id}";
                    readonly summary: "Retrieve one Freshsales deal by its numeric ID.";
                    readonly input: {
                        readonly deal_id: {
                            readonly type: "integer";
                            readonly in: "path";
                            readonly required: true;
                            readonly description: "The numeric ID of the deal to retrieve.";
                        };
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.freshworks.com/crm/api/#api-authentication", "https://crmsupport.freshworks.com/support/solutions/articles/50000002503-how-to-find-my-api-key-"];
                readonly quote: "Authorization: Token token=";
            };
            readonly permissions: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://crmsupport.freshworks.com/support/solutions/articles/50000002412-how-to-configure-roles-and-manage-user-permissions-"];
                readonly quote: "Scope is defined as the subset of records that the user can access inside the system.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.freshworks.com/crm/api/#list_all_deals", "https://developers.freshworks.com/crm/api/#view_a_deal", "https://developers.freshworks.com/crm/"];
            };
            readonly oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.freshworks.com/docs/app-sdk/v3.0/lead/oauth-implementation-in-apps/oauth-in-external-apps/"];
                readonly quote: "The format of the token will be the base64 encoding of client_id:client_secret.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://crmsupport.freshworks.com/support/solutions/articles/50000002418-how-to-use-workflows-with-webhooks-", "https://crmsupport.freshworks.com/support/solutions/articles/50000002143-how-to-configure-a-workflow-"];
                readonly quote: "A custom header has to be entered as a header-value pair";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.freshworks.com/docs/agentic-dev-tools/mcp-server/", "https://crmsupport.freshworks.com/support/solutions/articles/50000014407-mcp-integration-frequently-asked-questions-faq-"];
                readonly quote: "The Freshworks Developer MCP server provides a standardized interface for managing the app lifecycle and submissions.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "settings";
            readonly needs: "api.alternate_bundle_alias";
            readonly detail: "This definition uses the documented /crm/sales alias path. A different alias path or a Freshsales Classic deployment needs its own verified route.";
        }, {
            readonly surface: "api";
            readonly needs: "api.authenticated_identity";
            readonly detail: "The credential check verifies access to deal view metadata when a filter is visible. The response identifies filters, so a user or tenant identity cannot be derived from it.";
        }, {
            readonly surface: "api";
            readonly needs: "api.first_party_openapi";
            readonly detail: "The Freshsales developer portal publishes a REST reference and code examples. A first-party importable OpenAPI document remains unverified.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.organization_endpoints_and_scopes";
            readonly detail: "Freshworks documents an external-app authorization-code flow on its organization URL. Its examples use /org/oauth/v2 paths and the prose uses /oauth/v2 paths. A registered-app round trip and the read scopes for this integration remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.vendor_delivery_fixture";
            readonly detail: "Freshsales can send a user-configured JSON POST as a workflow action and supports optional receiver credentials or static custom headers. A static header can prove possession of a shared value. A vendor fixture for qualified verification and a signed standard event envelope remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.registration_api";
            readonly detail: "The vendor documents configuring and testing the callback in a workflow. A REST lifecycle for creating and removing these workflow callbacks remains unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.freshsales_tenant_endpoint";
            readonly detail: "Freshworks' Developer MCP is for app development and submission. The MCP FAQ on the CRM support portal applies to Freshdesk products. A Freshsales CRM tenant endpoint remains unverified.";
        }];
    };
};
export default _default;
