export default {
    "format": 1,
    "id": "figma",
    "name": "Figma",
    "reference": {
        "domain": "figma.com",
        "categories": [
            "design"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://{version.mcp}/mcp",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/figma/rest-api-spec/refs/heads/main/openapi/openapi.yaml",
                "document_operations": [
                    "getMe"
                ],
                "base_url": "https://{version.api}",
                "accepts": [
                    {
                        "credential": "token",
                        "send": {
                            "header": "X-Figma-Token",
                            "value": "{token}"
                        }
                    },
                    {
                        "credential": "oauth_app"
                    }
                ],
                "check": {
                    "request": "GET /v1/me",
                    "account": "{handle}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_passcode"
                    }
                ],
                "requires": "A personal access token or OAuth sign-in with the webhooks:write scope, held by someone Figma lets create a webhook where the events come from: a team admin for a team, or anyone with Can edit permission on the folder or file. Figma allows 20 webhooks for each team, 5 for each folder and 3 for each file.",
                "setup": [
                    "Choose a passcode of up to 100 characters and enter it in the box below.",
                    "Figma has no interface for webhooks. Create one through its API: send POST https://api.figma.com/v2/webhooks with a JSON body, using a personal access token or OAuth sign-in that has the webhooks:write scope.",
                    "In the body set event_type to one of FILE_UPDATE, FILE_DELETE, FILE_VERSION_UPDATE, LIBRARY_PUBLISH, FILE_COMMENT or DEV_MODE_STATUS_UPDATE; context to team, project (Figma's word here for a folder) or file; context_id to the id of that team, folder or file; and passcode to the passcode you chose.",
                    "Set endpoint in the same body to: {events_url}",
                    "A webhook triggers on one event type, so create one for each type you want. A FILE_UPDATE webhook also receives FILE_DELETE.",
                    "Figma sends a PING to the address as soon as a webhook is created. If nothing arrives, the webhook requests operation (GET /v2/webhooks/:webhook_id/requests) lists the deliveries of the last week and the answers they got."
                ],
                "subscribe": {
                    "credential": "token",
                    "request": "POST /v2/webhooks",
                    "types_as": "single",
                    "require_events": true,
                    "inputs": [
                        {
                            "id": "context",
                            "label": "Where the webhook is attached",
                            "help": "One of team, project (Figma's word for a folder) or file.",
                            "placeholder": "team",
                            "pattern": "^(team|project|file)$"
                        },
                        {
                            "id": "context_id",
                            "label": "Id of that team, folder or file"
                        }
                    ],
                    "secret": {
                        "generate": {
                            "max_length": 100
                        }
                    },
                    "body": {
                        "context": "{context}",
                        "context_id": "{context_id}",
                        "endpoint": "{events_url}",
                        "event_type": "{types}",
                        "passcode": "{secret}",
                        "status": "PAUSED"
                    },
                    "id": "{id}",
                    "response_callback_url": "endpoint",
                    "response_events": "event_type",
                    "response_events_format": "single",
                    "activate": {
                        "request": "PUT /v2/webhooks/{subscription_id}",
                        "body": {
                            "status": "ACTIVE"
                        },
                        "create_expect": {
                            "status": "PAUSED"
                        },
                        "expect": {
                            "status": "ACTIVE"
                        },
                        "response_id": "id",
                        "response_callback_url": "endpoint"
                    },
                    "unsubscribe": "DELETE /v2/webhooks/{subscription_id}",
                    "unsubscribe_response_id": "id",
                    "response_example": {
                        "source": "https://raw.githubusercontent.com/figma/rest-api-spec/refs/heads/main/openapi/openapi.yaml",
                        "request_url": "https://example.com/incoming",
                        "request_events": [
                            "FILE_UPDATE"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.figma.com/v2/webhooks",
                            "settings": {
                                "version": "common"
                            },
                            "inputs": {
                                "context": "file",
                                "context_id": "file-fixture"
                            },
                            "secret": "fixture-passcode",
                            "body": {
                                "context": "file",
                                "context_id": "file-fixture",
                                "endpoint": "https://example.com/incoming",
                                "event_type": "FILE_UPDATE",
                                "passcode": "fixture-passcode",
                                "status": "PAUSED"
                            }
                        },
                        "activation": {
                            "source": "https://developers.figma.com/docs/rest-api/webhooks-endpoints/#put-webhook",
                            "request": {
                                "method": "PUT",
                                "url": "https://api.figma.com/v2/webhooks/22",
                                "body": {
                                    "status": "ACTIVE"
                                }
                            },
                            "body": {
                                "id": "22",
                                "status": "ACTIVE",
                                "endpoint": "https://example.com/incoming"
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.figma.com/v2/webhooks/22"
                        },
                        "cleanup_response": {
                            "source": "https://developers.figma.com/docs/rest-api/webhooks-endpoints/#delete-webhook",
                            "status": 200,
                            "body": {
                                "id": "22"
                            }
                        },
                        "body": {
                            "id": "22",
                            "event_type": "FILE_UPDATE",
                            "context": "FILE",
                            "context_id": "file-fixture",
                            "team_id": "",
                            "plan_api_id": "organization-fixture",
                            "status": "PAUSED",
                            "client_id": null,
                            "passcode": "fixture-passcode",
                            "endpoint": "https://example.com/incoming",
                            "description": null
                        }
                    }
                },
                "verify": {
                    "type": "token",
                    "body_field": "passcode"
                },
                "event_type": "{body.event_type}",
                "ignore_types": [
                    "PING"
                ],
                "types": [
                    {
                        "type": "FILE_UPDATE",
                        "summary": "Triggers within 30 minutes of editing inactivity in a file."
                    },
                    {
                        "type": "FILE_DELETE",
                        "summary": "Triggers whenever a file has been deleted. A FILE_UPDATE webhook receives it too. It does not trigger on all files within a folder, if the folder is deleted."
                    },
                    {
                        "type": "FILE_VERSION_UPDATE",
                        "summary": "Triggers whenever a user creates a named version in the version history of a file."
                    },
                    {
                        "type": "LIBRARY_PUBLISH",
                        "summary": "Triggers whenever a library file is published. One publication may arrive as several events, one for each type of published library asset."
                    },
                    {
                        "type": "FILE_COMMENT",
                        "summary": "Triggers whenever a user comments on a file."
                    },
                    {
                        "type": "DEV_MODE_STATUS_UPDATE",
                        "summary": "Triggers whenever the Dev Mode status changes for a layer in a file."
                    }
                ]
            },
            "cli": [
                {
                    "name": "Figma Code Connect CLI",
                    "command": "figma",
                    "install": [
                        {
                            "manager": "npm",
                            "package": "@figma/code-connect",
                            "version": "2.1.1"
                        }
                    ],
                    "credential": "token",
                    "env": "FIGMA_ACCESS_TOKEN",
                    "hosts": [
                        "api.figma.com"
                    ]
                }
            ]
        },
        "settings": [
            {
                "id": "version",
                "label": "Version",
                "choices": [
                    {
                        "value": "common",
                        "label": "Figma",
                        "hosts": {
                            "api": "api.figma.com",
                            "mcp": "mcp.figma.com"
                        }
                    },
                    {
                        "value": "government",
                        "label": "Figma for Government",
                        "hosts": {
                            "api": "api.figma-gov.com",
                            "mcp": "mcp.figma-gov.com"
                        }
                    }
                ]
            }
        ],
        "gaps": [
            {
                "surface": "settings",
                "needs": "settings.choices",
                "detail": "Figma for Government gives no sign-in page address for an OAuth app, only the API and MCP addresses, so with that version chosen the own-app sign-in still sends people to www.figma.com/oauth. The event setup steps and the Code Connect command-line tool also still name api.figma.com."
            },
            {
                "surface": "events",
                "needs": "webhook.activation_delivery",
                "detail": "Managed delivery needs the vendor PING and retry contract and a credential-scoped test of activating a paused registration."
            }
        ],
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Figma",
                "permissions": "The Figma files the signed-in person can already open, read and, where their seat and file access allow, changed through the MCP tools. This sign-in works on the MCP server only, not on the API. Figma says only clients listed in its MCP catalog can connect to the server, so Figma may refuse this sign-in for a client it has not listed.",
                "discover": "https://{version.mcp}/mcp",
                "client": {
                    "setup": [
                        "Figma's MCP server accepts only apps listed in the Figma MCP catalog. Enter the client ID of an app Figma has listed."
                    ]
                }
            },
            "token": {
                "type": "secret",
                "label": "Personal access token",
                "permissions": "Access to Figma through the API as the person who generated the token, limited to the scopes chosen when it was created. Scopes never add to what that person can open in Figma. This token works on the API only.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true,
                        "help": "In Figma, open Settings from the account menu in the file browser, select the Security tab and choose Generate new token under Personal access tokens. Set the expiration and scopes, and include current_user:read so the connection can be checked. Figma shows the token once."
                    }
                ]
            },
            "oauth_app": {
                "type": "oauth",
                "label": "Sign in with your own Figma OAuth app",
                "permissions": "Access to Figma through the API as the person who signs in: reading files, their metadata, versions, comments, dev resources, published components and styles, folders and webhooks, and writing comments, reactions, dev resources and webhooks. Scopes never add to what that person can open in Figma. A draft app signs in only its creator and the plan's admins, and a private app only people in the team or organization it belongs to. This sign-in works on the API only.",
                "authorization_url": "https://www.figma.com/oauth",
                "token_url": "https://{version.api}/v1/oauth/token",
                "refresh": {
                    "url": "https://{version.api}/v1/oauth/refresh"
                },
                "client_auth": "client_secret_basic",
                "scopes": [
                    "current_user:read",
                    "file_comments:read",
                    "file_comments:write",
                    "file_content:read",
                    "file_dev_resources:read",
                    "file_dev_resources:write",
                    "file_metadata:read",
                    "file_versions:read",
                    "folder_metadata:read",
                    "folders:read",
                    "library_assets:read",
                    "library_content:read",
                    "team_library_content:read",
                    "webhooks:read",
                    "webhooks:write"
                ],
                "client": {
                    "setup": [
                        "Go to figma.com/developers/apps and click Create a new app. Enter a name, select the team or organization the app belongs to, and click Create.",
                        "Copy the Client ID and Client Secret into the boxes below. Figma shows the secret only this once.",
                        "In the app's configuration, on the OAuth credentials page, click Add a redirect URL and add: {redirect_url}",
                        "On the OAuth scopes page, select: current_user:read, file_comments:read, file_comments:write, file_content:read, file_dev_resources:read, file_dev_resources:write, file_metadata:read, file_versions:read, folder_metadata:read, folders:read, library_assets:read, library_content:read, team_library_content:read, webhooks:read and webhooks:write.",
                        "On the Publish page keep the app private, which is the default. Figma says the operations that need folders:read cannot be used with public apps, and it reviews a public app before it can sign anyone in.",
                        "Add the logo and description Figma asks for, review the scopes, and click Publish. Until then the app is a draft, and only you and your plan's admins can sign in with it."
                    ]
                }
            },
            "webhook_passcode": {
                "type": "secret",
                "label": "Webhook passcode",
                "permissions": "Shows that an event came from a Figma webhook created with this passcode. Grants no access to Figma. Figma does not sign its deliveries: it sends the passcode itself inside every one, so anyone who learns the passcode can send events that are accepted.",
                "fields": [
                    {
                        "id": "passcode",
                        "label": "Webhook passcode",
                        "secret": true,
                        "help": "Any long random text of up to 100 characters, chosen by you. Give the same value as the passcode when you create the webhook. Figma never shows it again: reading a webhook back through the API returns an empty passcode."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.figma.com/",
                    "https://www.figma.com/using-the-figma-brand/"
                ]
            },
            "mcp": {
                "read": "2026-11-28",
                "from": [
                    "https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/",
                    "https://developers.figma.com/docs/rest-api/scopes/",
                    "https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://raw.githubusercontent.com/figma/rest-api-spec/refs/heads/main/openapi/openapi.yaml",
                    "https://developers.figma.com/docs/rest-api/",
                    "https://developers.figma.com/docs/rest-api/personal-access-tokens/",
                    "https://developers.figma.com/docs/rest-api/oauth-apps/",
                    "https://developers.figma.com/docs/rest-api/users-endpoints/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.figma.com/docs/rest-api/personal-access-tokens/",
                    "https://developers.figma.com/docs/rest-api/authentication/",
                    "https://developers.figma.com/docs/rest-api/scopes/",
                    "https://developers.figma.com/docs/rest-api/oauth-apps/",
                    "https://developers.figma.com/docs/rest-api/folders-endpoints/"
                ]
            },
            "events": {
                "read": "2026-12-09",
                "from": [
                    "https://developers.figma.com/docs/rest-api/webhooks-security/",
                    "https://developers.figma.com/docs/rest-api/webhooks-events/",
                    "https://developers.figma.com/docs/rest-api/webhooks/",
                    "https://developers.figma.com/docs/rest-api/webhooks-endpoints/",
                    "https://developers.figma.com/docs/rest-api/webhooks-types/",
                    "https://raw.githubusercontent.com/figma/rest-api-spec/refs/heads/main/openapi/openapi.yaml"
                ]
            },
            "settings": {
                "read": "2026-11-30",
                "from": [
                    "https://help.figma.com/hc/en-us/articles/22932461365015-Figma-for-Government",
                    "https://developers.figma.com/docs/rest-api/",
                    "https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/"
                ]
            },
            "cli": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.figma.com/docs/code-connect/quickstart-guide/"
                ]
            }
        }
    }
};
