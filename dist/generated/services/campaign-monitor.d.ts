declare const _default: {
    readonly format: 1;
    readonly id: "campaign-monitor";
    readonly name: "Campaign Monitor";
    readonly reference: {
        readonly domain: "campaignmonitor.com";
        readonly categories: readonly ["email"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Campaign Monitor account API key";
                readonly permissions: "The key grants API access to the Campaign Monitor account. The credential check and stats action read only the selected list.";
                readonly fields: readonly [{
                    readonly id: "api_key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Find the key under API keys in your Campaign Monitor account settings.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "list_id";
            readonly label: "Subscriber list ID";
            readonly help: "The ID of the subscriber list to check and read statistics for.";
        }];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.createsend.com/api/v3.3";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{api_key}";
                            readonly password: "";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /lists/{list_id}.json";
                    readonly account: "{ListID}";
                };
                readonly actions: readonly [{
                    readonly name: "get_list_stats";
                    readonly request: "GET /lists/{list_id}/stats.json";
                    readonly summary: "Read aggregate subscriber, unsubscribe, deletion, and bounce counts for the configured list.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.campaignmonitor.com/api/v3-3/getting-started/"];
                readonly quote: "you provide your API key as the username and the password portion can be blank or a dummy value";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.campaignmonitor.com/api/v3-3/lists/"];
            };
            readonly openapi: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.campaignmonitor.com/api/", "https://www.campaignmonitor.com/api/v3-3/wrappers/"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.campaignmonitor.com/api/v3-3/lists/#creating-a-webhook", "https://www.campaignmonitor.com/api/v3-3/webhooks/"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.campaignmonitor.com/s/article/connecting-an-ai-assistant-to-campaign-monitor"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.openapi_description";
            readonly detail: "The vendor publishes REST reference pages and client libraries. A vendor OpenAPI document remains unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.delivery_authentication";
            readonly detail: "List webhooks support Subscribe, Deactivate, and Update callbacks. The vendor documents registration and payloads, with delivery authentication unspecified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.client_registration";
            readonly detail: "An administrator enables MCP under API & Integrations. The endpoint is https://{account_subdomain}.createsend.com/mcp. The guide documents Claude, browser approval, and Account admin or Full access roles. Client registration metadata remains unverified.";
        }];
    };
};
export default _default;
