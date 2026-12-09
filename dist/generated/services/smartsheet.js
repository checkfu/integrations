export default {
    "format": 1,
    "id": "smartsheet",
    "name": "Smartsheet",
    "reference": {
        "domain": "smartsheet.com",
        "categories": [
            "project-management"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.smartsheet.com",
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://developers.smartsheet.com/_bundle/api/smartsheet/openapi.yaml",
                "document_operations": [
                    "list_users"
                ],
                "base_url": "https://api.smartsheet.com",
                "accepts": [
                    {
                        "credential": "sign_in"
                    },
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /2.0/users/me"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "requires": "A webhook created through the Smartsheet API on a sheet, with a callback address that is HTTPS with a valid certificate on port 443, 8000, 8008, 8080 or 8443.",
                "setup": [
                    "Create the webhook with the Create webhook request (POST /webhooks) with callbackUrl set to: {events_url}",
                    "Set scope to sheet, scopeObjectId to the sheet's ID, version to 1 and events to the patterns to receive.",
                    "Copy the sharedSecret from the answer into the box below.",
                    "Set enabled to true with Update webhook. The receiver echoes the challenge before Smartsheet starts sending sheet events."
                ],
                "handshake": {
                    "when": {
                        "header": "Smartsheet-Hook-Challenge"
                    },
                    "respond": {
                        "status": 200,
                        "headers": {
                            "Smartsheet-Hook-Response": "{header.Smartsheet-Hook-Challenge}"
                        }
                    }
                },
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "Smartsheet-Hmac-SHA256",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "batch": "body.events",
                "event_type": "{event.objectType}.{event.eventType}",
                "subscribe": {
                    "credential": "api_token",
                    "request": "POST /2.0/webhooks",
                    "require_events": true,
                    "inputs": [
                        {
                            "id": "sheet_id",
                            "label": "Sheet ID",
                            "placeholder": "3285357287499652",
                            "pattern": "^[1-9][0-9]*$",
                            "body_type": "integer",
                            "help": "The ID of the sheet to watch, shown in the sheet's properties under File, Properties."
                        },
                        {
                            "id": "name",
                            "label": "Webhook name",
                            "placeholder": "Sheet row events"
                        }
                    ],
                    "body": {
                        "name": "{name}",
                        "callbackUrl": "{events_url}",
                        "scope": "sheet",
                        "scopeObjectId": "{sheet_id}",
                        "events": "{types}",
                        "version": 1
                    },
                    "expect": {
                        "resultCode": 0
                    },
                    "response_callback_url": "result.callbackUrl",
                    "response_events": "result.events",
                    "id": "{result.id}",
                    "secret": {
                        "from_response": "{result.sharedSecret}"
                    },
                    "activate": {
                        "request": "PUT /2.0/webhooks/{subscription_id}",
                        "body": {
                            "enabled": true
                        },
                        "create_expect": {
                            "result.enabled": false,
                            "result.status": "NEW_NOT_VERIFIED"
                        },
                        "expect": {
                            "resultCode": 0,
                            "result.enabled": true,
                            "result.status": "ENABLED"
                        },
                        "response_id": "result.id",
                        "response_callback_url": "result.callbackUrl",
                        "challenge": {
                            "header": "Smartsheet-Hook-Challenge",
                            "value_field": "challenge",
                            "id_field": "webhookId",
                            "reply_field": "smartsheetHookResponse"
                        }
                    },
                    "unsubscribe": "DELETE /2.0/webhooks/{subscription_id}",
                    "unsubscribe_expect": {
                        "resultCode": 0
                    },
                    "response_example": {
                        "source": "https://developers.smartsheet.com/api/smartsheet/guides/webhooks/launch-a-webhook",
                        "request_url": "https://example.com/incoming",
                        "request_events": [
                            "*.*"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.smartsheet.com/2.0/webhooks",
                            "inputs": {
                                "sheet_id": "3285357287499652",
                                "name": "Sheet row events"
                            },
                            "body": {
                                "name": "Sheet row events",
                                "callbackUrl": "https://example.com/incoming",
                                "scope": "sheet",
                                "scopeObjectId": 3285357287499652,
                                "events": [
                                    "*.*"
                                ],
                                "version": 1
                            }
                        },
                        "activation": {
                            "source": "https://developers.smartsheet.com/api/smartsheet/guides/webhooks/launch-a-webhook",
                            "request": {
                                "method": "PUT",
                                "url": "https://api.smartsheet.com/2.0/webhooks/8444254503626628",
                                "body": {
                                    "enabled": true
                                }
                            },
                            "body": {
                                "resultCode": 0,
                                "result": {
                                    "id": 8444254503626628,
                                    "callbackUrl": "https://example.com/incoming",
                                    "enabled": true,
                                    "status": "ENABLED"
                                }
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.smartsheet.com/2.0/webhooks/8444254503626628"
                        },
                        "cleanup_response": {
                            "source": "https://developers.smartsheet.com/api/smartsheet/openapi/webhooks/deletewebhook",
                            "status": 200,
                            "body": {
                                "resultCode": 0,
                                "message": "SUCCESS"
                            }
                        },
                        "body": {
                            "resultCode": 0,
                            "result": {
                                "id": 8444254503626628,
                                "callbackUrl": "https://example.com/incoming",
                                "events": [
                                    "*.*"
                                ],
                                "enabled": false,
                                "status": "NEW_NOT_VERIFIED",
                                "sharedSecret": "fixture-shared-secret"
                            }
                        }
                    }
                },
                "types": [
                    {
                        "type": "*.*",
                        "summary": "All supported changes on the selected sheet."
                    },
                    {
                        "type": "row.created",
                        "summary": "A row was created on the selected sheet."
                    },
                    {
                        "type": "row.updated",
                        "summary": "A row was updated on the selected sheet."
                    },
                    {
                        "type": "row.deleted",
                        "summary": "A row was deleted from the selected sheet."
                    }
                ]
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth",
                "label": "Sign in with Smartsheet, using your own Smartsheet app",
                "permissions": "Act as the Smartsheet user who signs in, within the scopes requested: read and change sheet data (READ_SHEETS, WRITE_SHEETS), retrieve org users (READ_USERS) and create, update, delete and list webhooks (ADMIN_WEBHOOKS). Scopes do not override the person's sharing permissions.",
                "authorization_url": "https://app.smartsheet.com/b/authorize",
                "token_url": "https://api.smartsheet.com/2.0/token",
                "scopes": [
                    "READ_SHEETS",
                    "WRITE_SHEETS",
                    "READ_USERS",
                    "ADMIN_WEBHOOKS"
                ],
                "refresh": {
                    "default_lifetime_seconds": 604799
                },
                "client": {
                    "setup": [
                        "Register the Smartsheet account to use at the Developer Tools Registration page and accept the Developer Agreement.",
                        "In Smartsheet, open the Account icon, choose Developer Tools and create a developer profile.",
                        "Choose Create New App and enter the app's details.",
                        "Set the App redirect URL (also called the callback URL) to: {redirect_url}",
                        "Save, then copy the App client ID and App secret into the boxes below."
                    ]
                }
            },
            "api_token": {
                "type": "secret",
                "label": "Smartsheet API access token",
                "permissions": "Act as the Smartsheet user who owns the token, with everything that user can do. Sent as a bearer token to the Smartsheet API and to its MCP server.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API access token",
                        "secret": true,
                        "help": "Generate it in Smartsheet as described at https://help.smartsheet.com/articles/2482389-generate-API-key"
                    }
                ]
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Webhook shared secret",
                "permissions": "Proves a callback came from Smartsheet for one webhook. Grants no access to Smartsheet.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook shared secret",
                        "secret": true,
                        "help": "The sharedSecret returned when the webhook is created."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.smartsheet.com",
                    "https://developers.smartsheet.com/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.smartsheet.com/api/smartsheet/guides/advanced-topics/oauth",
                    "https://developers.smartsheet.com/api/smartsheet/guides/webhooks/webhook-callbacks"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.smartsheet.com/api/smartsheet/openapi",
                    "https://developers.smartsheet.com/api/smartsheet/openapi/users/get-current-user.md"
                ]
            },
            "events": {
                "read": "2026-12-09",
                "from": [
                    "https://developers.smartsheet.com/api/smartsheet/guides/webhooks/webhook-verification",
                    "https://developers.smartsheet.com/api/smartsheet/guides/webhooks/webhook-callbacks",
                    "https://developers.smartsheet.com/api/smartsheet/guides/webhooks/launch-a-webhook.md",
                    "https://developers.smartsheet.com/api/smartsheet/openapi/webhooks/createwebhook",
                    "https://developers.smartsheet.com/api/smartsheet/openapi/webhooks/createwebhook.md",
                    "https://developers.smartsheet.com/api/smartsheet/openapi/webhooks/updatewebhook.md",
                    "https://developers.smartsheet.com/api/smartsheet/openapi/webhooks/deletewebhook.md",
                    "https://developers.smartsheet.com/api/smartsheet/webhook-event-types.md",
                    "https://developers.smartsheet.com/_bundle/api/smartsheet/openapi.yaml"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.smartsheet.com/ai-mcp/smartsheet/install-the-smartsheet-mcp-server/manually-configure-the-mcp-server"
                ]
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "webhook.delivery_replay",
                "detail": "Managed delivery still needs a signed sheet callback and an observed retry preserving the batch nonce and item identity."
            }
        ]
    }
};
