export default {
    "format": 1,
    "id": "notion",
    "name": "Notion",
    "surfaces": {
        "webhook": {
            "protocol": "notion-hmac",
            "setup": "challenge"
        }
    },
    "reference": {
        "domain": "notion.com",
        "categories": [
            "documents"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.notion.com/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/makenotion/notion-mcp-server/9a8a94cdfaaaac98fa5a7023ad76257bbd26ed3e/scripts/notion-openapi.json",
                "base_url": "https://api.notion.com",
                "headers": {
                    "Notion-Version": "2025-09-03"
                },
                "reads": [
                    "post-search",
                    "query-data-source"
                ],
                "accepts": [
                    {
                        "credential": "integration_secret",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v1/users/me",
                    "account": "{name}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "verification_token"
                    }
                ],
                "requires": "The integration must have access to the pages that change. Comment events also need the comment read capability.",
                "setup": [
                    "Open your integration at app.notion.com/developers/connections and go to the Webhooks tab.",
                    "Choose Create a subscription and enter this URL: {events_url}",
                    "Select the event types and create the subscription.",
                    "Notion sends a one-time verification token here. Copy it from this page.",
                    "Back in Notion, choose Verify, paste the token, and confirm."
                ],
                "handshake": {
                    "when": {
                        "method": "POST",
                        "body_field": "verification_token",
                        "exact_body": true
                    },
                    "capture": {
                        "value": "{body.verification_token}",
                        "credential": "verification_token",
                        "field": "token"
                    }
                },
                "by_hand": true,
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-Notion-Signature",
                    "header_format": "sha256={signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{body.type}",
                "event_id": "{body.id}",
                "event_account": "{body.workspace_id}",
                "field_formats": {
                    "id": "uuid",
                    "account": "uuid"
                },
                "types": [
                    {
                        "type": "page.content_updated",
                        "summary": "Triggered when the content of a page changes, for example adding or removing a block on the page."
                    },
                    {
                        "type": "page.created",
                        "summary": "Triggered when a new page is created."
                    },
                    {
                        "type": "page.deleted",
                        "summary": "Triggered when a page is moved to the trash."
                    },
                    {
                        "type": "page.locked",
                        "summary": "Triggered when a page is locked from editing."
                    },
                    {
                        "type": "page.moved",
                        "summary": "Triggered when a page is moved to another location."
                    },
                    {
                        "type": "page.properties_updated",
                        "summary": "Triggered when a page's property is updated."
                    },
                    {
                        "type": "page.undeleted",
                        "summary": "Triggered when a page is restored from the trash."
                    },
                    {
                        "type": "page.unlocked",
                        "summary": "Triggered when a page is unlocked."
                    },
                    {
                        "type": "page.permissions_updated",
                        "summary": "Triggered when a page's sharing or access settings change, such as sharing it to the web. Only sent to subscriptions that select it."
                    },
                    {
                        "type": "page.transcription_block.transcript_deleted",
                        "summary": "Triggered when a transcript is deleted from a page's transcription block."
                    },
                    {
                        "type": "database.content_updated",
                        "summary": "Triggered when a database's content is updated, for example adding or removing a child page. Deprecated in the 2025-09-03 API version."
                    },
                    {
                        "type": "database.created",
                        "summary": "Triggered when a new database is created."
                    },
                    {
                        "type": "database.deleted",
                        "summary": "Triggered when a database is moved to the trash."
                    },
                    {
                        "type": "database.moved",
                        "summary": "Triggered when a database is moved to another location."
                    },
                    {
                        "type": "database.schema_updated",
                        "summary": "Triggered when a database's schema is updated, for example adding or removing a database property. Deprecated in the 2025-09-03 API version."
                    },
                    {
                        "type": "database.undeleted",
                        "summary": "Triggered when a database is restored from the trash."
                    },
                    {
                        "type": "data_source.content_updated",
                        "summary": "Triggered when a data source's content is updated, for example adding or removing a child page. New in the 2025-09-03 API version."
                    },
                    {
                        "type": "data_source.created",
                        "summary": "Triggered when a new data source is created within an existing database. New in the 2025-09-03 API version."
                    },
                    {
                        "type": "data_source.deleted",
                        "summary": "Triggered when a data source is moved to the trash. New in the 2025-09-03 API version."
                    },
                    {
                        "type": "data_source.moved",
                        "summary": "Triggered when a data source is moved to another database. New in the 2025-09-03 API version."
                    },
                    {
                        "type": "data_source.schema_updated",
                        "summary": "Triggered when a data source's schema is updated, for example adding or removing a database property. New in the 2025-09-03 API version."
                    },
                    {
                        "type": "data_source.undeleted",
                        "summary": "Triggered when a data source is restored from the trash. New in the 2025-09-03 API version."
                    },
                    {
                        "type": "comment.created",
                        "summary": "Triggered when a new comment or suggested edit is added to a page or block."
                    },
                    {
                        "type": "comment.deleted",
                        "summary": "Triggered when a comment is deleted."
                    },
                    {
                        "type": "comment.updated",
                        "summary": "Triggered when a comment is edited, or when a file attached to the comment in the Notion app finishes uploading."
                    },
                    {
                        "type": "view.created",
                        "summary": "Triggered when a database view is created. New in the 2025-09-03 API version."
                    },
                    {
                        "type": "view.updated",
                        "summary": "Triggered when a database view is updated. New in the 2025-09-03 API version."
                    },
                    {
                        "type": "view.deleted",
                        "summary": "Triggered when a database view is deleted. New in the 2025-09-03 API version."
                    },
                    {
                        "type": "file_upload.created",
                        "summary": "Triggered when a file upload is created."
                    },
                    {
                        "type": "file_upload.completed",
                        "summary": "Triggered when a file upload completes."
                    },
                    {
                        "type": "file_upload.expired",
                        "summary": "Triggered when a file upload expires."
                    },
                    {
                        "type": "file_upload.upload_failed",
                        "summary": "Triggered when a file upload fails."
                    }
                ]
            },
            "cli": [
                {
                    "name": "Notion CLI",
                    "command": "ntn",
                    "install": [
                        {
                            "manager": "npm",
                            "package": "ntn",
                            "version": "0.23.31"
                        }
                    ],
                    "credential": "integration_secret",
                    "env": "NOTION_API_TOKEN",
                    "hosts": [
                        "api.notion.com"
                    ]
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Notion",
                "permissions": "The pages and databases the signed-in person chooses to share. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://mcp.notion.com/mcp"
            },
            "integration_secret": {
                "type": "secret",
                "label": "Internal integration secret",
                "permissions": "Only the pages and databases shared with the integration, and only the capabilities (read, update, insert, comments) switched on for it in Notion.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Internal integration secret",
                        "secret": true,
                        "placeholder": "ntn_...",
                        "help": "Create an internal integration at notion.so/profile/integrations and copy its secret."
                    }
                ]
            },
            "verification_token": {
                "type": "secret",
                "label": "Webhook verification token",
                "permissions": "Proves an event came from Notion. Grants no access to Notion.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Verification token",
                        "secret": true,
                        "help": "Notion sends this once when the subscription is created. It is captured for you."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.notion.com/",
                    "https://www.notion.com/about",
                    "https://www.notion.com/help",
                    "https://www.notion.com/pricing",
                    "https://developers.notion.com/guides/notion-api/quick-start.md",
                    "https://developers.notion.com/reference/intro.md",
                    "https://developers.notion.com/page/changelog",
                    "https://www.notion-status.com",
                    "https://notion.notion.site/Notion-s-brand-usage-guidelines-How-to-use-Notion-s-brand-in-your-marketing-689045e1761348f887a3c5c80295e00f"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.notion.com/guides/mcp/get-started-with-mcp"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.notion.com/reference/versioning",
                    "https://developers.notion.com/reference/get-self",
                    "https://developers.notion.com/reference/authentication",
                    "https://developers.notion.com/reference/post-search.md",
                    "https://developers.notion.com/reference/query-a-data-source.md",
                    "https://raw.githubusercontent.com/makenotion/notion-mcp-server/9a8a94cdfaaaac98fa5a7023ad76257bbd26ed3e/scripts/notion-openapi.json"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.notion.com/reference/webhooks",
                    "https://developers.notion.com/reference/webhooks-events-delivery"
                ]
            },
            "cli": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.notion.com/cli/get-started/overview",
                    "https://developers.notion.com/cli/get-started/installation",
                    "https://developers.notion.com/cli/get-started/authentication",
                    "https://developers.notion.com/cli/guides/api-requests",
                    "https://developers.notion.com/cli/reference/commands.md",
                    "https://developers.notion.com/guides/connections-and-tokens/personal-access-tokens.md"
                ]
            }
        }
    }
};
