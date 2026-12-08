declare const _default: {
    readonly format: 1;
    readonly id: "gorgias";
    readonly name: "Gorgias";
    readonly reference: {
        readonly domain: "gorgias.com";
        readonly categories: readonly ["customer-support"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Gorgias helpdesk hostname";
            readonly host: {
                readonly suffixes: readonly ["gorgias.com"];
            };
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.gorgias\\.com$";
            readonly placeholder: "helpdesk.gorgias.com";
        }];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Gorgias OAuth access token";
                readonly permissions: "The account:read scope permits reading account settings from the helpdesk that approved the app.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "OAuth access token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{host}";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/account";
                    readonly account: "{domain}";
                };
                readonly actions: readonly [{
                    readonly name: "get_helpdesk_account";
                    readonly request: "GET /api/account";
                    readonly summary: "Read the helpdesk's account status and settings, including business hours.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.gorgias.com/reference/get-account", "https://developers.gorgias.com/reference/the-account-object", "https://developers.gorgias.com/docs/oauth2-scopes"];
                readonly quote: "account:read";
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.gorgias.com/reference/authentication", "https://developers.gorgias.com/docs/oauth2-bearer-token"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.gorgias_owner_account";
            readonly detail: "Verify the helpdesk account receipt with an OAuth app installed in a helpdesk.";
        }];
    };
};
export default _default;
