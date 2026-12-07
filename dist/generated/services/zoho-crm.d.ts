declare const _default: {
    readonly format: 1;
    readonly id: "zoho-crm";
    readonly name: "Zoho CRM";
    readonly reference: {
        readonly domain: "zoho.com";
        readonly categories: readonly ["crm"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{api_host}";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Zoho-oauthtoken {access_token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /crm/v8/users?type=CurrentUser";
                };
                readonly actions: readonly [{
                    readonly name: "get_current_user";
                    readonly request: "GET /crm/v8/users?type=CurrentUser";
                    readonly summary: "Retrieves the currently logged-in CRM user, including full_name and contact details such as email.";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_token";
                }];
                readonly requires: "An access token with the ZohoCRM.notifications scope and the API domain of the account; the watch request names the modules and operations to be notified of.";
                readonly setup: readonly ["Choose a notification token of up to 50 characters and enter it in the box below.", "Send POST {api-domain}/crm/v8/actions/watch with a watch array holding one object per channel: a numeric channel_id, events such as Leads.create (module API name, a dot, then create, edit, delete or all), your token, notify_url and optionally channel_expiry.", "Set notify_url to this address: {events_url}", "Zoho sends a POST to the notify URL for each action, carrying your token and the channel_id. Channels expire after at most one week (one hour if no expiry is given), so send the update request (PUT) with a new channel_expiry before then. It replaces all of the channel's details, so repeat the rest of the body."];
                readonly verify: {
                    readonly type: "token";
                    readonly body_field: "token";
                };
                readonly event_type: "{body.module}.{body.operation}";
            };
        };
        readonly settings: readonly [{
            readonly id: "accounts_host";
            readonly label: "Zoho accounts host";
            readonly placeholder: "accounts.zoho.com";
            readonly help: "The accounts address of the data center your Zoho account is in, such as accounts.zoho.com (US) or accounts.zoho.eu (EU).";
            readonly host: {
                readonly suffixes: readonly ["accounts.zoho.com", "accounts.zoho.com.au", "accounts.zoho.eu", "accounts.zoho.in", "accounts.zoho.com.cn", "accounts.zoho.jp", "accounts.zoho.sa", "accounts.zohocloud.ca"];
            };
        }, {
            readonly id: "api_host";
            readonly label: "Zoho API host";
            readonly placeholder: "www.zohoapis.com";
            readonly help: "The API domain of your data center. Zoho's pages give www.zohoapis.com (the sample api_domain), www.zohoapis.eu and www.zohoapis.com.cn; for another data center, use the api_domain Zoho returns with the token, if it is one of these.";
            readonly host: {
                readonly suffixes: readonly ["www.zohoapis.com", "www.zohoapis.eu", "www.zohoapis.com.cn"];
            };
        }];
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth";
                readonly label: "Sign in with Zoho, using your own Zoho API Console client";
                readonly permissions: "Read the Zoho CRM users the signed-in person can see (ZohoCRM.users.READ). Access tokens last an hour and are renewed for you; the refresh token does not expire until the person revokes it. Choose the accounts host of your own data center.";
                readonly authorization_url: "https://{accounts_host}/oauth/v2/auth";
                readonly token_url: "https://{accounts_host}/oauth/v2/token";
                readonly authorization_params: {
                    readonly access_type: "offline";
                };
                readonly scope_separator: ",";
                readonly scopes: readonly ["ZohoCRM.users.READ"];
                readonly refresh: {
                    readonly default_lifetime_seconds: 3600;
                };
                readonly client: {
                    readonly setup: readonly ["In the Zoho Developer Console (API Console), click Get Started and choose the Server-based Applications client type.", "Enter a client name and a homepage URL, and add this redirect URI: {redirect_url}", "Create the client, then copy the Client ID and Client Secret from its Client Secret tab into the boxes below."];
                };
            };
            readonly webhook_token: {
                readonly type: "secret";
                readonly label: "Notification token";
                readonly permissions: "Proves a notification came from Zoho CRM for the channels you created with this token. Grants no access to Zoho CRM.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Notification token";
                    readonly secret: true;
                    readonly help: "The text you put in the token field (at most 50 characters) of the request that enables notifications. You choose it.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.zoho.com/crm/", "https://www.zoho.com/crm/developer/docs/api/v8/", "https://www.zoho.com/crm/developer/", "https://www.zoho.com/terms.html"];
            };
            readonly credentials: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://www.zoho.com/crm/developer/docs/api/v8/auth-request.html", "https://www.zoho.com/crm/developer/docs/api/v8/access-refresh.html", "https://www.zoho.com/crm/developer/docs/api/v8/refresh.html", "https://www.zoho.com/crm/developer/docs/api/v8/scopes.html", "https://www.zoho.com/crm/developer/docs/api/v8/register-client.html", "https://www.zoho.com/crm/developer/docs/api/v8/multi-dc.html"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.zoho.com/crm/developer/docs/api/v8/get-users.html"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.zoho.com/crm/developer/docs/api/v8/notifications/enable.html", "https://www.zoho.com/crm/developer/docs/api/v8/notifications/overview.html", "https://www.zoho.com/crm/developer/docs/api/v8/notifications/update-details.html", "https://www.zoho.com/crm/developer/docs/api/v8/notifications/disable.html"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.zoho.com/crm/developer/docs/mcp/setup/claude.html", "https://www.zoho.com/crm/developer/docs/mcp/overview.html"];
            };
        };
    };
};
export default _default;
