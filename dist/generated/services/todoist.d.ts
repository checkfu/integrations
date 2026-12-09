declare const _default: {
    readonly format: 1;
    readonly id: "todoist";
    readonly name: "Todoist";
    readonly reference: {
        readonly domain: "todoist.com";
        readonly categories: readonly ["project-management"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://ai.todoist.net/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://developer.todoist.com/openapi.json";
                readonly document_operations: readonly ["user_info_api_v1_user_get"];
                readonly base_url: "https://api.todoist.com";
                readonly accepts: readonly [{
                    readonly credential: "token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "app";
                }];
                readonly check: {
                    readonly request: "GET /api/v1/user";
                    readonly account: "{full_name}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "client_secret";
                }];
                readonly requires: "A Todoist app of your own, and its owner's sign-in with it. Webhooks are sent for a user only after that user completes the app's OAuth flow, and not by default for the app's creator: to receive your own events, complete the sign-in with your own account.";
                readonly setup: readonly ["In the App Management Console, open your app and set its webhook callback URL to {events_url}. Todoist allows only HTTPS addresses without a port.", "Choose the event types to receive there, and set the webhook version.", "Copy the app's client secret into this connection. Todoist signs deliveries with it.", "Complete the app's OAuth sign-in with each account whose events you want. Webhooks are activated for a user when that user completes the flow."];
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "X-Todoist-Hmac-SHA256";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{body.event_name}";
                readonly event_id: "{header.X-Todoist-Delivery-ID}";
                readonly occurred_at: {
                    readonly value: "{body.triggered_at}";
                    readonly unit: "iso";
                };
                readonly types: readonly [{
                    readonly type: "item:added";
                    readonly summary: "A task is added.";
                }, {
                    readonly type: "item:updated";
                    readonly summary: "A task is updated.";
                }, {
                    readonly type: "item:deleted";
                    readonly summary: "A task is deleted.";
                }, {
                    readonly type: "item:completed";
                    readonly summary: "A task is completed.";
                }, {
                    readonly type: "item:uncompleted";
                    readonly summary: "A task is uncompleted.";
                }, {
                    readonly type: "note:added";
                    readonly summary: "A comment is added.";
                }, {
                    readonly type: "note:updated";
                    readonly summary: "A comment is updated.";
                }, {
                    readonly type: "note:deleted";
                    readonly summary: "A comment is deleted.";
                }, {
                    readonly type: "project:added";
                    readonly summary: "A project is added.";
                }, {
                    readonly type: "project:updated";
                    readonly summary: "A project is updated.";
                }, {
                    readonly type: "project:deleted";
                    readonly summary: "A project is deleted.";
                }, {
                    readonly type: "project:archived";
                    readonly summary: "A project is archived.";
                }, {
                    readonly type: "project:unarchived";
                    readonly summary: "A project is unarchived.";
                }, {
                    readonly type: "section:added";
                    readonly summary: "A section is added.";
                }, {
                    readonly type: "section:updated";
                    readonly summary: "A section is updated.";
                }, {
                    readonly type: "section:deleted";
                    readonly summary: "A section is deleted.";
                }, {
                    readonly type: "section:archived";
                    readonly summary: "A section is archived.";
                }, {
                    readonly type: "section:unarchived";
                    readonly summary: "A section is unarchived.";
                }, {
                    readonly type: "label:added";
                    readonly summary: "A label is added.";
                }, {
                    readonly type: "label:updated";
                    readonly summary: "A label is updated.";
                }, {
                    readonly type: "label:deleted";
                    readonly summary: "A label is deleted.";
                }, {
                    readonly type: "filter:added";
                    readonly summary: "A filter is added.";
                }, {
                    readonly type: "filter:updated";
                    readonly summary: "A filter is updated.";
                }, {
                    readonly type: "filter:deleted";
                    readonly summary: "A filter is deleted.";
                }, {
                    readonly type: "reminder:fired";
                    readonly summary: "A reminder fires. Sent only when the notified user's personal plan allows it, not a workspace plan; reminders processed more than 50 minutes late are dropped without an event.";
                }];
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Todoist";
                readonly permissions: "What the signed-in person can see and do in Todoist, through any tool the MCP server offers. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://ai.todoist.net/mcp";
            };
            readonly token: {
                readonly type: "secret";
                readonly label: "Personal API token";
                readonly permissions: "Everything the token's owner can see and do in Todoist through the API. The token is long-lived and works on the API only.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal API token";
                    readonly secret: true;
                    readonly help: "Copy it from the Developer tab of Todoist's integrations settings (app.todoist.com/app/settings/integrations/developer).";
                }];
            };
            readonly app: {
                readonly type: "oauth";
                readonly label: "Sign in with your Todoist app";
                readonly permissions: "What the scopes granted to the app allow, for the signed-in person: reading and changing tasks, projects, labels and filters, and deleting tasks, labels, filters and projects. The pass lasts one hour and is renewed for you. It works on the API only.";
                readonly authorization_url: "https://app.todoist.com/oauth/authorize";
                readonly token_url: "https://api.todoist.com/oauth/access_token";
                readonly scopes: readonly ["data:read_write", "data:delete", "project:delete"];
                readonly scope_separator: ",";
                readonly client: {
                    readonly setup: readonly ["Open Todoist's App Management Console at app.todoist.com/app/settings/integrations/app-management and create an app.", "Add this OAuth redirect URL to the app: {redirect_url}", "Leave refresh tokens enabled, which is the default for new apps, so that access tokens last one hour and are renewed.", "Copy the app's client ID and client secret into the boxes below."];
                };
                readonly refresh: {
                    readonly rotates: true;
                    readonly default_lifetime_seconds: 3600;
                };
            };
            readonly client_secret: {
                readonly type: "secret";
                readonly label: "App client secret";
                readonly permissions: "Proves a webhook delivery came from Todoist. Grants no access to Todoist by itself.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Client secret of your Todoist app";
                    readonly secret: true;
                    readonly help: "Shown in the App Management Console on your app's page. Todoist signs every delivery with it.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.todoist.com/api/v1", "https://www.todoist.com/pricing", "https://www.todoist.com/press", "https://www.todoist.com/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.todoist.com/api/v1/authorization.md"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.todoist.com/api/v1/todoist-mcp.md"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.todoist.com/openapi.json", "https://developer.todoist.com/api/v1/user.md"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.todoist.com/api/v1/webhooks.md"];
            };
        };
    };
};
export default _default;
