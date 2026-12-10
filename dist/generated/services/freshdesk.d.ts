declare const _default: {
    readonly format: 1;
    readonly id: "freshdesk";
    readonly name: "Freshdesk";
    readonly reference: {
        readonly domain: "freshdesk.com";
        readonly categories: readonly ["customer-support"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://{subdomain}.freshdesk.com/mcp";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "{token}";
                    };
                }];
            };
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{subdomain}.freshdesk.com";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{token}";
                            readonly password: "X";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/v2/agents/me";
                };
            };
            readonly poll: readonly [{
                readonly id: "updated_tickets";
                readonly summary: "Read updated tickets visible to the Freshdesk agent. Freshdesk caps the list at 300 pages.";
                readonly credential: "api_key";
                readonly request: "GET /api/v2/tickets";
                readonly query: {
                    readonly order_by: "updated_at";
                    readonly order_type: "asc";
                    readonly per_page: 25;
                };
                readonly page_size_parameter: "per_page";
                readonly items: "";
                readonly item_id: "id";
                readonly occurred_at: {
                    readonly unit: "iso";
                    readonly value: "updated_at";
                };
                readonly cursor: {
                    readonly parameter: "updated_since";
                    readonly page_parameter: "page";
                    readonly precision_ms: 1000;
                    readonly max_pages: 300;
                };
                readonly examples: readonly [{
                    readonly source: "https://developers.freshdesk.com/api/#list_all_tickets";
                    readonly inputs: {};
                    readonly settings: {
                        readonly subdomain: "acme";
                    };
                    readonly host: "acme.freshdesk.com";
                    readonly request: {
                        readonly url: "https://acme.freshdesk.com/api/v2/tickets?order_by=updated_at&order_type=asc&per_page=25&updated_since=2015-08-17T12%3A02%3A07Z";
                    };
                    readonly start: "2015-08-17T12:02:08Z";
                    readonly body: readonly [{
                        readonly id: 17;
                        readonly updated_at: "2015-08-17T12:02:07Z";
                    }];
                }];
            }];
        };
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "Freshdesk subdomain";
            readonly placeholder: "acme";
            readonly help: "The first part of your Freshdesk address. If the address is https://acme.freshdesk.com, enter acme. Freshdesk says custom domains are not supported for the MCP endpoint, so use the freshdesk.com address.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Freshdesk API key";
                readonly permissions: "Everything the key's owner can do in Freshdesk through the MCP server: Freshdesk says actions performed through MCP inherit the permissions of the API key, that the server has no authorization layer of its own, and that only users with the administrator or agent role can use it. A key belonging to a limited role restricts the tools accordingly.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Your personal API key, shown below the change-password section of your profile settings in the Freshdesk support portal.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.freshworks.com/freshdesk/", "https://www.freshworks.com/freshdesk/pricing/", "https://developers.freshdesk.com/api/", "https://www.freshworks.com/terms/"];
            };
            readonly settings: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://support.freshdesk.com/support/solutions/articles/50000012670-model-context-protocol-mcp-integration-in-freshdesk-eap-"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://support.freshdesk.com/support/solutions/articles/50000014411", "https://developers.freshdesk.com/api/"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://support.freshdesk.com/support/solutions/articles/50000012670-model-context-protocol-mcp-integration-in-freshdesk-eap-", "https://support.freshdesk.com/support/solutions/articles/50000014411"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.freshdesk.com/api/"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://support.freshdesk.com/support/solutions/articles/132589-using-webhooks-in-automation-rules"];
            };
            readonly poll: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.freshdesk.com/api/#list_all_tickets", "https://developers.freshdesk.com/api/#pagination"];
                readonly quote: "A maximum of 300 pages (30000 tickets) will be returned.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "poll";
            readonly needs: "poll.freshdesk_owner_ticket_receipt";
            readonly detail: "The documented ticket list and pagination are covered. A live tenant receipt with an agent key and a subsequent page remains pending.";
        }];
    };
};
export default _default;
