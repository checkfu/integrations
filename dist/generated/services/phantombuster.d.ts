declare const _default: {
    readonly format: 1;
    readonly id: "phantombuster";
    readonly name: "PhantomBuster";
    readonly reference: {
        readonly domain: "phantombuster.com";
        readonly categories: readonly ["sales", "marketing"];
        readonly credentials: {
            readonly workspace_key: {
                readonly type: "secret";
                readonly label: "PhantomBuster workspace API key";
                readonly permissions: "A workspace key can launch Phantoms and manage workspace resources. It is revoked if its creator leaves the workspace or loses admin access.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Workspace API key";
                    readonly secret: true;
                    readonly help: "Have a Workspace Owner or Admin create a key under API keys and save it when first displayed.";
                }];
            };
            readonly mcp_oauth: {
                readonly type: "oauth_discovered";
                readonly label: "PhantomBuster MCP OAuth";
                readonly discover: "https://mcp.phantombuster.com";
                readonly registration: "client_id_document";
                readonly permissions: "The sign-in grants MCP access to the selected workspace, including documented write tools. Choose the intended workspace when authorizing.";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://hub.phantombuster.com/reference";
                readonly base_url: "https://api.phantombuster.com/api/v2";
                readonly accepts: readonly [{
                    readonly credential: "workspace_key";
                    readonly send: {
                        readonly header: "X-Phantombuster-Key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /orgs/fetch-resources";
                    readonly response_fields: readonly ["agentCount", "dailyExecutionTime"];
                };
                readonly actions: readonly [{
                    readonly name: "read_workspace_usage";
                    readonly request: "GET /orgs/fetch-resources";
                    readonly summary: "Read resource limits and usage for the connected workspace.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.phantombuster.com";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "mcp_oauth";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.phantombuster.com/hc/en-us/articles/4401916698130-How-to-Get-Started-with-the-PhantomBuster-API", "https://hub.phantombuster.com/reference/get_orgs-fetch-resources.md"];
                readonly quote: "\"name\": \"X-Phantombuster-Key\"";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://hub.phantombuster.com/reference/get_orgs-fetch-resources", "https://hub.phantombuster.com/reference/get_orgs-fetch-resources.md", "https://raw.githubusercontent.com/phantombuster/public-gists/master/swagger-api-v2.json"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://hub.phantombuster.com/docs/using-webhooks#sending-a-secret", "https://support.phantombuster.com/hc/en-us/articles/37314212444818-How-to-Send-Your-Phantom-Results-to-Make-in-Real-Time-Using-a-Webhook"];
                readonly quote: "Custom webhooks are called at the end of an agent’s execution";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://hub.phantombuster.com/docs/mcp-server"];
                readonly quote: "The MCP server only ever acts within that selected workspace";
            };
            readonly mcp_registration: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://mcp.phantombuster.com/.well-known/oauth-protected-resource", "https://prairie-dead-9812.customers.stytch.dev/.well-known/oauth-authorization-server"];
            };
            readonly plan_availability: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.phantombuster.com/hc/en-us/articles/4401916698130-How-to-Get-Started-with-the-PhantomBuster-API", "https://support.phantombuster.com/hc/en-us/articles/4494623647250-What-Each-PhantomBuster-Plan-Includes-Features-Limits-and-Pricing", "https://support.phantombuster.com/hc/en-us/articles/360007079180-How-to-Connect-PhantomBuster-with-Zapier"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "sign-in";
            readonly needs: "api.free_plan_availability";
            readonly detail: "The API guide lists paid plans. The plan table lists limited API access for Free and trial workspaces, and the Zapier guide documents trial keys. Free-plan API key creation remains unverified.";
        }, {
            readonly surface: "api";
            readonly needs: "api.full_document_operation_review";
            readonly detail: "The full v2 OpenAPI document describes both reads and writes. The catalog action covers only the organization resource usage read.";
        }, {
            readonly surface: "events";
            readonly needs: "events.vendor_webhook_proof";
            readonly detail: "PhantomBuster documents a POST to an owner-provided URL when an execution ends. The vendor documents a shared secret in the delivery URL query. The package does not interpret query-token proofs. A body signature or signed delivery fixture remains unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.workspace_authorization";
            readonly detail: "The public endpoint and client ID document discovery passed. Workspace authorization and tool listing require an authenticated user with access to the chosen workspace.";
        }];
    };
};
export default _default;
