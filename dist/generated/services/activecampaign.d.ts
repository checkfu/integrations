declare const _default: {
    readonly format: 1;
    readonly id: "activecampaign";
    readonly name: "ActiveCampaign";
    readonly reference: {
        readonly domain: "activecampaign.com";
        readonly categories: readonly ["crm", "email", "marketing"];
        readonly settings: readonly [{
            readonly id: "api_host";
            readonly label: "ActiveCampaign API host";
            readonly placeholder: "youraccount.api-us1.com";
            readonly help: "Copy the API URL from Settings → Developer and enter its hostname without https:// or a path. Use the host shown for your account.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "ActiveCampaign API key";
                readonly permissions: "The key belongs to one ActiveCampaign user and can read or change data according to that user's account permissions.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Copy the API key shown with the API URL in Settings → Developer.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://developers.activecampaign.com/openapi/v3.json";
                readonly document_operations: readonly ["retrieve_all_tags"];
                readonly base_url: "https://{api_host}/api/3";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Api-Token";
                        readonly value: "{key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /users/me";
                    readonly account: "{user.id}";
                };
                readonly actions: readonly [{
                    readonly name: "list_one_contact_tag";
                    readonly request: "GET /tags?limit=1";
                    readonly summary: "Read at most one contact tag definition and its subscriber count.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.activecampaign.com/reference/authentication", "https://help.activecampaign.com/hc/en-us/articles/207317590-Getting-started-with-the-API", "https://help.activecampaign.com/hc/en-us/articles/115000090164-Set-user-permissions-in-ActiveCampaign"];
                readonly quote: "The API key should be provided as an HTTP header named Api-Token.";
            };
            readonly settings: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.activecampaign.com/reference/url"];
                readonly quote: "The Base URL in the \"Developer\" tab will always be the source of truth for that user.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.activecampaign.com/reference/get-user-loggedin", "https://developers.activecampaign.com/reference/retrieve-all-tags", "https://developers.activecampaign.com/openapi/v3.json"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.activecampaign.com/hc/en-us/articles/22566179229596-Get-started-with-the-ActiveCampaign-MCP-Server", "https://developers.activecampaign.com/page/mcp-available-tools"];
                readonly quote: "Copy your Remote MCP URL. This URL is unique to your account.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.activecampaign.com/reference/webhooks", "https://developers.activecampaign.com/reference/create-webhook", "https://developers.activecampaign.com/reference/delete-webhook", "https://developers.activecampaign.com/page/webhooks"];
                readonly quote: "used as a secret to generate an HMAC-SHA256 signature from the webhook request body";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "mcp";
            readonly needs: "mcp.account_endpoint";
            readonly detail: "The official remote MCP URL is unique to the account and is issued in Settings → Developer. Its tool set includes writes.";
        }, {
            readonly surface: "events";
            readonly needs: "events.signed_delivery_fixture";
            readonly detail: "POST /api/3/webhooks accepts an optional signing header configured with is_signature. The public registration example documents its secret and header name. Qualifying deliveries requires the digest encoding and an exact vendor-signed delivery fixture. The separate Automation Webhook action sends a configured static authorization header.";
        }];
    };
};
export default _default;
