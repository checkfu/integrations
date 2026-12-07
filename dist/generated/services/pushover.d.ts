declare const _default: {
    readonly format: 1;
    readonly id: "pushover";
    readonly name: "Pushover";
    readonly reference: {
        readonly domain: "pushover.net";
        readonly categories: readonly ["messaging"];
        readonly credentials: {
            readonly app_token: {
                readonly type: "secret";
                readonly label: "Pushover application API token";
                readonly permissions: "The token can read message limits for the associated account and send notifications when a valid recipient key is supplied.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Application API token";
                    readonly secret: true;
                    readonly help: "Register an application in the Pushover dashboard and copy its API token.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly body: "form";
                readonly url: "https://pushover.net/api";
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://pushover.net/api"];
                readonly quote: "Include an application's token as the token parameter.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://pushover.net/api", "https://pushover.net/api/receipts"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://pushover.net/api/receipts", "https://blog.pushover.net/posts/2026/2/webhooks"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://pushover.net/api/client"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.query_credential";
            readonly detail: "GET /1/apps/limits.json places the application token in the query string. The API credential contract does not yet support attaching this parameter at send time.";
        }, {
            readonly surface: "api";
            readonly needs: "api.form_credential";
            readonly detail: "POST /1/users/validate.json requires both an application token and a user or group key in the request body. These are separate credentials.";
        }, {
            readonly surface: "api";
            readonly needs: "api.vendor_openapi";
            readonly detail: "Pushover provides human-readable endpoint documentation. A first-party OpenAPI document remains unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.receipt_proof";
            readonly detail: "Acknowledgement callbacks for individual emergency receipts include the receipt identifier, user key, and device. The vendor describes no callback signature. Pushover's webhook receivers instead turn incoming JSON into notifications.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.vendor_endpoint";
            readonly detail: "Pushover documents a device client API. A first-party MCP endpoint remains unverified.";
        }];
    };
};
export default _default;
