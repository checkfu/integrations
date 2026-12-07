export default {
    "format": 1,
    "id": "microsoft-to-do",
    "name": "Microsoft To Do",
    "reference": {
        "domain": "microsoft.com",
        "categories": [
            "productivity",
            "project-management"
        ],
        "credentials": {
            "entra_app": {
                "type": "oauth",
                "label": "Sign in with your Microsoft Entra app",
                "authorization_url": "https://login.microsoftonline.com/common/oauth2/v2.0/authorize",
                "token_url": "https://login.microsoftonline.com/common/oauth2/v2.0/token",
                "client_auth": "client_secret_post",
                "scopes": [
                    "Tasks.Read",
                    "offline_access"
                ],
                "permissions": "Read the signed-in person's tasks and task lists.",
                "client": {
                    "setup": [
                        "Register a web app that supports the Microsoft account types you want to connect.",
                        "Register this web redirect URI: {redirect_url}",
                        "Create a client secret and add the delegated Microsoft Graph Tasks.Read permission."
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://graph.microsoft.com/v1.0",
                "accepts": [
                    {
                        "credential": "entra_app",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "headers": {
                    "Accept": "application/json"
                },
                "check": {
                    "request": "GET /me/todo/lists"
                },
                "actions": [
                    {
                        "name": "list_task_lists",
                        "request": "GET /me/todo/lists",
                        "summary": "List the task lists available to the signed-in user."
                    },
                    {
                        "name": "list_tasks",
                        "request": "GET /me/todo/lists/{task_list_id}/tasks",
                        "summary": "List tasks in a selected list."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/graph/auth-v2-user"
                ],
                "quote": "https://login.microsoftonline.com/{tenant}/oauth2/v2.0/token"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/graph/api/todo-list-lists?view=graph-rest-1.0",
                    "https://learn.microsoft.com/en-us/graph/api/todotasklist-list-tasks?view=graph-rest-1.0"
                ],
                "quote": "Bearer {token}. Required."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/graph/api/subscription-post-subscriptions?view=graph-rest-1.0"
                ]
            },
            "poll": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/graph/api/todotasklist-delta?view=graph-rest-1.0"
                ]
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.graph_subscription",
                "detail": "Task change subscriptions need Tasks.ReadWrite and a separately qualified callback."
            },
            {
                "surface": "poll",
                "needs": "poll.graph_delta",
                "detail": "The task-list delta feed needs Tasks.ReadWrite and opaque cursor handling."
            }
        ]
    }
};
