declare const _default: {
    readonly format: 1;
    readonly id: "freshservice";
    readonly name: "Freshservice";
    readonly reference: {
        readonly domain: "freshservice.com";
        readonly categories: readonly ["it-service-management", "customer-support"];
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "Freshservice subdomain";
            readonly placeholder: "acme";
            readonly pattern: "^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$";
            readonly help: "Enter the first label of your original Freshservice hostname. For acme.freshservice.com, enter acme.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Freshservice API key";
                readonly permissions: "API requests inherit the agent or integration user's permissions. Use an identity with permission to view only the intended tickets and workspaces.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Copy an agent's API key from Profile Settings. For a dedicated integration user, an administrator can configure workspace access and copy the key under Global Settings, User Management, Integration Users.";
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Freshservice";
                readonly discover: "https://{subdomain}.freshservice.com/mcp";
                readonly registration: "dynamic";
                readonly permissions: "Available on Growth, Pro, and Enterprise. MCP tools use the signed-in role and the server configuration selected by an administrator. Enabled tools can read or write the account.";
                readonly client: {
                    readonly setup: readonly ["Use a Freshworks Developer account. Ask your organization administrator to provision one if needed.", "In Freshservice, open Admin Settings, MCP, MCP Details and confirm the server URL and enabled tools."];
                };
            };
            readonly mcp_agent_key: {
                readonly type: "secret";
                readonly label: "Freshservice individual agent API key";
                readonly permissions: "For agents using clients without OAuth. Requesters use OAuth.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Individual API key";
                    readonly secret: true;
                    readonly help: "Copy your own Freshservice agent API key from Profile Settings.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://api.freshservice.com/v2/";
                readonly base_url: "https://{subdomain}.freshservice.com/api/v2";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{key}";
                            readonly password: "X";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /tickets?per_page=1&page=1";
                    readonly response_fields: readonly ["tickets"];
                };
                readonly actions: readonly [{
                    readonly name: "get_ticket";
                    readonly request: "GET /tickets/{ticket_id}";
                    readonly summary: "Read one ticket by its numeric ID without requesting expanded resources.";
                    readonly input: {
                        readonly ticket_id: {
                            readonly type: "integer";
                            readonly required: true;
                            readonly description: "Numeric ID of the ticket.";
                        };
                    };
                }];
            };
            readonly mcp: {
                readonly url: "https://{subdomain}.freshservice.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }, {
                    readonly credential: "mcp_agent_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "{key}";
                    };
                }];
            };
        };
        readonly sources: {
            readonly settings: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://api.freshservice.com/v2/"];
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://api.freshservice.com/v2/", "https://support.freshservice.com/support/solutions/articles/50000000306-where-do-i-find-my-api-key-"];
                readonly quote: "-u api_key:X";
            };
            readonly integration_users: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.freshservice.com/support/solutions/articles/50000014413"];
                readonly quote: "Permissions are limited to Workspace or Account-wide roles.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://api.freshservice.com/v2/"];
                readonly quote: "This can be adjusted by adding the per_page parameter to the query string.";
            };
            readonly api_oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.freshworks.com/docs/app-sdk/v3.0/service_ticket/oauth-implementation-in-apps/oauth-in-external-apps/", "https://api.freshservice.com/v2/"];
                readonly quote: "fws-dname.com is your Freshworks org URL.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.freshservice.com/support/solutions/articles/50000012678", "https://support.freshservice.com/support/solutions/articles/50000014410-freshworks-mcp-security"];
                readonly quote: "Currently, custom domains are not supported for MCP endpoints.";
            };
            readonly mcp_oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.freshservice.com/support/solutions/articles/50000014409-mcp-integration-frequently-asked-questions-faqs-"];
                readonly quote: "OAuth 2.0 with Dynamic Client Registration (DCR)";
            };
            readonly mcp_api_key: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.freshservice.com/support/solutions/articles/50000014409-mcp-integration-frequently-asked-questions-faqs-", "https://support.freshservice.com/support/solutions/articles/50000012678"];
                readonly quote: "API key authentication is available only for agents who use AI tools that don't support OAuth.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.freshservice.com/support/solutions/articles/157143-using-webhooks-with-the-workflow-automator", "https://support.freshservice.com/support/solutions/articles/50000011845-manage-workflows-for-service-desk"];
                readonly quote: "You can use either a Username/Password or an API key for authentication.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.freshservice_live_key";
            readonly detail: "The credential check requests only the first page of one ticket under the authenticated identity's default ticket-list scope. An empty ticket array is valid. The response supplies no account identifier. Live credential acceptance remains unverified.";
        }, {
            readonly surface: "api";
            readonly needs: "api.freshservice_oauth_app";
            readonly detail: "External REST OAuth apps can request freshservice.tickets.view. The Freshworks guide uses the organization URL and shows different authorize and token path prefixes in its prose and samples. OAuth client registration and the owner organization's endpoints remain unverified.";
        }, {
            readonly surface: "api";
            readonly needs: "api.freshservice_openapi_document";
            readonly detail: "The catalog uses the vendor's HTML REST v2 reference. A first-party downloadable OpenAPI document remains unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.freshservice_tenant_discovery";
            readonly detail: "Freshservice documents HTTP MCP on the tenant's freshservice.com hostname with /mcp as the base example. The catalog uses the vendor's documented tenant /mcp endpoint. Confirm the URL in Admin Settings, MCP, MCP Details and enter it manually if your named configuration uses a different route. Tenant discovery, consent and a scoped tool call are unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.freshservice_delivery_proof";
            readonly detail: "Configure and activate a Trigger Webhook action in Workflow Automator with a callback URL, event conditions and a payload. Callback authentication can use a username and password or a configured API key. A signed request fixture, body-signature protocol, and public webhook registration API remain unverified.";
        }];
    };
};
export default _default;
