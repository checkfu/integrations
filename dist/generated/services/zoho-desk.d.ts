declare const _default: {
    readonly format: 1;
    readonly id: "zoho-desk";
    readonly name: "Zoho Desk";
    readonly reference: {
        readonly domain: "zoho.com";
        readonly categories: readonly ["customer-support"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://desk.zoho.com/DeskAPIDocument";
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://desk.zoho.com/DeskAPIDocument"];
                readonly quote: "This API fetches the details of an organization from your help desk.";
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://desk.zoho.com/DeskAPIDocument", "https://www.zoho.com/deluge/help/script/desk/get-org-id.html"];
                readonly quote: "Zoho Desk APIs use OAuth 2.0 for authentication.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.zoho.com/portal/en/kb/desk/faqs/automation/articles/faq-webhooks"];
                readonly quote: "Implement IP allowlisting on your server";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.zoho.com/mcp/services/zoho-services.html", "https://help.zoho.com/portal/en/kb/mcp/getting-started/articles/progressive-zoho-mcp-server", "https://help.zoho.com/portal/en/kb/mcp/getting-started/articles/zoho-mcp-help-documentation"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.zoho_desk_contact_safe_receipt";
            readonly detail: "The regional OAuth API documents GET /api/v1/organizations/{organization_Id} and advertises Desk.organization.READ and Desk.basic.READ. Send an Authorization header with the Zoho-oauthtoken scheme. The US sample rejected an anonymous request with 401. A successful call costs one Desk API credit and can return a primary contact email, phone numbers, and street address. The documented query option controls the custom domain only. An owner-approved receipt that avoids contact data and a supported region selection are pending. No OpenAPI import has been qualified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.zoho_desk_delivery_authentication";
            readonly detail: "Desk's webhook guide says authenticated endpoints are unsupported and describes URL and IP controls. A cryptographic delivery contract, representative proof, and exact registration and removal have not been qualified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.zoho_desk_protected_instance_url";
            readonly detail: "Zoho MCP can include Desk tools on a user-configured server. The connection uses the generated server address and OAuth consent for the selected Desk organization. The generated address can carry a key and should be handled as a credential. An owner-created server, consent, and a scoped tool listing remain unverified.";
        }];
    };
};
export default _default;
