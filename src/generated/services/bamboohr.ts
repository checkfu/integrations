// Generated from catalog/services/bamboohr.yaml by bun run generate.
import type { ServiceDefinition } from "../../definition.js"

export default {
  "format": 1,
  "id": "bamboohr",
  "name": "BambooHR",
  "reference": {
    "domain": "bamboohr.com",
    "categories": [
      "hr"
    ],
    "surfaces": {
      "mcp": {
        "url": "https://{subdomain}.bamboohr.com/api/mcp",
        "accepts": [
          {
            "credential": "mcp_token",
            "send": {
              "header": "Authorization",
              "value": "Bearer {token}"
            }
          }
        ]
      },
      "api": {
        "type": "actions",
        "base_url": "https://{subdomain}.bamboohr.com",
        "headers": {
          "Accept": "application/json"
        },
        "accepts": [
          {
            "credential": "api_key",
            "send": {
              "basic": {
                "username": "{key}",
                "password": "x"
              }
            }
          }
        ],
        "check": {
          "request": "GET /api/v1/employees/directory"
        },
        "actions": [
          {
            "name": "get_employees_directory",
            "request": "GET /api/v1/employees/directory",
            "response_media_type": "application/json",
            "examples": [
              {
                "settings": {
                  "subdomain": "mycompany"
                },
                "input": {},
                "request": {
                  "method": "GET",
                  "url": "https://mycompany.bamboohr.com/api/v1/employees/directory",
                  "headers": {
                    "Accept": "application/json"
                  }
                },
                "operation": {
                  "path": "/api/v1/employees/directory",
                  "status": 200,
                  "media_type": "application/json"
                }
              }
            ],
            "summary": "Get the company directory: a fields list (id, type, name) and the employees, each keyed by field id. Optional query onlyCurrent (default true); false includes future-dated hires."
          },
          {
            "name": "create_webhook",
            "request": "POST /api/v1/webhooks",
            "request_media_type": "application/json",
            "response_media_type": "application/json",
            "success_status": 201,
            "examples": [
              {
                "source": "https://documentation.bamboohr.com/reference/create-webhook.md",
                "settings": {
                  "subdomain": "mycompany"
                },
                "input": {
                  "name": "Employee lifecycle",
                  "url": "https://example.test/webhooks/bamboohr",
                  "format": "json",
                  "events": [
                    "employee.created"
                  ]
                },
                "request": {
                  "method": "POST",
                  "url": "https://mycompany.bamboohr.com/api/v1/webhooks",
                  "headers": {
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                  },
                  "body": {
                    "name": "Employee lifecycle",
                    "url": "https://example.test/webhooks/bamboohr",
                    "format": "json",
                    "events": [
                      "employee.created"
                    ]
                  }
                },
                "operation": {
                  "path": "/api/v1/webhooks",
                  "status": 201,
                  "media_type": "application/json"
                }
              }
            ],
            "summary": "Create a webhook. Body: name, url (https) and format (json or form-encoded) are required; monitorFields (field names, required unless events is given without employee.updated), postFields, includeCompanyDomain and events (employee.created, employee.updated, employee.deleted, employee_with_fields.created, employee_with_fields.updated, employee_with_fields.deleted, company.updated, company.deleted, company-integrations.updated; the employee_with_fields and employee kinds cannot be mixed). The answer holds the privateKey, shown only once.",
            "input": {
              "name": {
                "type": "string",
                "required": true,
                "description": "A name for the webhook."
              },
              "url": {
                "type": "string",
                "required": true,
                "description": "The https address the webhook delivers to."
              },
              "format": {
                "type": "string",
                "required": true,
                "description": "The format of the deliveries.",
                "enum": [
                  "json",
                  "form-encoded"
                ]
              },
              "monitorFields": {
                "type": "array",
                "description": "The field names to watch; required unless events is given without employee.updated."
              },
              "events": {
                "type": "array",
                "description": "The events to deliver; the employee_with_fields and employee kinds cannot be mixed."
              }
            }
          },
          {
            "name": "delete_webhook",
            "request": "DELETE /api/v1/webhooks/{id}",
            "response_media_type": "application/json",
            "success_status": 200,
            "examples": [
              {
                "source": "https://documentation.bamboohr.com/reference/delete-webhook.md",
                "settings": {
                  "subdomain": "mycompany"
                },
                "input": {
                  "id": "123"
                },
                "request": {
                  "method": "DELETE",
                  "url": "https://mycompany.bamboohr.com/api/v1/webhooks/123",
                  "headers": {
                    "Accept": "application/json"
                  }
                },
                "operation": {
                  "path": "/api/v1/webhooks/{id}",
                  "status": 200,
                  "media_type": "application/json"
                }
              }
            ],
            "summary": "Delete a webhook by its id. Only the credentials that created it can delete it.",
            "input": {}
          }
        ]
      },
      "events": {
        "accepts": [
          {
            "credential": "webhook_key"
          }
        ],
        "requires": "A webhook sent to an HTTPS address, either created by an administrator in Account Settings or through the API.",
        "setup": [
          "In BambooHR, open Account Settings and then Webhooks, and add a webhook.",
          "Choose Event-Based, which BambooHR recommends over Field-Based, and choose JSON.",
          "Enter this as the address to send to: {events_url}",
          "Copy the private key BambooHR generates into the box below.",
          "For employee.updated, choose the fields to monitor in the webhook configuration."
        ],
        "subscribe": {
          "credential": "api_key",
          "request": "POST /api/v1/webhooks",
          "event_types": [
            "employee.created",
            "employee.deleted"
          ],
          "require_events": true,
          "inputs": [
            {
              "id": "name",
              "label": "Webhook name"
            }
          ],
          "body": {
            "name": "{name}",
            "url": "{events_url}",
            "format": "json",
            "events": "{types}"
          },
          "id": "{id}",
          "response_callback_url": "url",
          "secret": {
            "from_response": "{privateKey}"
          },
          "unsubscribe": "DELETE /api/v1/webhooks/{subscription_id}",
          "response_example": {
            "source": "https://documentation.bamboohr.com/docs/permissioned-webhooks",
            "request_url": "https://example.com/webhooks",
            "request_events": [
              "employee.created",
              "employee.deleted"
            ],
            "request": {
              "method": "POST",
              "url": "https://fixture-company.bamboohr.com/api/v1/webhooks",
              "settings": {
                "subdomain": "fixture-company"
              },
              "inputs": {
                "name": "Employee lifecycle"
              },
              "body": {
                "name": "Employee lifecycle",
                "url": "https://example.com/webhooks",
                "format": "json",
                "events": [
                  "employee.created",
                  "employee.deleted"
                ]
              }
            },
            "body": {
              "id": "123",
              "url": "https://example.com/webhooks",
              "privateKey": "fixture-signing-key"
            },
            "cleanup_request": {
              "method": "DELETE",
              "url": "https://fixture-company.bamboohr.com/api/v1/webhooks/123"
            }
          }
        },
        "verify": {
          "type": "hmac_sha256",
          "encoding": "hex",
          "header": "X-BambooHR-Signature",
          "header_format": "{signature}",
          "signed_content": "{body}{header.X-BambooHR-Timestamp}"
        },
        "event_type": "{body.type}",
        "types": [
          {
            "type": "employee.created",
            "summary": "An employee record is created."
          },
          {
            "type": "employee.updated",
            "summary": "One of the monitored fields on an employee record changes."
          },
          {
            "type": "employee.deleted",
            "summary": "An employee record is deleted."
          }
        ]
      }
    },
    "settings": [
      {
        "id": "subdomain",
        "label": "BambooHR company domain",
        "placeholder": "mycompany",
        "help": "The text before .bamboohr.com in your company's BambooHR address. If the address is https://mycompany.bamboohr.com, enter mycompany.",
        "pattern": "^[A-Za-z0-9-]+$"
      }
    ],
    "credentials": {
      "api_key": {
        "type": "secret",
        "label": "BambooHR API key",
        "permissions": "Everything the key's owner can do through the BambooHR API: the API key identifies that user to the API, and BambooHR says the user must be enabled and have the required permissions.",
        "fields": [
          {
            "id": "key",
            "label": "API key",
            "secret": true,
            "help": "Generated from the user context menu under API Keys, an option shown only to users with sufficient permissions."
          }
        ]
      },
      "mcp_token": {
        "type": "secret",
        "label": "BambooHR access token for the MCP server",
        "permissions": "What the token's scopes and its user's own permissions allow on the MCP server. BambooHR says the server cannot grant access a user does not already have.",
        "fields": [
          {
            "id": "token",
            "label": "Access token",
            "secret": true,
            "help": "A token sent as a bearer token. BambooHR says such a token expires after an hour, so paste a fresh one when it stops working."
          }
        ]
      },
      "webhook_key": {
        "type": "secret",
        "label": "Webhook private key",
        "permissions": "Proves a delivery came from BambooHR for your webhook. Grants no access to BambooHR.",
        "fields": [
          {
            "id": "key",
            "label": "Private key",
            "secret": true,
            "help": "For a webhook made in Account Settings, the key generated there. For one made through the API, the privateKey in the answer that creates it, shown only once."
          }
        ]
      }
    },
    "sources": {
      "brand": {
        "read": "2026-11-29",
        "from": [
          "https://www.bamboohr.com/",
          "https://documentation.bamboohr.com/docs/getting-started"
        ]
      },
      "settings": {
        "read": "2026-11-29",
        "from": [
          "https://documentation.bamboohr.com/docs/getting-started"
        ]
      },
      "credentials": {
        "read": "2026-11-29",
        "from": [
          "https://documentation.bamboohr.com/docs/getting-started",
          "https://documentation.bamboohr.com/docs/mcp-server",
          "https://documentation.bamboohr.com/docs/permissioned-webhooks"
        ]
      },
      "mcp": {
        "read": "2026-11-29",
        "from": [
          "https://documentation.bamboohr.com/docs/mcp-server"
        ]
      },
      "api": {
        "read": "2026-11-29",
        "from": [
          "https://documentation.bamboohr.com/docs/api-details",
          "https://documentation.bamboohr.com/reference/get-employees-directory.md",
          "https://documentation.bamboohr.com/reference/create-webhook.md",
          "https://documentation.bamboohr.com/reference/delete-webhook.md"
        ]
      },
      "events": {
        "read": "2026-11-29",
        "from": [
          "https://documentation.bamboohr.com/docs/webhooks",
          "https://documentation.bamboohr.com/docs/event-based-webhooks",
          "https://documentation.bamboohr.com/docs/global-webhooks.md",
          "https://documentation.bamboohr.com/reference/create-webhook.md",
          "https://documentation.bamboohr.com/reference/delete-webhook.md",
          "https://documentation.bamboohr.com/reference/list-monitor-fields.md",
          "https://documentation.bamboohr.com/docs/event-based-webhooks.md"
        ]
      }
    }
  }
} as const satisfies ServiceDefinition
