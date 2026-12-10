declare const _default: {
    readonly format: 1;
    readonly id: "clickup";
    readonly name: "ClickUp";
    readonly reference: {
        readonly domain: "clickup.com";
        readonly categories: readonly ["project-management"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.clickup.com/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://developer.clickup.com/openapi/clickup-api-v2-reference.json";
                readonly document_operations: readonly ["GetAuthorizedUser"];
                readonly base_url: "https://api.clickup.com";
                readonly accepts: readonly [{
                    readonly credential: "token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "{token}";
                    };
                }, {
                    readonly credential: "api_app";
                }];
                readonly check: {
                    readonly request: "GET /api/v2/user";
                    readonly account: "{user.username}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly requires: "Access to the Workspace. ClickUp ties a webhook to the user who creates it: if that user is disabled, the webhook stops triggering.";
                readonly setup: readonly ["ClickUp has no settings page for webhooks. One is created with a request to its API, POST https://api.clickup.com/api/v2/team/{team_id}/webhook, which is the CreateWebhook tool among this connection's API tools.", "In that request, set endpoint to: {events_url}", "Set events to the event names to receive, or to * for all of them. To watch one place only, give one of space_id, folder_id, list_id or task_id.", "The answer carries the webhook's secret as webhook.secret. Copy it into the webhook secret box."];
                readonly subscribe: {
                    readonly credential: "token";
                    readonly request: "POST /api/v2/team/{team_id}/webhook";
                    readonly inputs: readonly [{
                        readonly id: "team_id";
                        readonly label: "Workspace ID";
                        readonly help: "The Workspace the webhook is made in (a team in the API).";
                    }];
                    readonly body: {
                        readonly endpoint: "{events_url}";
                        readonly events: "{types}";
                    };
                    readonly secret: {
                        readonly from_response: "{webhook.secret}";
                    };
                    readonly id: "{id}";
                    readonly unsubscribe: "DELETE /api/v2/webhook/{subscription_id}";
                    readonly response_callback_url: "webhook.endpoint";
                    readonly response_events: "webhook.events";
                    readonly response_example: {
                        readonly source: "https://developer.clickup.com/openapi/clickup-api-v2-reference.json";
                        readonly request_url: "https://yourdomain.com/webhook";
                        readonly request_events: readonly ["taskCreated"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.clickup.com/api/v2/team/123/webhook";
                            readonly inputs: {
                                readonly team_id: "123";
                            };
                            readonly body: {
                                readonly endpoint: "https://yourdomain.com/webhook";
                                readonly events: readonly ["taskCreated"];
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.clickup.com/api/v2/webhook/4b67ac88-e506-4a29-9d42-26e504e3435e";
                        };
                        readonly body: {
                            readonly id: "4b67ac88-e506-4a29-9d42-26e504e3435e";
                            readonly webhook: {
                                readonly id: "4b67ac88-e506-4a29-9d42-26e504e3435e";
                                readonly endpoint: "https://yourdomain.com/webhook";
                                readonly events: readonly ["taskCreated"];
                                readonly secret: "fixture-signing-secret";
                            };
                        };
                    };
                };
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{body.event}";
                readonly types: readonly [{
                    readonly type: "taskCreated";
                    readonly summary: "Triggered when a new task is created.";
                }, {
                    readonly type: "taskUpdated";
                    readonly summary: "Triggered when a task is updated. Adding an attachment to a task won't trigger the taskUpdated webhook, but uploading an attachment to a task comment will.";
                }, {
                    readonly type: "taskDeleted";
                    readonly summary: "Triggered when a task is deleted.";
                }, {
                    readonly type: "taskPriorityUpdated";
                    readonly summary: "Triggered when a task's priority is updated.";
                }, {
                    readonly type: "taskStatusUpdated";
                    readonly summary: "Triggered when a task's status is updated.";
                }, {
                    readonly type: "taskAssigneeUpdated";
                    readonly summary: "Triggered when an assignee is added or removed from a task.";
                }, {
                    readonly type: "taskDueDateUpdated";
                    readonly summary: "Triggered when a task's due date is updated.";
                }, {
                    readonly type: "taskTagUpdated";
                    readonly summary: "Triggered when a tag is added or removed from a task.";
                }, {
                    readonly type: "taskMoved";
                    readonly summary: "Triggered when a task is moved to a new List.";
                }, {
                    readonly type: "taskCommentPosted";
                    readonly summary: "Triggered when a comment is added to a task.";
                }, {
                    readonly type: "taskCommentUpdated";
                    readonly summary: "Triggered when an existing comment on a task is updated.";
                }, {
                    readonly type: "taskTimeEstimateUpdated";
                    readonly summary: "Triggered when a task's time estimate is added or updated.";
                }, {
                    readonly type: "taskTimeTrackedUpdated";
                    readonly summary: "Triggered when time tracked on a task is added, updated, or deleted.";
                }, {
                    readonly type: "listCreated";
                    readonly summary: "Triggered when a new List is created.";
                }, {
                    readonly type: "listUpdated";
                    readonly summary: "Triggered when an existing List is updated.";
                }, {
                    readonly type: "listDeleted";
                    readonly summary: "Triggered when a List is deleted.";
                }, {
                    readonly type: "folderCreated";
                    readonly summary: "Triggered when a new Folder is created.";
                }, {
                    readonly type: "folderUpdated";
                    readonly summary: "Triggered when an existing Folder is updated.";
                }, {
                    readonly type: "folderDeleted";
                    readonly summary: "Triggered when a Folder is deleted.";
                }, {
                    readonly type: "spaceCreated";
                    readonly summary: "Triggered when a new Space is created.";
                }, {
                    readonly type: "spaceUpdated";
                    readonly summary: "Triggered when an existing Space is updated.";
                }, {
                    readonly type: "spaceDeleted";
                    readonly summary: "Triggered when a Space is deleted.";
                }, {
                    readonly type: "goalCreated";
                    readonly summary: "Triggered when a new Goal is created.";
                }, {
                    readonly type: "goalUpdated";
                    readonly summary: "Triggered when an existing Goal is updated.";
                }, {
                    readonly type: "goalDeleted";
                    readonly summary: "Triggered when a Goal is deleted.";
                }, {
                    readonly type: "keyResultCreated";
                    readonly summary: "Triggered when a new Target is created.";
                }, {
                    readonly type: "keyResultUpdated";
                    readonly summary: "Triggered when an existing Target is updated.";
                }, {
                    readonly type: "keyResultDeleted";
                    readonly summary: "Triggered when a Target is deleted.";
                }];
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with ClickUp";
                readonly permissions: "What the signed-in person can already do in ClickUp, in the Workspaces they choose to authorize at sign-in, through any tool the MCP server offers. This sign-in works on the MCP server only.";
                readonly discover: "https://mcp.clickup.com/mcp";
                readonly registration: "dynamic";
            };
            readonly token: {
                readonly type: "secret";
                readonly label: "Personal API token";
                readonly permissions: "The same access through the API that the person who generated the token has in ClickUp. The token never expires until it is regenerated. It works on the API only.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal API token";
                    readonly secret: true;
                    readonly placeholder: "pk_xxxxxxxx";
                    readonly pattern: "^pk_";
                    readonly help: "Generate one in ClickUp under Settings, Apps, API Token. It begins with pk_. To create webhooks through the API the person needs access to the Workspace and the location watched.";
                }];
            };
            readonly api_app: {
                readonly type: "oauth";
                readonly label: "Sign in with your ClickUp app";
                readonly permissions: "The same access through the API that the signed-in person has, in the Workspaces they authorize. ClickUp documents no scopes. The access token currently does not expire. This sign-in works on the API only.";
                readonly authorization_url: "https://app.clickup.com/api";
                readonly token_url: "https://api.clickup.com/api/v2/oauth/token";
                readonly scopes: readonly [];
                readonly client: {
                    readonly setup: readonly ["Only a Workspace owner or admin can create an app. Click your avatar, choose Settings, then Apps in the sidebar.", "Choose Create new app and enter an app name.", "Add this redirect URL: {redirect_url}", "Copy the app's client ID and client secret into the boxes below."];
                };
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Webhook secret";
                readonly permissions: "Proves an event came from ClickUp. Grants no access to ClickUp.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook secret";
                    readonly secret: true;
                    readonly help: "ClickUp returns it as webhook.secret when the webhook is created. It is captured for you when the webhook is created through the API.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://clickup.com/", "https://clickup.com/brand"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.clickup.com/docs/connect-an-ai-assistant-to-clickups-mcp-server-1", "https://mcp.clickup.com/.well-known/oauth-protected-resource", "https://mcp.clickup.com/.well-known/oauth-authorization-server"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.clickup.com/docs/open-api-spec.md", "https://developer.clickup.com/openapi/clickup-api-v2-reference.json", "https://developer.clickup.com/docs/authentication"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.clickup.com/docs/authentication"];
            };
            readonly api_app: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.clickup.com/docs/authentication"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.clickup.com/docs/webhooks", "https://developer.clickup.com/docs/webhooksignature", "https://developer.clickup.com/reference/createwebhook", "https://developer.clickup.com/reference/createwebhook.md", "https://developer.clickup.com/reference/deletewebhook", "https://developer.clickup.com/reference/deletewebhook.md"];
            };
        };
    };
};
export default _default;
