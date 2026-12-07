declare const _default: {
    readonly format: 1;
    readonly id: "sendy";
    readonly name: "Sendy";
    readonly reference: {
        readonly domain: "sendy.co";
        readonly categories: readonly ["email", "marketing"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Sendy API key";
                readonly permissions: "The key can authenticate campaign and subscriber operations at the Sendy installation that issued it.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Copy the API key from Settings in your Sendy installation.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://sendy.co/api";
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://sendy.co/api"];
                readonly quote: "your API key, available in Settings.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://sendy.co/get-started", "https://sendy.co/", "https://sendy.co/get-updated"];
            };
            readonly hosting: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://sendy.co/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.sendy_form_key";
            readonly detail: "Sendy documents a POST to the installation's /api/subscribers/active-subscriber-count.php with the list ID and api_key as body fields. Authenticated transport for body credentials remains unqualified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.sendy_delivery_proof";
            readonly detail: "Sendy's Rules & Webhooks feature can trigger outbound callbacks. Amazon SNS separately handles bounce and complaint notifications. The outbound payload authentication, programmatic registration, and vendor delivery fixture remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.sendy_vendor_endpoint";
            readonly detail: "A first-party hosted MCP endpoint remains unverified.";
        }];
    };
};
export default _default;
