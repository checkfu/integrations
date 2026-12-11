// Generated from catalog/services/mux.yaml by bun run generate.
import type { ServiceDefinition } from "../../definition.js"

export default {
  "format": 1,
  "id": "mux",
  "name": "Mux",
  "surfaces": {
    "webhook": {
      "setup": "import"
    }
  },
  "reference": {
    "domain": "mux.com",
    "categories": [
      "video"
    ],
    "surfaces": {
      "api": {
        "type": "actions",
        "base_url": "https://api.mux.com",
        "accepts": [
          {
            "credential": "access_token",
            "send": {
              "basic": {
                "username": "{token_id}",
                "password": "{token_secret}"
              }
            }
          }
        ],
        "check": {
          "request": "GET /system/v1/whoami",
          "account": "{data.organization_name}"
        },
        "actions": [
          {
            "name": "whoami",
            "request": "GET /system/v1/whoami",
            "summary": "Retrieve information about the current access token, including its organization and environment."
          },
          {
            "name": "list_webhooks",
            "request": "GET /system/v1/webhooks",
            "summary": "List the webhooks of the environment."
          },
          {
            "name": "create_webhook",
            "request": "POST /system/v1/webhooks",
            "request_media_type": "application/json",
            "response_media_type": "application/json",
            "success_status": 201,
            "examples": [
              {
                "source": "https://www.mux.com/docs/api-reference/system/webhooks/create-webhook",
                "input": {
                  "address": "https://example.test/webhooks/mux"
                },
                "request": {
                  "method": "POST",
                  "url": "https://api.mux.com/system/v1/webhooks",
                  "headers": {
                    "Content-Type": "application/json"
                  },
                  "body": {
                    "address": "https://example.test/webhooks/mux"
                  }
                },
                "operation": {
                  "path": "/system/v1/webhooks",
                  "status": 201,
                  "media_type": "application/json"
                }
              }
            ],
            "summary": "Create a webhook with an address. Needs System write permission; the signing_secret is returned only in this answer.",
            "input": {
              "address": {
                "type": "string",
                "required": true,
                "description": "The URL where Mux should send webhook notifications. Must be unique among the environment's webhooks."
              }
            }
          },
          {
            "name": "get_webhook",
            "request": "GET /system/v1/webhooks/{WEBHOOK_ID}",
            "summary": "Retrieve a webhook."
          },
          {
            "name": "update_webhook",
            "request": "PATCH /system/v1/webhooks/{WEBHOOK_ID}",
            "request_media_type": "application/json",
            "response_media_type": "application/json",
            "success_status": 200,
            "examples": [
              {
                "source": "https://www.mux.com/docs/api-reference/system.txt",
                "input": {
                  "WEBHOOK_ID": "abc12d",
                  "enabled": true
                },
                "request": {
                  "method": "PATCH",
                  "url": "https://api.mux.com/system/v1/webhooks/abc12d",
                  "headers": {
                    "Content-Type": "application/json"
                  },
                  "body": {
                    "enabled": true
                  }
                },
                "operation": {
                  "path": "/system/v1/webhooks/{WEBHOOK_ID}",
                  "status": 200,
                  "media_type": "application/json"
                }
              }
            ],
            "summary": "Update a webhook.",
            "input": {
              "address": {
                "type": "string",
                "description": "The URL where Mux should send webhook notifications. Must be unique among the environment's webhooks."
              },
              "enabled": {
                "type": "boolean",
                "description": "Whether Mux attempts to deliver notifications to this webhook."
              }
            }
          },
          {
            "name": "delete_webhook",
            "request": "DELETE /system/v1/webhooks/{WEBHOOK_ID}",
            "success_status": 204,
            "examples": [
              {
                "source": "https://www.mux.com/docs/core/manage-webhooks",
                "input": {
                  "WEBHOOK_ID": "abc12d"
                },
                "request": {
                  "method": "DELETE",
                  "url": "https://api.mux.com/system/v1/webhooks/abc12d"
                },
                "operation": {
                  "path": "/system/v1/webhooks/{WEBHOOK_ID}",
                  "status": 204
                }
              }
            ],
            "summary": "Delete a webhook.",
            "input": {}
          }
        ]
      },
      "events": {
        "accepts": [
          {
            "credential": "signing_secret"
          }
        ],
        "requires": "A Mux environment; webhooks are scoped per environment, so one set up in an environment fires only for it.",
        "setup": [
          "In the Mux Dashboard, open Settings, Webhooks (dashboard.mux.com/settings/webhooks), in the environment whose events you want.",
          "Enter this as the webhook URL: {events_url}",
          "Copy the webhook's signing secret into the box below."
        ],
        "verify": {
          "type": "hmac_sha256",
          "encoding": "hex",
          "header": "Mux-Signature",
          "header_format": "t={timestamp},v1={signature}",
          "signed_content": "{timestamp}.{body}",
          "timestamp": {
            "unit": "s",
            "tolerance_seconds": "host"
          }
        },
        "event_type": "{body.type}",
        "event_id": "{body.id}",
        "occurred_at": {
          "value": "{body.created_at}",
          "unit": "iso"
        },
        "event_account": "{body.environment.id}",
        "examples": [
          {
            "name": "Asset ready event signed by the documented timestamp format",
            "source": "https://www.mux.com/docs/core/verify-webhook-signatures",
            "at": "2026-12-08T03:00:00Z",
            "secret": "fixture-mux-signing-secret",
            "headers": {
              "Mux-Signature": "t=1796698800,v1=282f499b32c01f689d526e36c7c3d394763b2cb298f46ca2dc17286dd30b89ca"
            },
            "body": "{\"type\":\"video.asset.ready\",\"id\":\"fixture-mux-event\",\"created_at\":\"2026-12-08T03:00:00Z\",\"object\":{\"type\":\"asset\",\"id\":\"assetFixture\"},\"environment\":{\"name\":\"Fixture environment\",\"id\":\"environmentFixture\"},\"data\":{\"id\":\"assetFixture\",\"status\":\"ready\"}}",
            "expected": {
              "proof": "signature",
              "event": "video.asset.ready",
              "id": "fixture-mux-event",
              "account": "environmentFixture"
            }
          }
        ],
        "subscribe": {
          "credential": "access_token",
          "request": "POST /system/v1/webhooks",
          "body": {
            "address": "{events_url}"
          },
          "secret": {
            "from_response": "{data.signing_secret}"
          },
          "id": "{data.id}",
          "unsubscribe": "DELETE /system/v1/webhooks/{subscription_id}",
          "expect": {
            "data.enabled": true
          },
          "response_callback_url": "data.address",
          "response_example": {
            "source": "https://www.mux.com/docs/api-reference/system/webhooks/create-webhook",
            "request_url": "https://checks.example.com/received",
            "request_events": [],
            "request": {
              "method": "POST",
              "url": "https://api.mux.com/system/v1/webhooks",
              "body": {
                "address": "https://checks.example.com/received"
              }
            },
            "cleanup_request": {
              "method": "DELETE",
              "url": "https://api.mux.com/system/v1/webhooks/fixture-mux-hook"
            },
            "body": {
              "data": {
                "id": "fixture-mux-hook",
                "address": "https://checks.example.com/received",
                "enabled": true,
                "signing_secret": "fixture-signing-secret"
              }
            }
          }
        }
      }
    },
    "credentials": {
      "access_token": {
        "type": "secret",
        "label": "Mux access token",
        "permissions": "Whatever permissions were chosen for the token when it was created, within one environment (Video, Data, System, and read or write on each). Webhooks need System permissions.",
        "two_secrets": {
          "fields": [
            "token_id",
            "token_secret"
          ],
          "reason": "Mux authenticates API requests with HTTP Basic, the access token ID as the username and the access token secret key as the password.",
          "join": "basic_pair"
        },
        "fields": [
          {
            "id": "token_id",
            "label": "Access token ID",
            "secret": true,
            "help": "Created under Settings, API Access Tokens in the Mux Dashboard, for the environment you want. The secret key is shown only when the token is created."
          },
          {
            "id": "token_secret",
            "label": "Access token secret key",
            "secret": true,
            "help": "Shown once when the access token is created. Creating or deleting a webhook through the API needs a token with System write permission."
          }
        ]
      },
      "signing_secret": {
        "type": "secret",
        "label": "Webhook signing secret",
        "permissions": "Proves an event came from Mux. Grants no access to Mux.",
        "fields": [
          {
            "id": "secret",
            "label": "Signing secret",
            "secret": true,
            "help": "Shown on the webhook's page in the Mux Dashboard webhook settings. A webhook created through the API returns it once, in the create response. Each webhook has its own."
          }
        ]
      }
    },
    "sources": {
      "brand": {
        "read": "2026-11-29",
        "from": [
          "https://www.mux.com",
          "https://www.mux.com/llms.txt",
          "https://www.mux.com/terms"
        ]
      },
      "credentials": {
        "read": "2026-11-29",
        "from": [
          "https://www.mux.com/docs/core/make-api-requests",
          "https://www.mux.com/docs/core/verify-webhook-signatures",
          "https://www.mux.com/docs/core/manage-webhooks",
          "https://www.mux.com/docs/api-reference/system/webhooks/create-webhook",
          "https://www.mux.com/docs/api-reference/system/webhooks/delete-webhook"
        ]
      },
      "api": {
        "read": "2026-11-29",
        "from": [
          "https://www.mux.com/docs/core/make-api-requests",
          "https://www.mux.com/docs/api-reference/system.txt",
          "https://www.mux.com/docs/api-reference/system/webhooks/create-webhook",
          "https://www.mux.com/docs/api-reference/system/utilities/get-whoami"
        ]
      },
      "events": {
        "read": "2026-12-08",
        "quote": "Mux generates signatures using HMAC with SHA-256.",
        "from": [
          "https://www.mux.com/docs/core/verify-webhook-signatures",
          "https://www.mux.com/docs/core/listen-for-webhooks.md",
          "https://www.mux.com/docs/core/manage-webhooks",
          "https://www.mux.com/docs/api-reference/system/webhooks/create-webhook",
          "https://www.mux.com/docs/api-reference/system/webhooks/delete-webhook",
          "https://www.mux.com/docs/webhook-reference"
        ]
      }
    },
    "gaps": [
      {
        "surface": "events",
        "needs": "events.mux_scoped_delivery",
        "detail": "Verify live delivery and retry with an owner environment. Managed setup also needs to match the signed environment with the environment authorized by the registration token."
      }
    ]
  }
} as const satisfies ServiceDefinition
