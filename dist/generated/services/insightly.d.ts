declare const _default: {
    readonly format: 1;
    readonly id: "insightly";
    readonly name: "Insightly CRM";
    readonly reference: {
        readonly domain: "insightly.com";
        readonly categories: readonly ["crm"];
        readonly settings: readonly [{
            readonly id: "pod";
            readonly label: "Insightly API pod";
            readonly placeholder: "na1";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
            readonly help: "Open User Settings and find the API URL beneath the API key. For api.na1.insightly.com, enter na1.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Insightly API key";
                readonly permissions: "Calls use the Insightly user's existing permissions. A CRM administrator can enable or disable the user's API access.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Copy the API key from User Settings in Insightly CRM.";
                }];
            };
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Insightly CRM MCP";
                readonly discover: "https://mcp.insightly.com/mcp";
                readonly registration: "dynamic";
                readonly permissions: "Access follows the signed-in user's permissions in the selected CRM instance. The server can read, create, and update records within those permissions.";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.{pod}.insightly.com/v3.1";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{key}";
                            readonly password: "";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /Users/Me";
                    readonly response_fields: readonly ["USER_ID"];
                };
                readonly actions: readonly [{
                    readonly name: "list_one_contact";
                    readonly request: "GET /Contacts?top=1&brief=true";
                    readonly summary: "Read the top-level properties of at most one visible contact.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.insightly.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_login";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://documentation.insightly.com/hc/en-us/articles/51917461499156-Insightly-Web-API", "https://api.insightly.com/v3.1/Help"];
                readonly quote: "Enter your Insightly API key as the username and leave the password blank.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://api.insightly.com/v3.1/Help", "https://api.na1.insightly.com/v3.1/swagger/docs/v3.1"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://documentation.insightly.com/hc/en-us/articles/53666895075476-What-Is-the-Insightly-CRM-MCP-Server", "https://documentation.insightly.com/hc/en-us/articles/53666894886164-Security-Data-and-Privacy-for-the-Insightly-CRM-MCP-Server", "https://mcp.insightly.com/.well-known/oauth-protected-resource/mcp", "https://login.insightly.com/.well-known/oauth-authorization-server"];
                readonly quote: "Under OAuth client, select automatic registration, then select Add.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://documentation.insightly.com/hc/en-us/articles/51917542744980-Automation-Workflow-Guide"];
                readonly quote: "Insightly’s webhooks use Basic authentication, so you can pass base64-encoded usernames and passwords.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.insightly_swagger_import";
            readonly detail: "The Swagger 2.0 document names a generic host, reuses operation IDs, and models Authorization as an ordinary header on operations. The catalog exposes two explicit reads against the user's pod.";
        }, {
            readonly surface: "events";
            readonly needs: "events.basic_auth_delivery";
            readonly detail: "Professional and Enterprise users add outbound POST callbacks in CRM Workflow Automation. The guide documents Basic authentication and gives no signed request example or subscription registration endpoint.";
        }];
    };
};
export default _default;
