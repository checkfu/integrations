export default {
    "format": 1,
    "id": "asana",
    "name": "Asana",
    "reference": {
        "domain": "asana.com",
        "categories": [
            "project-management"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.asana.com/v2/mcp",
                "registration": "preregistered",
                "accepts": [
                    {
                        "credential": "mcp_app"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/Asana/openapi/master/defs/asana_oas.yaml",
                "document_operations": [
                    "getTags"
                ],
                "base_url": "https://app.asana.com",
                "accepts": [
                    {
                        "credential": "token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    },
                    {
                        "credential": "api_app"
                    }
                ],
                "check": {
                    "request": "GET /api/1.0/users/me",
                    "account": "{data.name}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "hook_secret"
                    }
                ],
                "requires": "A token for the API (a personal access token, or an app sign-in that is allowed webhooks:write) whose user can reach the object to watch. Asana ties the webhook to that token: if the user loses access to the object the webhook stays but receives nothing, and if the token is deactivated or deleted Asana removes the webhook.",
                "setup": [
                    "Asana has no settings page for webhooks. One is created with a request to its API, POST https://app.asana.com/api/1.0/webhooks, which is the createWebhook tool among this connection's API tools.",
                    "In that request's data, set resource to the gid of the task, project or other object to watch, and set target to: {events_url}",
                    "For a team, portfolio, goal or workspace, also give filters, each naming a resource_type and an action. Asana requires filters on those.",
                    "While that request is still waiting, Asana posts an X-Hook-Secret header to the address above. It is kept as the signing secret and echoed back for you, and the request then answers 201 Created.",
                    "The 201 answer carries the same X-Hook-Secret. Asana recommends checking that it equals the one kept here, and deleting the webhook if it does not.",
                    "Use this address for one webhook only. Asana's handshake delivers a secret for each webhook it creates, one secret is kept per connection, and a later X-Hook-Secret is refused."
                ],
                "handshake": {
                    "when": {
                        "method": "POST",
                        "header": "X-Hook-Secret"
                    },
                    "capture": {
                        "value": "{header.X-Hook-Secret}",
                        "credential": "hook_secret",
                        "field": "secret"
                    },
                    "respond": {
                        "status": 200,
                        "headers": {
                            "X-Hook-Secret": "{header.X-Hook-Secret}"
                        }
                    }
                },
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-Hook-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "batch": "body.events",
                "event_type": "{event.resource.resource_type}.{event.action}"
            },
            "cli": [
                {
                    "name": "Asana CLI",
                    "command": "asana-cli",
                    "install": [
                        {
                            "manager": "npm",
                            "package": "@asana-api/cli",
                            "version": "1.0.1"
                        }
                    ],
                    "credential": "token",
                    "env": "ASANA_ACCESS_TOKEN",
                    "hosts": [
                        "app.asana.com"
                    ]
                }
            ]
        },
        "credentials": {
            "mcp_app": {
                "type": "oauth_discovered",
                "label": "Sign in with your Asana MCP app",
                "permissions": "Everything the signed-in person can already see and do in Asana, through any tool the MCP server offers now or adds later. Asana has no narrower permissions for MCP. Actions appear in Asana as made by that person. The token works on the MCP server only, not on the API.",
                "discover": "https://mcp.asana.com/v2/mcp",
                "client": {
                    "setup": [
                        "Open Asana's developer console at app.asana.com/0/my-apps and choose Create new app.",
                        "Enter an app name, select \"MCP app\" as the app type, and choose Create app.",
                        "In the sidebar, open OAuth and add this redirect URL: {redirect_url}",
                        "In the sidebar, open Manage distribution. Choose Specific workspaces and add each workspace that will use the app, or choose Any workspace. Save changes.",
                        "Copy the app's client ID and client secret into the boxes below.",
                        "If your organization blocks the app in Asana's app management, Asana asks you at sign-in to send your admin a request to unblock it."
                    ]
                }
            },
            "token": {
                "type": "secret",
                "label": "Personal access token",
                "permissions": "The same access through the API that the person who created the token has in Asana, in the workspaces they belong to. Actions appear in Asana as made by that person. The token is long-lived and works on the API only.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true,
                        "help": "Create one in Asana's developer console at app.asana.com/0/my-apps and give it a description."
                    }
                ]
            },
            "api_app": {
                "type": "oauth",
                "label": "Sign in with your Asana API app",
                "permissions": "Everything the signed-in person can see and do in Asana, through every endpoint of the API: the app is registered with Full permissions and asks for Asana's \"default\" scope. Requests are made on that person's behalf. The pass lasts one hour and is renewed for you. It works on the API only, not on the MCP server.",
                "authorization_url": "https://app.asana.com/-/oauth_authorize",
                "token_url": "https://app.asana.com/-/oauth_token",
                "scopes": [
                    "default"
                ],
                "client": {
                    "setup": [
                        "Open Asana's developer console at app.asana.com/0/my-apps, choose Create new app and enter an app name. Where it asks for the app type, do not select \"MCP app\". A token from an MCP app works on the MCP server only.",
                        "In the sidebar, open OAuth and add this redirect URL: {redirect_url}",
                        "On the same OAuth page, under Permission scopes, turn on Full permissions. Asana refuses the sign-in (\"forbidden_scopes\") when the app is not registered for what is asked.",
                        "In the sidebar, open Manage distribution. Choose Specific workspaces and add each workspace whose members will sign in, or choose Any workspace. Save changes.",
                        "Copy the client ID and client secret from the OAuth page into the boxes below."
                    ]
                },
                "refresh": {
                    "default_lifetime_seconds": 3600
                }
            },
            "hook_secret": {
                "type": "secret",
                "label": "Webhook secret (X-Hook-Secret)",
                "permissions": "Proves an event came from Asana. Grants no access to Asana.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "X-Hook-Secret",
                        "secret": true,
                        "help": "Asana sends this once, while the webhook is being created. It is captured for you."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://asana.com",
                    "https://asana.com/brand",
                    "https://asana.com/press",
                    "https://asana.com/pricing",
                    "https://status.asana.com",
                    "https://developers.asana.com/docs/overview",
                    "https://developers.asana.com/docs/change-log"
                ]
            },
            "mcp": {
                "read": "2026-11-28",
                "from": [
                    "https://developers.asana.com/docs/integrating-with-asanas-mcp-server",
                    "https://developers.asana.com/docs/using-asanas-mcp-server.md",
                    "https://mcp.asana.com/.well-known/oauth-protected-resource/v2",
                    "https://app.asana.com/.well-known/oauth-authorization-server",
                    "https://app.asana.com/-/oauth_authorize",
                    "https://developers.asana.com/docs/connecting-mcp-clients-to-asanas-v2-server.md"
                ]
            },
            "api": {
                "read": "2026-11-28",
                "from": [
                    "https://developers.asana.com/docs/quick-start.md",
                    "https://developers.asana.com/reference/rest-api-reference.md",
                    "https://developers.asana.com/docs/personal-access-token"
                ]
            },
            "credentials": {
                "read": "2026-11-28",
                "from": [
                    "https://developers.asana.com/docs/authentication.md",
                    "https://developers.asana.com/docs/personal-access-token",
                    "https://developers.asana.com/docs/share-your-app.md"
                ]
            },
            "api_app": {
                "read": "2026-11-28",
                "from": [
                    "https://developers.asana.com/docs/oauth",
                    "https://developers.asana.com/docs/oauth-scopes.md",
                    "https://developers.asana.com/docs/share-your-app.md",
                    "https://developers.asana.com/docs/integrating-with-asanas-mcp-server"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.asana.com/docs/webhooks-guide",
                    "https://developers.asana.com/reference/createwebhook.md",
                    "https://developers.asana.com/docs/oauth-scopes.md",
                    "https://developers.asana.com/reference/events"
                ]
            },
            "cli": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.asana.com/docs/asana-cli"
                ]
            }
        }
    }
};
