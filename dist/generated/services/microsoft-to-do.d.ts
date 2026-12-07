declare const _default: {
    readonly format: 1;
    readonly id: "microsoft-to-do";
    readonly name: "Microsoft To Do";
    readonly reference: {
        readonly domain: "microsoft.com";
        readonly categories: readonly ["productivity", "project-management"];
        readonly credentials: {
            readonly entra_app: {
                readonly type: "oauth";
                readonly label: "Sign in with your Microsoft Entra app";
                readonly authorization_url: "https://login.microsoftonline.com/common/oauth2/v2.0/authorize";
                readonly token_url: "https://login.microsoftonline.com/common/oauth2/v2.0/token";
                readonly client_auth: "client_secret_post";
                readonly scopes: readonly ["Tasks.Read", "offline_access"];
                readonly permissions: "Read the signed-in person's tasks and task lists.";
                readonly client: {
                    readonly setup: readonly ["Register a web app that supports the Microsoft account types you want to connect.", "Register this web redirect URI: {redirect_url}", "Create a client secret and add the delegated Microsoft Graph Tasks.Read permission."];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://graph.microsoft.com/v1.0";
                readonly accepts: readonly [{
                    readonly credential: "entra_app";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly check: {
                    readonly request: "GET /me/todo/lists";
                };
                readonly actions: readonly [{
                    readonly name: "list_task_lists";
                    readonly request: "GET /me/todo/lists";
                    readonly summary: "List the task lists available to the signed-in user.";
                }, {
                    readonly name: "list_tasks";
                    readonly request: "GET /me/todo/lists/{task_list_id}/tasks";
                    readonly summary: "List tasks in a selected list.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/auth-v2-user"];
                readonly quote: "https://login.microsoftonline.com/{tenant}/oauth2/v2.0/token";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/api/todo-list-lists?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/todotasklist-list-tasks?view=graph-rest-1.0"];
                readonly quote: "Bearer {token}. Required.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/api/subscription-post-subscriptions?view=graph-rest-1.0"];
            };
            readonly poll: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/api/todotasklist-delta?view=graph-rest-1.0"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.graph_subscription";
            readonly detail: "Task change subscriptions need Tasks.ReadWrite and a separately qualified callback.";
        }, {
            readonly surface: "poll";
            readonly needs: "poll.graph_delta";
            readonly detail: "The task-list delta feed needs Tasks.ReadWrite and opaque cursor handling.";
        }];
    };
};
export default _default;
