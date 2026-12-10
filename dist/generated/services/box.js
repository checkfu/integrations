export default {
    "format": 1,
    "id": "box",
    "name": "Box",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "box.com",
        "categories": [
            "files"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.box.com",
                "registration": "preregistered",
                "accepts": [
                    {
                        "credential": "mcp_app"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/box/box-openapi/main/openapi.json",
                "document_base_url": "https://api.box.com/2.0",
                "document_operations": [
                    "get_users_me"
                ],
                "base_url": "https://api.box.com",
                "accepts": [
                    {
                        "credential": "dev_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    },
                    {
                        "credential": "oauth_app"
                    }
                ],
                "check": {
                    "request": "GET /2.0/users/me",
                    "account": "{login}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_key"
                    }
                ],
                "requires": "A Box app with webhooks enabled in the Developer Console and a signature key generated there. Use the ID of the existing webhook for account matching. Creating a webhook through the API needs the manage_webhook scope.",
                "setup": [
                    "In the Box Developer Console, open your app, then the Webhooks tab, choose Manage signature keys and generate a key. Copy the primary key into the box below.",
                    "For manual setup, use the ID of an existing Box webhook as the account field. Box includes that ID in its signed delivery body.",
                    "Update that webhook’s address to: {events_url}"
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "BOX-SIGNATURE-PRIMARY",
                    "header_format": "{signature}",
                    "signed_content": "{body}{timestamp}",
                    "timestamp": {
                        "value": "{header.BOX-DELIVERY-TIMESTAMP}",
                        "unit": "iso",
                        "tolerance_seconds": 600
                    }
                },
                "event_type": "{body.trigger}",
                "event_id": "{body.id}",
                "event_account": "{body.webhook.id}",
                "occurred_at": {
                    "value": "{body.created_at}",
                    "unit": "iso"
                },
                "examples": [
                    {
                        "name": "File upload signed with the published primary-key verifier",
                        "source": "https://developer.box.com/guides/webhooks/v2/signatures-v2",
                        "at": "2016-07-11T10:10:33-07:00",
                        "secret": "fixture-box-primary-key",
                        "headers": {
                            "BOX-DELIVERY-TIMESTAMP": "2016-07-11T10:10:33-07:00",
                            "BOX-SIGNATURE-PRIMARY": "u0Ph6cwN9L+0K0TP0+QoM1Fi/p62Jjd09++tns2/lKk="
                        },
                        "body": "{\"type\":\"webhook_event\",\"id\":\"fixture-box-event\",\"created_at\":\"2016-07-11T10:10:32-07:00\",\"trigger\":\"FILE.UPLOADED\",\"webhook\":{\"id\":\"53\",\"type\":\"webhook\"},\"created_by\":{\"type\":\"user\",\"id\":\"226067247\"},\"source\":{\"type\":\"file\",\"id\":\"73835521473\"}}",
                        "expected": {
                            "proof": "signature",
                            "event": "FILE.UPLOADED",
                            "id": "fixture-box-event",
                            "account": "53"
                        }
                    }
                ],
                "types": [
                    {
                        "type": "COLLABORATION.CREATED",
                        "summary": "A collaboration is created."
                    },
                    {
                        "type": "COLLABORATION.ACCEPTED",
                        "summary": "A collaboration is accepted."
                    },
                    {
                        "type": "COLLABORATION.REJECTED",
                        "summary": "A collaboration is rejected."
                    },
                    {
                        "type": "COLLABORATION.REMOVED",
                        "summary": "A collaboration is removed."
                    },
                    {
                        "type": "COLLABORATION.UPDATED",
                        "summary": "A collaboration is updated."
                    },
                    {
                        "type": "FILE.UPLOADED",
                        "summary": "A file is uploaded or moved to this folder."
                    },
                    {
                        "type": "FOLDER.CREATED",
                        "summary": "A folder is created."
                    },
                    {
                        "type": "FOLDER.RENAMED",
                        "summary": "A folder is renamed."
                    },
                    {
                        "type": "FOLDER.DOWNLOADED",
                        "summary": "A folder is downloaded."
                    },
                    {
                        "type": "FOLDER.RESTORED",
                        "summary": "A folder is restored from trash."
                    },
                    {
                        "type": "FOLDER.DELETED",
                        "summary": "A folder is permanently removed."
                    },
                    {
                        "type": "FOLDER.COPIED",
                        "summary": "A folder is copied."
                    },
                    {
                        "type": "FOLDER.MOVED",
                        "summary": "A folder is moved to a different folder."
                    },
                    {
                        "type": "FOLDER.TRASHED",
                        "summary": "A folder is moved to trash."
                    },
                    {
                        "type": "DOCGEN_DOCUMENT_GENERATION_FAILED",
                        "summary": "Doc Gen failed to generate a document."
                    },
                    {
                        "type": "DOCGEN_DOCUMENT_GENERATION_STARTED",
                        "summary": "Doc Gen started to create a document."
                    },
                    {
                        "type": "DOCGEN_DOCUMENT_GENERATION_SUCCEEDED",
                        "summary": "Doc Gen succeeded to create a document."
                    },
                    {
                        "type": "COMMENT.CREATED",
                        "summary": "A comment object is created."
                    },
                    {
                        "type": "COMMENT.UPDATED",
                        "summary": "A comment object is edited."
                    },
                    {
                        "type": "COMMENT.DELETED",
                        "summary": "A comment object is removed."
                    },
                    {
                        "type": "FILE.PREVIEWED",
                        "summary": "A file is previewed."
                    },
                    {
                        "type": "FILE.DOWNLOADED",
                        "summary": "A file is downloaded."
                    },
                    {
                        "type": "FILE.TRASHED",
                        "summary": "A file is moved to trash."
                    },
                    {
                        "type": "FILE.DELETED",
                        "summary": "A file is permanently deleted."
                    },
                    {
                        "type": "FILE.RESTORED",
                        "summary": "A file is restored from trash."
                    },
                    {
                        "type": "FILE.COPIED",
                        "summary": "A file is copied."
                    },
                    {
                        "type": "FILE.MOVED",
                        "summary": "A file is moved from one folder to another."
                    },
                    {
                        "type": "FILE.LOCKED",
                        "summary": "A file is locked."
                    },
                    {
                        "type": "FILE.UNLOCKED",
                        "summary": "A file is unlocked."
                    },
                    {
                        "type": "FILE.RENAMED",
                        "summary": "A file is renamed."
                    },
                    {
                        "type": "METADATA_INSTANCE.CREATED",
                        "summary": "A new metadata template instance is associated with a file or folder."
                    },
                    {
                        "type": "METADATA_INSTANCE.UPDATED",
                        "summary": "An attribute (value) is updated/deleted for an existing metadata template instance associated with a file or folder."
                    },
                    {
                        "type": "METADATA_INSTANCE.DELETED",
                        "summary": "An existing metadata template instance associated with a file or folder is deleted."
                    },
                    {
                        "type": "SHARED_LINK.DELETED",
                        "summary": "A shared link is deleted."
                    },
                    {
                        "type": "SHARED_LINK.CREATED",
                        "summary": "A shared link is created."
                    },
                    {
                        "type": "SHARED_LINK.UPDATED",
                        "summary": "A shared link is updated."
                    },
                    {
                        "type": "TASK_ASSIGNMENT.CREATED",
                        "summary": "A task is created."
                    },
                    {
                        "type": "TASK_ASSIGNMENT.UPDATED",
                        "summary": "A task assignment is changed."
                    },
                    {
                        "type": "SIGN_REQUEST.COMPLETED",
                        "summary": "A sign request is completed."
                    },
                    {
                        "type": "SIGN_REQUEST.DECLINED",
                        "summary": "A sign request is declined."
                    },
                    {
                        "type": "SIGN_REQUEST.EXPIRED",
                        "summary": "A sign request is expired."
                    },
                    {
                        "type": "SIGN_REQUEST.SIGNER_EMAIL_BOUNCED",
                        "summary": "A signer's email is bounced."
                    },
                    {
                        "type": "SIGN_REQUEST.SIGNER_SIGNED",
                        "summary": "A sign request is signed by a particular signer."
                    },
                    {
                        "type": "SIGN_REQUEST.SIGNATURE_REQUESTED",
                        "summary": "A signature is requested from a signer."
                    },
                    {
                        "type": "SIGN_REQUEST.ERROR_FINALIZING",
                        "summary": "An error occurred while finalizing a sign request."
                    },
                    {
                        "type": "WEBHOOK.DELETED",
                        "summary": "A webhook is deleted."
                    }
                ],
                "subscribe": {
                    "credential": "oauth_app",
                    "request": "POST /2.0/webhooks",
                    "inputs": [
                        {
                            "id": "target_id",
                            "label": "File or folder ID",
                            "pattern": "^[1-9][0-9]*$",
                            "help": "The ID of the file or folder to watch; Box does not allow a webhook on the root folder (ID 0). Webhooks on a folder also cover its sub-folders."
                        },
                        {
                            "id": "target_type",
                            "label": "Item type",
                            "placeholder": "folder",
                            "pattern": "^(file|folder)$",
                            "help": "Enter file or folder."
                        }
                    ],
                    "body": {
                        "target": {
                            "id": "{target_id}",
                            "type": "{target_type}"
                        },
                        "address": "{events_url}",
                        "triggers": "{types}"
                    },
                    "secret": {
                        "held": true
                    },
                    "id": "{id}",
                    "unsubscribe": "DELETE /2.0/webhooks/{subscription_id}",
                    "response_callback_url": "address",
                    "response_events": "triggers",
                    "response_example": {
                        "source": "https://developer.box.com/reference/post-webhooks",
                        "request_url": "https://example.com/webhooks",
                        "request_events": [
                            "FILE.UPLOADED"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.box.com/2.0/webhooks",
                            "inputs": {
                                "target_id": "1231232",
                                "target_type": "file"
                            },
                            "body": {
                                "target": {
                                    "id": "1231232",
                                    "type": "file"
                                },
                                "address": "https://example.com/webhooks",
                                "triggers": [
                                    "FILE.UPLOADED"
                                ]
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.box.com/2.0/webhooks/11446498"
                        },
                        "body": {
                            "id": "11446498",
                            "type": "webhook",
                            "target": {
                                "id": "1231232",
                                "type": "file"
                            },
                            "address": "https://example.com/webhooks",
                            "triggers": [
                                "FILE.UPLOADED"
                            ]
                        }
                    },
                    "expect": {
                        "type": "webhook"
                    }
                }
            }
        },
        "credentials": {
            "mcp_app": {
                "type": "oauth",
                "label": "Sign in with your own Box MCP integration",
                "permissions": "The Box files and folders the signed-in person can already view or edit, read and changed through the MCP tools, limited to the access scopes the administrator chose when creating the integration credentials. Box says users can only reach content they already have permission to view or edit. This sign-in is for the MCP server; the docgen scope needs an Enterprise Advanced license.",
                "authorization_url": "https://account.box.com/api/oauth2/authorize",
                "token_url": "https://api.box.com/oauth2/token",
                "scopes": [
                    "root_readwrite",
                    "ai.readwrite",
                    "docgen.readwrite"
                ],
                "client": {
                    "setup": [
                        "A Box administrator turns on MCP in the Admin Console.",
                        "In the Admin Console, open Integrations, search for Box MCP server and click Configure.",
                        "Under Additional Configuration, click Add Integration Credentials and save the integration.",
                        "Copy the generated Client ID and Client Secret into the boxes below.",
                        "Enter this as the Redirect URI: {redirect_url}",
                        "Select the access scopes root_readwrite, ai.readwrite and docgen.readwrite (docgen needs an Enterprise Advanced license). Box says the scopes define the maximum set of actions."
                    ]
                }
            },
            "dev_token": {
                "type": "secret",
                "label": "Developer token",
                "permissions": "Access to Box through the API as the person who was signed in to the Developer Console when the token was generated. It lapses 60 minutes after it is issued and cannot be refreshed, and Box says it is meant only for development and testing. Explicitly revoking it in the Developer Console deletes all webhooks the app created.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Developer token",
                        "secret": true,
                        "help": "In the Box Developer Console, select your app, open the Configuration tab and choose Generate Developer Token."
                    }
                ]
            },
            "oauth_app": {
                "type": "oauth",
                "label": "Sign in with your own Box OAuth 2.0 app",
                "permissions": "Access to Box through the API as the person who signs in, within the application scopes enabled for the app in the Developer Console. Creating webhooks needs the manage_webhook scope (Box describes it as creating webhooks programmatically through the API).",
                "authorization_url": "https://account.box.com/api/oauth2/authorize",
                "token_url": "https://api.box.com/oauth2/token",
                "scopes": [],
                "client": {
                    "setup": [
                        "In the Box Developer Console, create a Custom App that uses User Authentication (OAuth 2.0).",
                        "Copy the Client ID and Client Secret into the boxes below.",
                        "Add this as a redirect URI in the app's configuration: {redirect_url}",
                        "Enable the application scopes you need, including manage_webhook if webhooks are to be created through the API."
                    ]
                },
                "refresh": {
                    "rotates": true
                }
            },
            "webhook_key": {
                "type": "secret",
                "label": "Webhook signature key",
                "permissions": "Shows that an event came from a Box webhook of your app. Grants no access to Box. Anyone who holds the key can send events that are accepted.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Primary signature key",
                        "secret": true,
                        "help": "In the Box Developer Console, open your app, then the Webhooks tab, choose Manage signature keys and then Generate Key. Box keeps two keys, a primary and a secondary; enter the primary one."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.box.com/",
                    "https://www.box.com/about-us/press",
                    "https://www.box.com/pricing",
                    "https://www.box.com/legal/termsofservice",
                    "https://developer.box.com/",
                    "https://developer.box.com/reference/",
                    "https://status.box.com"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.box.com/guides/authentication/tokens/developer-tokens",
                    "https://developer.box.com/guides/authentication/oauth2/without-sdk",
                    "https://developer.box.com/guides/authentication/oauth2/without-sdk.md",
                    "https://developer.box.com/guides/authentication/tokens/refresh",
                    "https://developer.box.com/reference/post-oauth2-token"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.box.com/guides/box-mcp",
                    "https://developer.box.com/guides/box-mcp/setup"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://raw.githubusercontent.com/box/box-openapi/main/openapi.json",
                    "https://developer.box.com/reference/get-users-me"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "quote": "append the bytes of the payload body first",
                "from": [
                    "https://developer.box.com/guides/webhooks/v2",
                    "https://developer.box.com/guides/webhooks/v2/signatures-v2",
                    "https://developer.box.com/guides/webhooks/triggers",
                    "https://developer.box.com/reference/post-webhooks.md",
                    "https://developer.box.com/reference/delete-webhooks-id.md",
                    "https://developer.box.com/guides/webhooks/v2/create-v2.md",
                    "https://developer.box.com/guides/webhooks.md",
                    "https://developer.box.com/guides/box-sign/webhooks.md",
                    "https://developer.box.com/guides/docgen/docgen-getting-started.md"
                ]
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.box_primary_rotation",
                "detail": "Verify live delivery and primary key rotation on a scoped Box app. Manual setup binds an existing webhook ID. Managed creation needs a safe way to bind the new ID from the registration receipt. Box restricts triggers by item type, and its API reference and product guides disagree on some Sign event names."
            }
        ]
    }
};
