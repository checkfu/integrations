declare const _default: {
    readonly format: 1;
    readonly id: "asana";
    readonly name: "Asana";
    readonly reference: {
        readonly domain: "asana.com";
        readonly categories: readonly ["project-management"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.asana.com/v2/mcp";
                readonly registration: "preregistered";
                readonly accepts: readonly [{
                    readonly credential: "mcp_app";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/Asana/openapi/master/defs/asana_oas.yaml";
                readonly document_operations: readonly ["getTags"];
                readonly base_url: "https://app.asana.com";
                readonly accepts: readonly [{
                    readonly credential: "token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "api_app";
                }];
                readonly check: {
                    readonly request: "GET /api/1.0/users/me";
                    readonly account: "{data.name}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "hook_secret";
                }];
                readonly requires: "A token for the API (a personal access token, or an app sign-in that is allowed webhooks:write) whose user can reach the object to watch. Asana ties the webhook to that token: if the user loses access to the object the webhook stays but receives nothing, and if the token is deactivated or deleted Asana removes the webhook.";
                readonly setup: readonly ["Asana has no settings page for webhooks. One is created with a request to its API, POST https://app.asana.com/api/1.0/webhooks, which is the createWebhook tool among this connection's API tools.", "In that request's data, set resource to the gid of the task, project or other object to watch, and set target to: {events_url}", "For a team, portfolio, goal or workspace, also give filters, each naming a resource_type and an action. Asana requires filters on those.", "While that request is still waiting, Asana posts an X-Hook-Secret header to the address above. It is kept as the signing secret and echoed back for you, and the request then answers 201 Created.", "The 201 answer carries the same X-Hook-Secret. Asana recommends checking that it equals the one kept here, and deleting the webhook if it does not.", "Use this address for one webhook only. Asana's handshake delivers a secret for each webhook it creates, one secret is kept per connection, and a later X-Hook-Secret is refused."];
                readonly handshake: {
                    readonly when: {
                        readonly method: "POST";
                        readonly header: "X-Hook-Secret";
                    };
                    readonly capture: {
                        readonly value: "{header.X-Hook-Secret}";
                        readonly credential: "hook_secret";
                        readonly field: "secret";
                    };
                    readonly respond: {
                        readonly status: 200;
                        readonly headers: {
                            readonly "X-Hook-Secret": "{header.X-Hook-Secret}";
                        };
                    };
                };
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-Hook-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly batch: "body.events";
                readonly event_type: "{event.resource.resource_type}.{event.action}";
            };
            readonly cli: readonly [{
                readonly name: "Asana CLI";
                readonly command: "asana-cli";
                readonly install: readonly [{
                    readonly manager: "npm";
                    readonly package: "@asana-api/cli";
                    readonly version: "1.0.1";
                }];
                readonly credential: "token";
                readonly env: "ASANA_ACCESS_TOKEN";
                readonly hosts: readonly ["app.asana.com"];
            }];
        };
        readonly credentials: {
            readonly mcp_app: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with your Asana MCP app";
                readonly permissions: "Everything the signed-in person can already see and do in Asana, through any tool the MCP server offers now or adds later. Asana has no narrower permissions for MCP. Actions appear in Asana as made by that person. The token works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.asana.com/v2/mcp";
                readonly client: {
                    readonly setup: readonly ["Open Asana's developer console at app.asana.com/0/my-apps and choose Create new app.", "Enter an app name, select \"MCP app\" as the app type, and choose Create app.", "In the sidebar, open OAuth and add this redirect URL: {redirect_url}", "In the sidebar, open Manage distribution. Choose Specific workspaces and add each workspace that will use the app, or choose Any workspace. Save changes.", "Copy the app's client ID and client secret into the boxes below.", "If your organization blocks the app in Asana's app management, Asana asks you at sign-in to send your admin a request to unblock it."];
                };
            };
            readonly token: {
                readonly type: "secret";
                readonly label: "Personal access token";
                readonly permissions: "The same access through the API that the person who created the token has in Asana, in the workspaces they belong to. Actions appear in Asana as made by that person. The token is long-lived and works on the API only.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                    readonly help: "Create one in Asana's developer console at app.asana.com/0/my-apps and give it a description.";
                }];
            };
            readonly api_app: {
                readonly type: "oauth";
                readonly label: "Sign in with your Asana API app";
                readonly permissions: "Everything the signed-in person can see and do in Asana, through every endpoint of the API: the app is registered with Full permissions and asks for Asana's \"default\" scope. Requests are made on that person's behalf. The pass lasts one hour and is renewed for you. It works on the API only, not on the MCP server.";
                readonly authorization_url: "https://app.asana.com/-/oauth_authorize";
                readonly token_url: "https://app.asana.com/-/oauth_token";
                readonly scopes: readonly ["default"];
                readonly client: {
                    readonly setup: readonly ["Open Asana's developer console at app.asana.com/0/my-apps, choose Create new app and enter an app name. Where it asks for the app type, do not select \"MCP app\". A token from an MCP app works on the MCP server only.", "In the sidebar, open OAuth and add this redirect URL: {redirect_url}", "On the same OAuth page, under Permission scopes, turn on Full permissions. Asana refuses the sign-in (\"forbidden_scopes\") when the app is not registered for what is asked.", "In the sidebar, open Manage distribution. Choose Specific workspaces and add each workspace whose members will sign in, or choose Any workspace. Save changes.", "Copy the client ID and client secret from the OAuth page into the boxes below."];
                };
                readonly refresh: {
                    readonly default_lifetime_seconds: 3600;
                };
            };
            readonly hook_secret: {
                readonly type: "secret";
                readonly label: "Webhook secret (X-Hook-Secret)";
                readonly permissions: "Proves an event came from Asana. Grants no access to Asana.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "X-Hook-Secret";
                    readonly secret: true;
                    readonly help: "Asana sends this once, while the webhook is being created. It is captured for you.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://asana.com", "https://asana.com/brand", "https://asana.com/press", "https://asana.com/pricing", "https://status.asana.com", "https://developers.asana.com/docs/overview", "https://developers.asana.com/docs/change-log"];
            };
            readonly mcp: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://developers.asana.com/docs/integrating-with-asanas-mcp-server", "https://developers.asana.com/docs/using-asanas-mcp-server.md", "https://mcp.asana.com/.well-known/oauth-protected-resource/v2", "https://app.asana.com/.well-known/oauth-authorization-server", "https://app.asana.com/-/oauth_authorize", "https://developers.asana.com/docs/connecting-mcp-clients-to-asanas-v2-server.md"];
            };
            readonly api: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://developers.asana.com/docs/quick-start.md", "https://developers.asana.com/reference/rest-api-reference.md", "https://developers.asana.com/docs/personal-access-token"];
            };
            readonly credentials: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://developers.asana.com/docs/authentication.md", "https://developers.asana.com/docs/personal-access-token", "https://developers.asana.com/docs/share-your-app.md"];
            };
            readonly api_app: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://developers.asana.com/docs/oauth", "https://developers.asana.com/docs/oauth-scopes.md", "https://developers.asana.com/docs/share-your-app.md", "https://developers.asana.com/docs/integrating-with-asanas-mcp-server"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.asana.com/docs/webhooks-guide", "https://developers.asana.com/reference/createwebhook.md", "https://developers.asana.com/docs/oauth-scopes.md", "https://developers.asana.com/reference/events"];
            };
            readonly cli: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.asana.com/docs/asana-cli"];
            };
        };
    };
};
export default _default;
