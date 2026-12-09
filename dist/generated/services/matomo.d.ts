declare const _default: {
    readonly format: 1;
    readonly id: "matomo";
    readonly name: "Matomo";
    readonly reference: {
        readonly domain: "matomo.org";
        readonly categories: readonly ["analytics"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "discovery";
                readonly url: "https://developer.matomo.org/guides/reporting-api";
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.matomo.org/guides/reporting-api", "https://developer.matomo.org/guides/querying-the-reporting-api"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.matomo.org/guides/reporting-api", "https://developer.matomo.org/guides/oauth2", "https://matomo.org/faq/how-to/set-up-oauth-2-0-authentication-for-the-matomo-api/"];
                readonly quote: "create tokens that are only valid for POST requests";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://matomo.org/faq/how-to/how-to-configure-the-matomo-mcp-server/", "https://matomo.org/faq/how-to/integrate-the-matomo-mcp-server-with-a-third-party-mcp-client/"];
                readonly quote: "Copy the MCP server endpoint URL";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.matomo_owner_reporting_receipt";
            readonly detail: "The Reporting API is hosted by the account or installation owner. Matomo recommends a POST-only token_auth inside the form body. Bearer access uses Matomo's optional OAuth 2.0 plugin. An owner deployment and a minimal protected, positive metadata response are required to validate either setup. Public demo reports do not establish credential validity.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.matomo_owner_resource_discovery";
            readonly detail: "An administrator must enable the MCP server and copy the exact endpoint from their installation. Matomo Cloud includes the server. On-premise installations need the MCP plugin. Qualify the chosen resource, authentication, and granted tools with an owner deployment.";
        }];
    };
};
export default _default;
