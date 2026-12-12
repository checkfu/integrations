// Generated from catalog/services/onedrive.yaml by bun run generate.
import type { ServiceDefinition } from "../../definition.js"

export default {
  "format": 1,
  "id": "onedrive",
  "name": "Microsoft OneDrive",
  "reference": {
    "domain": "microsoft.com",
    "categories": [
      "storage"
    ],
    "surfaces": {
      "api": {
        "type": "actions",
        "base_url": "https://graph.microsoft.com",
        "accepts": [
          {
            "credential": "entra_app"
          }
        ],
        "check": {
          "request": "GET /v1.0/me",
          "account": "{userPrincipalName}"
        },
        "actions": [
          {
            "name": "list_root_children",
            "request": "GET /v1.0/me/drive/root/children",
            "summary": "List the files and folders in the root of the signed-in person's OneDrive (200 per page; follow @odata.nextLink)."
          },
          {
            "name": "list_children",
            "request": "GET /v1.0/me/drive/items/{item-id}/children",
            "summary": "List the children of a folder, given its item id. Only items with a folder or package facet have children."
          },
          {
            "name": "get_item",
            "request": "GET /v1.0/me/drive/items/{item-id}",
            "summary": "Get the metadata of a file or folder by item id."
          },
          {
            "name": "search",
            "request": "GET /v1.0/me/drive/root/search(q='{search-text}')",
            "summary": "Search the signed-in person's drive by file name, metadata or content."
          },
          {
            "name": "create_folder_in_root",
            "request": "POST /v1.0/me/drive/root/children",
            "request_media_type": "application/json",
            "response_media_type": "application/json",
            "success_status": 201,
            "examples": [
              {
                "source": "https://learn.microsoft.com/en-us/graph/api/driveitem-post-children?view=graph-rest-1.0",
                "input": {
                  "name": "New Folder",
                  "folder": {}
                },
                "request": {
                  "method": "POST",
                  "url": "https://graph.microsoft.com/v1.0/me/drive/root/children",
                  "headers": {
                    "Content-Type": "application/json"
                  },
                  "body": {
                    "name": "New Folder",
                    "folder": {}
                  }
                },
                "operation": {
                  "path": "/v1.0/me/drive/root/children",
                  "status": 201,
                  "media_type": "application/json"
                }
              }
            ],
            "summary": "Create a folder in the root of the drive. The body is a driveItem such as name, an empty folder object and @microsoft.graph.conflictBehavior.",
            "input": {
              "name": {
                "type": "string",
                "required": true,
                "description": "The name of the new folder."
              },
              "folder": {
                "type": "object",
                "required": true,
                "description": "An empty folder object, which makes the item a folder."
              },
              "@microsoft.graph.conflictBehavior": {
                "type": "string",
                "description": "What to do when an item with the same name exists."
              }
            }
          },
          {
            "name": "create_folder",
            "request": "POST /v1.0/me/drive/items/{parent-item-id}/children",
            "request_media_type": "application/json",
            "response_media_type": "application/json",
            "success_status": 201,
            "examples": [
              {
                "source": "https://learn.microsoft.com/en-us/graph/api/driveitem-post-children?view=graph-rest-1.0",
                "input": {
                  "parent-item-id": "parent-123",
                  "name": "Subfolder",
                  "folder": {}
                },
                "request": {
                  "method": "POST",
                  "url": "https://graph.microsoft.com/v1.0/me/drive/items/parent-123/children",
                  "headers": {
                    "Content-Type": "application/json"
                  },
                  "body": {
                    "name": "Subfolder",
                    "folder": {}
                  }
                },
                "operation": {
                  "path": "/v1.0/me/drive/items/{parent-item-id}/children",
                  "status": 201,
                  "media_type": "application/json"
                }
              }
            ],
            "summary": "Create a folder under a parent item. The body is a driveItem such as name, an empty folder object and @microsoft.graph.conflictBehavior.",
            "input": {
              "name": {
                "type": "string",
                "required": true,
                "description": "The name of the new folder."
              },
              "folder": {
                "type": "object",
                "required": true,
                "description": "An empty folder object, which makes the item a folder."
              },
              "@microsoft.graph.conflictBehavior": {
                "type": "string",
                "description": "What to do when an item with the same name exists."
              }
            }
          },
          {
            "name": "delete_item",
            "request": "DELETE /v1.0/me/drive/items/{item-id}",
            "success_status": 204,
            "examples": [
              {
                "source": "https://learn.microsoft.com/en-us/graph/api/driveitem-delete?view=graph-rest-1.0",
                "input": {
                  "item-id": "fixture-item"
                },
                "request": {
                  "method": "DELETE",
                  "url": "https://graph.microsoft.com/v1.0/me/drive/items/fixture-item"
                },
                "operation": {
                  "path": "/v1.0/me/drive/items/{item-id}",
                  "status": 204
                }
              }
            ],
            "summary": "Delete an item. It goes to the recycle bin; the answer is 204 with no body.",
            "input": {}
          },
          {
            "name": "create_sharing_link",
            "request": "POST /v1.0/me/drive/items/{item-id}/createLink",
            "request_media_type": "application/json",
            "response_media_type": "application/json",
            "success_status": 201,
            "examples": [
              {
                "source": "https://learn.microsoft.com/en-us/graph/api/driveitem-createlink?view=graph-rest-1.0",
                "input": {
                  "item-id": "fixture-item",
                  "type": "view",
                  "scope": "organization"
                },
                "request": {
                  "method": "POST",
                  "url": "https://graph.microsoft.com/v1.0/me/drive/items/fixture-item/createLink",
                  "headers": {
                    "Content-Type": "application/json"
                  },
                  "body": {
                    "type": "view",
                    "scope": "organization"
                  }
                },
                "operation": {
                  "path": "/v1.0/me/drive/items/{item-id}/createLink",
                  "status": 201,
                  "media_type": "application/json"
                }
              }
            ],
            "summary": "Create a sharing link. The body holds type (view, edit or embed) and optionally scope (anonymous, organization or users).",
            "input": {
              "type": {
                "type": "string",
                "required": true,
                "description": "The kind of link.",
                "enum": [
                  "view",
                  "edit",
                  "embed"
                ]
              },
              "scope": {
                "type": "string",
                "description": "Who the link works for.",
                "enum": [
                  "anonymous",
                  "organization",
                  "users"
                ]
              }
            }
          }
        ]
      },
      "events": {
        "accepts": [
          {
            "credential": "change_secret"
          }
        ],
        "requires": "The subscribing app needs Files.Read (personal OneDrive) or Files.Read.All (OneDrive for Business) for the folder. The endpoint must be HTTPS.",
        "setup": [
          "Create the subscription with POST https://graph.microsoft.com/v1.0/subscriptions, with resource me/drive/root (or drives/{drive-id}/root), changeType updated, and expirationDateTime no more than 42,300 minutes ahead.",
          "Set notificationUrl to: {events_url}",
          "Set clientState to a secret text of your choice, up to 128 characters, and enter the same text as the client state below.",
          "Subscribe to a folder, never to a single file. OneDrive for Business allows only the root folder; personal OneDrive allows the root or a subfolder.",
          "Microsoft Graph first sends a validation request carrying a validationToken query value; it is answered automatically with that token as plain text.",
          "A notification does not say what changed. Read the changes with Graph, for example the drive's delta request."
        ],
        "subscribe": {
          "credential": "entra_app",
          "request": "POST /v1.0/subscriptions",
          "body": {
            "changeType": "{types}",
            "notificationUrl": "{events_url}",
            "resource": "me/drive/root",
            "expirationDateTime": "{expires_at}",
            "clientState": "{secret}"
          },
          "types_as": "comma",
          "secret": {
            "generate": {
              "max_length": 128
            }
          },
          "id": "{id}",
          "expires_at": "{expirationDateTime}",
          "lasts_seconds": 2538000,
          "renew": {
            "request": "PATCH /v1.0/subscriptions/{subscription_id}",
            "response_id": "id",
            "body": {
              "expirationDateTime": "{expires_at}"
            }
          },
          "unsubscribe": "DELETE /v1.0/subscriptions/{subscription_id}",
          "response_callback_url": "notificationUrl",
          "response_events": "changeType",
          "response_events_format": "comma",
          "response_example": {
            "source": "https://learn.microsoft.com/en-us/graph/api/subscription-post-subscriptions?view=graph-rest-1.0",
            "request_url": "https://example.com/webhooks",
            "request_events": [
              "updated"
            ],
            "cleanup_request": {
              "method": "DELETE",
              "url": "https://graph.microsoft.com/v1.0/subscriptions/7f105c7d-2dc5-4530-97cd-4e7ae6534c07"
            },
            "cleanup_response": {
              "source": "https://learn.microsoft.com/en-us/graph/api/subscription-delete?view=graph-rest-1.0",
              "status": 204
            },
            "request": {
              "method": "POST",
              "url": "https://graph.microsoft.com/v1.0/subscriptions",
              "at": "2026-12-07T12:00:00.000Z",
              "secret": "fixture-client-state",
              "body": {
                "changeType": "updated",
                "notificationUrl": "https://example.com/webhooks",
                "resource": "me/drive/root",
                "expirationDateTime": "2027-01-05T21:00:00.000Z",
                "clientState": "fixture-client-state"
              }
            },
            "renewal": {
              "source": "https://learn.microsoft.com/en-us/graph/api/subscription-update?view=graph-rest-1.0",
              "at": "2026-12-07T17:00:00.000Z",
              "request": {
                "method": "PATCH",
                "url": "https://graph.microsoft.com/v1.0/subscriptions/7f105c7d-2dc5-4530-97cd-4e7ae6534c07",
                "body": {
                  "expirationDateTime": "2027-01-06T02:00:00.000Z"
                }
              },
              "body": {
                "id": "7f105c7d-2dc5-4530-97cd-4e7ae6534c07",
                "expirationDateTime": "2026-12-12T10:00:00.9825275+00:00"
              },
              "expires_at": "2026-12-12T10:00:00.982Z"
            },
            "body": {
              "id": "7f105c7d-2dc5-4530-97cd-4e7ae6534c07",
              "resource": "me/drive/root",
              "changeType": "updated",
              "notificationUrl": "https://example.com/webhooks",
              "expirationDateTime": "2026-12-07T17:30:00.9825275+00:00"
            }
          }
        },
        "handshake": {
          "when": {
            "query": "validationToken"
          },
          "respond": {
            "status": 200,
            "headers": {
              "Content-Type": "text/plain"
            },
            "body": "{query.validationToken}"
          }
        },
        "verify": {
          "type": "token",
          "body_field": "value.0.clientState"
        },
        "batch": "body.value",
        "event_type": "{event.changeType}",
        "event_id": "{event.id}",
        "types": [
          {
            "type": "updated",
            "summary": "Something changed in the subscribed folder or in any item in its hierarchy."
          }
        ]
      }
    },
    "credentials": {
      "entra_app": {
        "type": "oauth",
        "label": "Sign in with your own Microsoft Entra app",
        "permissions": "As the person who signs in, through Microsoft Graph: list, read and search the files and folders in their OneDrive, create folders, delete items (Microsoft says deleted items go to the recycle bin), and create sharing links. It asks for Files.ReadWrite, User.Read and offline_access (to keep the connection without signing in again). It does not reach SharePoint sites the person has no OneDrive access to through these scopes.",
        "authorization_url": "https://login.microsoftonline.com/common/oauth2/v2.0/authorize",
        "token_url": "https://login.microsoftonline.com/common/oauth2/v2.0/token",
        "client_auth": "client_secret_post",
        "scopes": [
          "Files.ReadWrite",
          "User.Read",
          "offline_access"
        ],
        "client": {
          "setup": [
            "In the Microsoft Entra admin center, open Entra ID, then App registrations, and choose New registration.",
            "Enter a name, choose the supported account types (for personal OneDrive accounts, include personal Microsoft accounts), and select Register.",
            "Copy the Application (client) ID from the Overview page into the box below.",
            "Under Authentication, add a Web redirect URI: {redirect_url}",
            "Under Certificates and secrets, create a client secret and copy its value into the box below.",
            "Under API permissions, add the delegated Microsoft Graph permissions Files.ReadWrite and User.Read. Work or school accounts that use admin-restricted permissions need an administrator's consent."
          ]
        }
      },
      "change_secret": {
        "type": "secret",
        "label": "Change notification client state",
        "permissions": "Proves a change notification came from Microsoft Graph. Grants no access to OneDrive.",
        "fields": [
          {
            "id": "token",
            "label": "Client state",
            "secret": true,
            "help": "A secret text of up to 128 characters that you choose and send as clientState when you create the subscription."
          }
        ]
      }
    },
    "sources": {
      "client_auth": {
        "read": "2026-12-12",
        "from": [
          "https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow"
        ]
      },
      "brand": {
        "read": "2026-11-29",
        "from": [
          "https://www.microsoft.com/en-us/microsoft-365/onedrive/online-cloud-storage",
          "https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks",
          "https://learn.microsoft.com/en-us/onedrive/"
        ]
      },
      "credentials": {
        "read": "2026-11-29",
        "from": [
          "https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow",
          "https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app",
          "https://learn.microsoft.com/en-us/graph/api/driveitem-list-children?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/driveitem-post-children?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/user-get?view=graph-rest-1.0"
        ]
      },
      "mcp": {
        "read": "2026-11-29",
        "from": [
          "https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-onedrive-tools"
        ]
      },
      "api": {
        "read": "2026-11-29",
        "from": [
          "https://learn.microsoft.com/en-us/graph/api/driveitem-list-children?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/driveitem-get?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/driveitem-search?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/driveitem-post-children?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/driveitem-delete?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/driveitem-createlink?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/driveitem-put-content?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/user-get?view=graph-rest-1.0"
        ]
      },
      "events": {
        "read": "2026-12-08",
        "from": [
          "https://learn.microsoft.com/en-us/graph/change-notifications-delivery-webhooks",
          "https://learn.microsoft.com/en-us/graph/api/subscription-post-subscriptions?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/resources/subscription?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/subscription-update?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/subscription-delete?view=graph-rest-1.0"
        ]
      }
    },
    "gaps": [
      {
        "surface": "events",
        "needs": "events.onedrive_owner_subscription_lifecycle",
        "detail": "Verify callback validation, credential scope, subscription creation, actual renewal expiry, accepted delivery, and removal on the selected tenant resource."
      }
    ]
  }
} as const satisfies ServiceDefinition
