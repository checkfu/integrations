declare const _default: {
    readonly format: 1;
    readonly id: "salesforce";
    readonly name: "Salesforce";
    readonly reference: {
        readonly domain: "salesforce.com";
        readonly categories: readonly ["crm"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://api.salesforce.com/platform/mcp/v1/d/{my_domain}/platform/sobject-all";
                readonly accepts: readonly [{
                    readonly credential: "app";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "my_domain";
            readonly label: "My Domain name";
            readonly placeholder: "mycompany";
            readonly help: "The first part of your org's My Domain address. If your org is at mycompany.my.salesforce.com, enter mycompany. In Setup, search for My Domain to see it.";
            readonly pattern: "^[a-zA-Z0-9][a-zA-Z0-9-]*$";
        }];
        readonly gaps: readonly [{
            readonly surface: "settings";
            readonly needs: "settings.path_choice";
            readonly detail: "Only the production address with a My Domain name is covered. In the MCP address, sandbox orgs use /d/{mydomainname}--{sandboxname}/sandbox/, Developer Edition orgs /d/{mydomainname}/develop/ and scratch orgs /d/{mydomainname}/scratch/, path parts that differ by org type; a host setting cannot stand in a path, so a host setting does not close this. The page also says sandboxes use different OAuth endpoints (test.salesforce.com).";
        }];
        readonly credentials: {
            readonly app: {
                readonly type: "oauth";
                readonly label: "Sign in with your external client app";
                readonly permissions: "What the signed-in Salesforce user can already see and change, limited by the app's OAuth scopes (Access MCP servers, and Perform requests at any time for renewal). Salesforce applies the user's field-level security, object permissions and sharing rules to every tool call.";
                readonly authorization_url: "https://{my_domain}.my.salesforce.com/services/oauth2/authorize";
                readonly token_url: "https://{my_domain}.my.salesforce.com/services/oauth2/token";
                readonly scopes: readonly ["mcp_api", "refresh_token"];
                readonly client: {
                    readonly setup: readonly ["In Salesforce, open Setup, search for External Client App Manager, and choose New External Client App. Connected apps cannot be used for the MCP servers.", "Fill in the basic information, expand API (Enable OAuth Settings), and check Enable OAuth.", "Enter this address as the Callback URL: {redirect_url}", "Add the OAuth scopes Access MCP servers (mcp_api) and Perform requests at any time (refresh_token).", "In the Security section, select Issue JSON Web Token (JWT)-based access tokens for named users, and deselect the other options that do not need Salesforce support to change.", "Choose Create. The app can take up to 30 minutes to start working.", "Under Settings, then OAuth Settings, choose Consumer Key and Secret. Copy the consumer key into the Client ID box below. If you turned on Require Secret for Web Server Flow, copy the consumer secret too.", "In Setup, search for MCP Servers and enable the SObject server you want. Standard servers are disabled until an administrator enables them."];
                };
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.salesforce.com", "https://status.salesforce.com", "https://www.salesforce.com/company/legal/"];
            };
            readonly settings: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://github.com/forcedotcom/mcp-hosted/wiki/Connecting-Your-MCP-Client"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/sobject-all.html", "https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/servers-reference.html", "https://github.com/forcedotcom/mcp-hosted/wiki/Connecting-Your-MCP-Client"];
            };
            readonly app: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/create-external-client-app.html", "https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.html", "https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_web_server_flow.htm&type=5", "https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_refresh_token_flow.htm&type=5"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/openapi_beta.htm", "https://developer.salesforce.com/docs/platform/api-rest/guide/resources-list.html"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.salesforce.com/docs/platform/pub-sub-api/guide/intro.html", "https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_om_outboundmessaging_understanding.htm"];
            };
        };
    };
};
export default _default;
