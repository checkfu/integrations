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
        };
    };
};
export default _default;
