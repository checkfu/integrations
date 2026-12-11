// Generated from catalog/services/sanity.yaml by bun run generate.
import type { ServiceDefinition } from "../../definition.js"

export default {
  "format": 1,
  "id": "sanity",
  "name": "Sanity",
  "reference": {
    "domain": "sanity.io",
    "categories": [
      "cms"
    ],
    "surfaces": {
      "mcp": {
        "url": "https://mcp.sanity.io",
        "registration": "dynamic",
        "accepts": [
          {
            "credential": "sign_in"
          },
          {
            "credential": "token",
            "send": {
              "header": "Authorization",
              "value": "Bearer {token}"
            }
          }
        ]
      },
      "api": {
        "type": "actions",
        "base_url": "https://{settings.project_id}.api.sanity.io",
        "accepts": [
          {
            "credential": "token",
            "send": {
              "header": "Authorization",
              "value": "Bearer {token}"
            }
          }
        ],
        "check": {
          "request": "GET /v2025-02-19/hooks/projects/{project_id}"
        },
        "actions": [
          {
            "name": "list_webhooks",
            "request": "GET /v2025-02-19/hooks/projects/{project_id}",
            "examples": [
              {
                "settings": {
                  "project_id": "abc123xy"
                },
                "input": {},
                "request": {
                  "method": "GET",
                  "url": "https://abc123xy.api.sanity.io/v2025-02-19/hooks/projects/abc123xy"
                }
              }
            ],
            "summary": "List all webhooks of the project."
          },
          {
            "name": "create_webhook",
            "request": "POST /v2025-02-19/hooks/projects/{project_id}",
            "request_media_type": "application/json",
            "response_media_type": "application/json",
            "success_status": 200,
            "examples": [
              {
                "source": "https://www.sanity.io/docs/http-reference/webhooks",
                "settings": {
                  "project_id": "abc123xy"
                },
                "input": {
                  "name": "Docs hook",
                  "url": "https://example.test/webhooks/sanity",
                  "dataset": "production"
                },
                "request": {
                  "method": "POST",
                  "url": "https://abc123xy.api.sanity.io/v2025-02-19/hooks/projects/abc123xy",
                  "headers": {
                    "Content-Type": "application/json"
                  },
                  "body": {
                    "name": "Docs hook",
                    "url": "https://example.test/webhooks/sanity",
                    "dataset": "production"
                  }
                },
                "operation": {
                  "path": "/v2025-02-19/hooks/projects/abc123xy",
                  "status": 200,
                  "media_type": "application/json"
                }
              }
            ],
            "summary": "Create a webhook. A document webhook takes type, name, url, dataset, apiVersion, rule.on (create, update, delete), and optionally description, rule.filter, rule.projection, httpMethod, includeDrafts, includeAllVersions, headers, secret.",
            "input": {
              "type": {
                "type": "string",
                "description": "Must be 'document' for a document webhook; for a transaction webhook set it to 'transaction' or omit it."
              },
              "name": {
                "type": "string",
                "required": true,
                "description": "Name of the webhook."
              },
              "url": {
                "type": "string",
                "required": true,
                "description": "The endpoint that receives the request. It must start with http:// or https:// and must not resolve to a private address."
              },
              "dataset": {
                "type": "string",
                "required": true,
                "description": "A dataset name, or * for all datasets in the project."
              },
              "description": {
                "type": "string",
                "description": "Helpful context for the webhook."
              },
              "rule": {
                "type": "object",
                "description": "When the webhook fires: on (required array of create, update, delete), filter (a GROQ filter that determines which document changes trigger it), projection (a GROQ projection that defines the request payload; if empty, the whole changed document is sent)."
              },
              "apiVersion": {
                "type": "string",
                "description": "The API version for the GROQ filter and projection, in vYYYY-MM-DD or vX format; required for a document webhook."
              },
              "httpMethod": {
                "type": "string",
                "description": "The HTTP method of the delivery; defaults to POST."
              },
              "includeDrafts": {
                "type": "boolean",
                "description": "Triggers on draft document changes; defaults to false."
              },
              "includeAllVersions": {
                "type": "boolean",
                "description": "Triggers on version document changes; defaults to false."
              },
              "headers": {
                "type": "object",
                "description": "Extra HTTP headers to send, with a 2 kB total limit."
              },
              "secret": {
                "type": "string",
                "description": "Hashed and included in request headers so receivers can verify the origin."
              },
              "isDisabledByUser": {
                "type": "boolean",
                "description": "Disables the webhook so it won't trigger."
              }
            }
          },
          {
            "name": "get_webhook",
            "request": "GET /v2025-02-19/hooks/projects/{project_id}/{id}",
            "examples": [
              {
                "settings": {
                  "project_id": "abc123xy"
                },
                "input": {
                  "id": "hook-example-123"
                },
                "request": {
                  "method": "GET",
                  "url": "https://abc123xy.api.sanity.io/v2025-02-19/hooks/projects/abc123xy/hook-example-123"
                }
              }
            ],
            "summary": "Get one webhook by its ID."
          },
          {
            "name": "update_webhook",
            "request": "PATCH /v2025-02-19/hooks/projects/{project_id}/{id}",
            "request_media_type": "application/json",
            "response_media_type": "application/json",
            "success_status": 200,
            "examples": [
              {
                "source": "https://www.sanity.io/docs/http-reference/webhooks",
                "settings": {
                  "project_id": "abc123xy"
                },
                "input": {
                  "id": "hook-example-123",
                  "isDisabledByUser": true
                },
                "request": {
                  "method": "PATCH",
                  "url": "https://abc123xy.api.sanity.io/v2025-02-19/hooks/projects/abc123xy/hook-example-123",
                  "headers": {
                    "Content-Type": "application/json"
                  },
                  "body": {
                    "isDisabledByUser": true
                  }
                },
                "operation": {
                  "path": "/v2025-02-19/hooks/projects/abc123xy/{id}",
                  "status": 200,
                  "media_type": "application/json"
                }
              }
            ],
            "summary": "Update a webhook.",
            "input": {
              "name": {
                "type": "string",
                "description": "Name of the webhook."
              },
              "url": {
                "type": "string",
                "description": "The endpoint that receives the request."
              },
              "dataset": {
                "type": "string",
                "description": "A dataset name, or * for all datasets in the project."
              },
              "description": {
                "type": "string",
                "description": "Helpful context for the webhook."
              },
              "rule": {
                "type": "object",
                "description": "When the webhook fires: on (required within rule; array of create, update, delete), filter (a GROQ filter), projection (a GROQ projection)."
              },
              "apiVersion": {
                "type": "string",
                "description": "The API version for the GROQ filter and projection."
              },
              "httpMethod": {
                "type": "string",
                "description": "The HTTP method of the delivery."
              },
              "includeDrafts": {
                "type": "boolean",
                "description": "Triggers on draft document changes."
              },
              "includeAllVersions": {
                "type": "boolean",
                "description": "Triggers on version document changes."
              },
              "isDisabledByUser": {
                "type": "boolean",
                "description": "Disables the webhook so it won't trigger."
              },
              "headers": {
                "type": "object",
                "description": "Extra HTTP headers to send."
              },
              "secret": {
                "type": "string",
                "description": "The secret used to sign outgoing requests."
              }
            }
          },
          {
            "name": "delete_webhook",
            "request": "DELETE /v2025-02-19/hooks/projects/{project_id}/{id}",
            "success_status": 200,
            "response_media_type": "application/json",
            "examples": [
              {
                "source": "https://www.sanity.io/docs/http-reference/webhooks",
                "settings": {
                  "project_id": "abc123xy"
                },
                "input": {
                  "id": "hook-example-123"
                },
                "request": {
                  "method": "DELETE",
                  "url": "https://abc123xy.api.sanity.io/v2025-02-19/hooks/projects/abc123xy/hook-example-123"
                },
                "operation": {
                  "path": "/v2025-02-19/hooks/projects/abc123xy/{id}",
                  "status": 200,
                  "media_type": "application/json"
                }
              }
            ],
            "summary": "Delete a webhook by its ID.",
            "input": {}
          },
          {
            "name": "list_webhook_attempts",
            "request": "GET /v2025-02-19/hooks/projects/{project_id}/{id}/attempts",
            "examples": [
              {
                "settings": {
                  "project_id": "abc123xy"
                },
                "input": {
                  "id": "hook-example-123"
                },
                "request": {
                  "method": "GET",
                  "url": "https://abc123xy.api.sanity.io/v2025-02-19/hooks/projects/abc123xy/hook-example-123/attempts"
                }
              }
            ],
            "summary": "List the delivery attempts of a webhook."
          },
          {
            "name": "list_webhook_messages",
            "request": "GET /v2025-02-19/hooks/projects/{project_id}/{id}/messages",
            "examples": [
              {
                "settings": {
                  "project_id": "abc123xy"
                },
                "input": {
                  "id": "hook-example-123"
                },
                "request": {
                  "method": "GET",
                  "url": "https://abc123xy.api.sanity.io/v2025-02-19/hooks/projects/abc123xy/hook-example-123/messages"
                }
              }
            ],
            "summary": "List the messages queued or delivered by a webhook."
          }
        ]
      },
      "events": {
        "accepts": [
          {
            "credential": "webhook_secret"
          }
        ],
        "setup": [
          "In sanity.io/manage, open the project's settings, API, Webhooks, and create a webhook.",
          "Enter this as the URL: {events_url}, and choose the dataset and the triggers (create, update, delete).",
          "Set a secret on the webhook, and enter the same secret in the box below."
        ],
        "subscribe": {
          "credential": "token",
          "request": "POST /v2025-02-19/hooks/projects/{settings.project_id}",
          "require_events": true,
          "inputs": [
            {
              "id": "name",
              "label": "Webhook name",
              "help": "The name the webhook is shown under in the project. Names are unique in a project."
            },
            {
              "id": "dataset",
              "label": "Dataset",
              "help": "A dataset name, or * for all datasets in the project."
            }
          ],
          "body": {
            "type": "document",
            "name": "{name}",
            "url": "{events_url}",
            "dataset": "{dataset}",
            "apiVersion": "v2025-02-19",
            "rule": {
              "on": "{types}"
            },
            "secret": "{secret}"
          },
          "secret": {
            "generate": true
          },
          "id": "{id}",
          "unsubscribe": "DELETE /v2025-02-19/hooks/projects/{settings.project_id}/{subscription_id}",
          "expect": {
            "type": "document"
          },
          "response_callback_url": "url",
          "response_events": "rule.on",
          "response_example": {
            "source": "https://www.sanity.io/docs/http-reference/webhooks#create-a-webhook",
            "request_url": "https://example.com/webhooks",
            "request_events": [
              "update"
            ],
            "request": {
              "method": "POST",
              "url": "https://abc123xy.api.sanity.io/v2025-02-19/hooks/projects/abc123xy",
              "settings": {
                "project_id": "abc123xy"
              },
              "inputs": {
                "name": "Publication update",
                "dataset": "production"
              },
              "secret": "fixture-signing-secret",
              "body": {
                "type": "document",
                "name": "Publication update",
                "url": "https://example.com/webhooks",
                "dataset": "production",
                "apiVersion": "v2025-02-19",
                "rule": {
                  "on": [
                    "update"
                  ]
                },
                "secret": "fixture-signing-secret"
              }
            },
            "cleanup_request": {
              "method": "DELETE",
              "url": "https://abc123xy.api.sanity.io/v2025-02-19/hooks/projects/abc123xy/hook-example-123"
            },
            "body": {
              "id": "hook-example-123",
              "type": "document",
              "name": "Publication update",
              "url": "https://example.com/webhooks",
              "dataset": "production",
              "rule": {
                "on": [
                  "update"
                ]
              },
              "apiVersion": "v2025-02-19"
            }
          }
        },
        "verify": {
          "type": "hmac_sha256",
          "encoding": "base64url",
          "header": "sanity-webhook-signature",
          "header_format": "t={timestamp},v1={signature}",
          "signed_content": "{timestamp}.{body}",
          "timestamp": {
            "unit": "ms",
            "tolerance_seconds": "host"
          }
        },
        "event_type": "{header.sanity-operation}",
        "event_id": "{header.idempotency-key}",
        "types": [
          {
            "type": "create",
            "summary": "A document matching the webhook's filter was created."
          },
          {
            "type": "update",
            "summary": "A document matching the webhook's filter was updated."
          },
          {
            "type": "delete",
            "summary": "A document matching the webhook's filter was deleted; unpublishing a document also fires it."
          }
        ]
      }
    },
    "settings": [
      {
        "id": "project_id",
        "label": "Sanity project ID",
        "placeholder": "abc123xy",
        "help": "The ID of the Sanity project, shown in the project's settings at sanity.io/manage. Webhooks are created per project, at an address that starts with this ID.",
        "pattern": "^[A-Za-z0-9-]+$"
      }
    ],
    "credentials": {
      "sign_in": {
        "type": "oauth_discovered",
        "label": "Sign in with Sanity",
        "permissions": "What the signed-in person can already do in Sanity. This sign-in works on the MCP server only.",
        "discover": "https://mcp.sanity.io"
      },
      "token": {
        "type": "secret",
        "label": "Sanity API token",
        "permissions": "What the roles given to the token allow. A robot token acts for one project or, if organization-wide, for several; a personal token has the full access of the person who made it. On the MCP server, tool calls are limited to the token's role and permissions. Creating a webhook needs the token's webhooks create permission, and deleting one the delete permission.",
        "fields": [
          {
            "id": "token",
            "label": "API token",
            "secret": true,
            "help": "Create a robot token in the project's API settings at sanity.io/manage, with a role that can manage webhooks if you want triggers set up for you."
          }
        ]
      },
      "webhook_secret": {
        "type": "secret",
        "label": "Webhook secret",
        "permissions": "Proves a webhook request came from Sanity. Grants no access to the project.",
        "fields": [
          {
            "id": "secret",
            "label": "Secret",
            "secret": true,
            "help": "The secret you set on the webhook in the project's API settings at sanity.io/manage."
          }
        ]
      }
    },
    "sources": {
      "brand": {
        "read": "2026-11-29",
        "from": [
          "https://www.sanity.io",
          "https://www.sanity.io/docs",
          "https://www.sanity.io/legal/tos"
        ]
      },
      "credentials": {
        "read": "2026-11-29",
        "from": [
          "https://www.sanity.io/docs/content-lake/http-auth",
          "https://www.sanity.io/docs/ai/mcp-server"
        ]
      },
      "settings": {
        "read": "2026-11-29",
        "from": [
          "https://www.sanity.io/docs/http-reference/webhooks"
        ]
      },
      "mcp": {
        "read": "2026-11-29",
        "from": [
          "https://www.sanity.io/docs/ai/mcp-server"
        ]
      },
      "api": {
        "read": "2026-11-29",
        "from": [
          "https://www.sanity.io/docs/http-reference/webhooks"
        ]
      },
      "events": {
        "read": "2026-11-29",
        "from": [
          "https://www.sanity.io/docs/content-lake/webhooks",
          "https://raw.githubusercontent.com/sanity-io/webhook-toolkit/main/src/signature.ts",
          "https://raw.githubusercontent.com/sanity-io/webhook-toolkit/main/test/signature.test.ts",
          "https://www.sanity.io/docs/http-reference/webhooks"
        ]
      }
    }
  }
} as const satisfies ServiceDefinition
