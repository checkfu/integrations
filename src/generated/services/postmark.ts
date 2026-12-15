// Generated from catalog/services/postmark.yaml by bun run generate.
import type { ServiceDefinition } from "../../definition.js"

export default {
  "format": 1,
  "id": "postmark",
  "name": "Postmark",
  "reference": {
    "domain": "postmarkapp.com",
    "categories": [
      "email"
    ],
    "surfaces": {
      "api": {
        "type": "actions",
        "base_url": "https://api.postmarkapp.com",
        "headers": {
          "Accept": "application/json"
        },
        "accepts": [
          {
            "credential": "server_token",
            "send": {
              "header": "X-Postmark-Server-Token",
              "value": "{token}"
            }
          }
        ],
        "check": {
          "request": "GET /server",
          "account": "{Name}"
        },
        "actions": [
          {
            "name": "get_server",
            "request": "GET /server",
            "response_media_type": "application/json",
            "examples": [
              {
                "input": {},
                "request": {
                  "method": "GET",
                  "url": "https://api.postmarkapp.com/server",
                  "headers": {
                    "Accept": "application/json"
                  }
                },
                "operation": {
                  "path": "/server",
                  "status": 200,
                  "media_type": "application/json"
                }
              }
            ],
            "summary": "Get the server the token belongs to, including its name."
          },
          {
            "name": "list_webhooks",
            "request": "GET /webhooks",
            "response_media_type": "application/json",
            "examples": [
              {
                "input": {},
                "request": {
                  "method": "GET",
                  "url": "https://api.postmarkapp.com/webhooks",
                  "headers": {
                    "Accept": "application/json"
                  }
                },
                "operation": {
                  "path": "/webhooks",
                  "status": 200,
                  "media_type": "application/json"
                }
              }
            ],
            "summary": "List the webhooks on the server."
          },
          {
            "name": "get_webhook",
            "request": "GET /webhooks/{Id}",
            "response_media_type": "application/json",
            "examples": [
              {
                "input": {
                  "Id": "123"
                },
                "request": {
                  "method": "GET",
                  "url": "https://api.postmarkapp.com/webhooks/123",
                  "headers": {
                    "Accept": "application/json"
                  }
                },
                "operation": {
                  "path": "/webhooks/{Id}",
                  "status": 200,
                  "media_type": "application/json"
                }
              }
            ],
            "summary": "Get one webhook by its ID."
          },
          {
            "name": "create_webhook",
            "request": "POST /webhooks",
            "request_media_type": "application/json",
            "response_media_type": "application/json",
            "success_status": 200,
            "examples": [
              {
                "source": "https://postmarkapp.com/developer/api/webhooks-api",
                "input": {
                  "Url": "https://example.test/webhooks/postmark",
                  "Triggers": {
                    "Delivery": {
                      "Enabled": true
                    }
                  }
                },
                "request": {
                  "method": "POST",
                  "url": "https://api.postmarkapp.com/webhooks",
                  "headers": {
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                  },
                  "body": {
                    "Url": "https://example.test/webhooks/postmark",
                    "Triggers": {
                      "Delivery": {
                        "Enabled": true
                      }
                    }
                  }
                },
                "operation": {
                  "path": "/webhooks",
                  "status": 200,
                  "media_type": "application/json"
                }
              }
            ],
            "summary": "Create a webhook with a Url, optional MessageStream, HttpAuth, HttpHeaders and Triggers.",
            "input": {
              "Url": {
                "type": "string",
                "required": true,
                "description": "Your webhook URL."
              },
              "MessageStream": {
                "type": "string",
                "description": "The message stream the webhook is tied to; defaults to outbound if omitted."
              },
              "HttpAuth": {
                "type": "object",
                "description": "Custom HTTP Auth username and password pair, as Username and Password."
              },
              "HttpHeaders": {
                "type": "array",
                "description": "Custom HTTP header name and value pairs, each an object with Name and Value."
              },
              "Triggers": {
                "type": "object",
                "description": "The events to enable. Open (Enabled, PostFirstOpenOnly), Click (Enabled), Delivery (Enabled), Bounce (Enabled, IncludeContent), SpamComplaint (Enabled, IncludeContent) and SubscriptionChange (Enabled)."
              },
              "Verify": {
                "type": "boolean",
                "description": "Defaults to true. If true, the endpoint is tested against each enabled event before saving; if false, the webhook is saved unverified and receives no events until verified."
              }
            }
          },
          {
            "name": "edit_webhook",
            "request": "PUT /webhooks/{Id}",
            "request_media_type": "application/json",
            "response_media_type": "application/json",
            "success_status": 200,
            "examples": [
              {
                "source": "https://postmarkapp.com/developer/api/webhooks-api",
                "input": {
                  "Id": "123",
                  "Url": "https://example.test/webhooks/postmark-updated"
                },
                "request": {
                  "method": "PUT",
                  "url": "https://api.postmarkapp.com/webhooks/123",
                  "headers": {
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                  },
                  "body": {
                    "Url": "https://example.test/webhooks/postmark-updated"
                  }
                },
                "operation": {
                  "path": "/webhooks/{Id}",
                  "status": 200,
                  "media_type": "application/json"
                }
              }
            ],
            "summary": "Edit a webhook.",
            "input": {
              "Url": {
                "type": "string",
                "description": "Your webhook URL."
              },
              "HttpAuth": {
                "type": "object",
                "description": "Custom HTTP Auth username and password pair to add, as Username and Password."
              },
              "HttpHeaders": {
                "type": "array",
                "description": "Custom HTTP header name and value pairs to add, each an object with Name and Value."
              },
              "Triggers": {
                "type": "object",
                "description": "The events to change, using the same sub-objects as on create; triggers not given stay unchanged."
              },
              "Verify": {
                "type": "boolean",
                "description": "Defaults to true. If true, the endpoint is tested against each enabled event before saving."
              }
            }
          },
          {
            "name": "delete_webhook",
            "request": "DELETE /webhooks/{Id}",
            "response_media_type": "application/json",
            "success_status": 200,
            "examples": [
              {
                "source": "https://postmarkapp.com/developer/api/webhooks-api",
                "input": {
                  "Id": "123"
                },
                "request": {
                  "method": "DELETE",
                  "url": "https://api.postmarkapp.com/webhooks/123",
                  "headers": {
                    "Accept": "application/json"
                  }
                },
                "operation": {
                  "path": "/webhooks/{Id}",
                  "status": 200,
                  "media_type": "application/json"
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
            "credential": "webhook_token"
          }
        ],
        "requires": "A webhook on a Postmark server, created with a custom header (the API takes HttpHeaders).",
        "setup": [
          "Choose a long random value to be the shared token, and keep a copy of it.",
          "Create the webhook with POST /webhooks (or edit one with PUT /webhooks/ plus the webhook ID) using your server API token. Set Url to {events_url}, turn on the triggers you want, and add one custom header in HttpHeaders whose Name is X-Webhook-Token and whose Value is your shared token.",
          "Postmark checks the address when the webhook is saved (Verify defaults to true). Give the host the shared token before creating the webhook so that check is accepted."
        ],
        "verify": {
          "type": "token",
          "header": "X-Webhook-Token"
        },
        "event_type": "{body.RecordType}",
        "subscribe": {
          "credential": "server_token",
          "request": "POST /webhooks",
          "types_as": "flags",
          "require_events": true,
          "body": {
            "Url": "{events_url}",
            "Verify": false,
            "HttpHeaders": [
              {
                "Name": "X-Webhook-Token",
                "Value": "{secret}"
              }
            ]
          },
          "secret": {
            "generate": true
          },
          "id": "{ID}",
          "response_callback_url": "Url",
          "activate": {
            "request": "POST /webhooks/{subscription_id}/verify",
            "create_expect": {
              "Status": "unverified"
            },
            "expect": {
              "Success": true
            },
            "response_id": "Id",
            "response_callback_url": "Url"
          },
          "unsubscribe": "DELETE /webhooks/{subscription_id}",
          "unsubscribe_expect": {
            "ErrorCode": 0
          },
          "response_example": {
            "source": "https://postmarkapp.com/developer/api/webhooks-api#create-a-webhook",
            "request_url": "https://example.com/incoming",
            "request_events": [
              "Delivery"
            ],
            "request": {
              "method": "POST",
              "url": "https://api.postmarkapp.com/webhooks",
              "secret": "fixture-webhook-token",
              "body": {
                "Url": "https://example.com/incoming",
                "Verify": false,
                "HttpHeaders": [
                  {
                    "Name": "X-Webhook-Token",
                    "Value": "fixture-webhook-token"
                  }
                ],
                "Triggers": {
                  "Delivery": {
                    "Enabled": true
                  }
                }
              }
            },
            "activation": {
              "source": "https://postmarkapp.com/developer/api/webhooks-api#verify-a-webhook",
              "request": {
                "method": "POST",
                "url": "https://api.postmarkapp.com/webhooks/1234567/verify"
              },
              "body": {
                "Id": 1234567,
                "Url": "https://example.com/incoming",
                "Success": true,
                "Results": [
                  {
                    "TriggerType": "Delivery",
                    "Success": true,
                    "StatusCode": 200
                  }
                ]
              }
            },
            "cleanup_request": {
              "method": "DELETE",
              "url": "https://api.postmarkapp.com/webhooks/1234567"
            },
            "cleanup_response": {
              "source": "https://postmarkapp.com/developer/api/webhooks-api#delete-a-webhook",
              "status": 200,
              "body": {
                "ErrorCode": 0
              }
            },
            "body": {
              "ID": 1234567,
              "Url": "https://example.com/incoming",
              "Status": "unverified",
              "Triggers": {
                "Delivery": {
                  "Enabled": true
                }
              }
            }
          }
        },
        "types": [
          {
            "type": "Delivery",
            "summary": "A message was delivered to the recipient's mail server.",
            "subscribe_as": "Triggers.Delivery.Enabled"
          },
          {
            "type": "Bounce",
            "summary": "A message bounced.",
            "subscribe_as": "Triggers.Bounce.Enabled"
          },
          {
            "type": "SpamComplaint",
            "summary": "A recipient marked a message as spam.",
            "subscribe_as": "Triggers.SpamComplaint.Enabled"
          },
          {
            "type": "Open",
            "summary": "A recipient opened a message.",
            "subscribe_as": "Triggers.Open.Enabled"
          },
          {
            "type": "Click",
            "summary": "A recipient clicked a link in a message.",
            "subscribe_as": "Triggers.Click.Enabled"
          },
          {
            "type": "SubscriptionChange",
            "summary": "A recipient's subscription to a message stream changed.",
            "subscribe_as": "Triggers.SubscriptionChange.Enabled"
          }
        ]
      }
    },
    "credentials": {
      "server_token": {
        "type": "secret",
        "label": "Postmark server API token",
        "permissions": "Sends email and manages the one Postmark server it belongs to (templates, message streams, bounces, suppressions, statistics and webhooks). It does not reach other servers or the account's own settings.",
        "fields": [
          {
            "id": "token",
            "label": "Server API token",
            "secret": true,
            "help": "Find it on the API Tokens tab under your Postmark server. Account Owners, Account Admins and users with Server Admin privileges on that server can see it."
          }
        ]
      },
      "webhook_token": {
        "type": "secret",
        "label": "Webhook shared token",
        "permissions": "Proves an event came from a webhook you set up. Grants no access to Postmark.",
        "fields": [
          {
            "id": "token",
            "label": "Shared token",
            "secret": true,
            "help": "A long random value you choose. Postmark does not make one; you put it in a custom header on the webhook (see the setup steps) and use the same value for this credential."
          }
        ]
      }
    },
    "sources": {
      "brand": {
        "read": "2026-11-29",
        "from": [
          "https://postmarkapp.com/",
          "https://postmarkapp.com/developer",
          "https://postmarkapp.com/pricing.txt",
          "https://postmarkapp.com/support",
          "https://postmarkapp.com/updates",
          "https://postmarkapp.com/terms-of-service",
          "https://status.postmarkapp.com"
        ]
      },
      "credentials": {
        "read": "2026-11-29",
        "from": [
          "https://postmarkapp.com/developer/api/overview",
          "https://postmarkapp.com/developer/webhooks/webhooks-overview"
        ]
      },
      "api": {
        "read": "2026-11-29",
        "from": [
          "https://postmarkapp.com/developer/api/overview",
          "https://postmarkapp.com/developer/api/server-api",
          "https://postmarkapp.com/developer/api/webhooks-api"
        ]
      },
      "events": {
        "read": "2026-12-09",
        "from": [
          "https://postmarkapp.com/developer/webhooks/webhooks-overview",
          "https://postmarkapp.com/developer/api/webhooks-api",
          "https://postmarkapp.com/developer/webhooks/delivery-webhook",
          "https://postmarkapp.com/developer/webhooks/bounce-webhook",
          "https://postmarkapp.com/developer/webhooks/spam-complaint-webhook",
          "https://postmarkapp.com/developer/webhooks/open-tracking-webhook",
          "https://postmarkapp.com/developer/webhooks/click-webhook",
          "https://postmarkapp.com/developer/webhooks/subscription-change-webhook",
          "https://postmarkapp.com/developer/webhooks/inbound-webhook"
        ]
      }
    },
    "gaps": [
      {
        "surface": "events",
        "needs": "webhook.activation_delivery",
        "detail": "Managed delivery needs an authorized verification probe with no Automation effects, followed by a live delivery and cleanup receipt."
      }
    ]
  }
} as const satisfies ServiceDefinition
