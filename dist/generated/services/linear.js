export default {
    "format": 1,
    "id": "linear",
    "name": "Linear",
    "surfaces": {
        "webhook": {
            "protocol": "linear-hmac",
            "setup": "import"
        },
        "channel": {
            "protocol": "catalog",
            "maxReplyCharacters": 4000
        }
    },
    "reference": {
        "domain": "linear.app",
        "categories": [
            "issue-tracking"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.linear.app/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "sign_in"
                    },
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            },
            "api": {
                "type": "graphql",
                "url": "https://api.linear.app/graphql",
                "base_url": "https://api.linear.app",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "POST /graphql",
                    "body": {
                        "query": "{ viewer { id } }"
                    },
                    "account": "{data.viewer.id}"
                }
            },
            "channel": {
                "shared_conversation": {
                    "organization": "data.organization.id",
                    "viewer": "data.viewer.id",
                    "space": "data.issue.id",
                    "check": {
                        "credential": "api_key",
                        "request": "POST /graphql",
                        "static_body": {
                            "query": "query($issue: String!) { viewer { id } organization { id } issue(id: $issue) { id } }"
                        },
                        "body": {
                            "variables": {
                                "issue": "{address.space}"
                            }
                        }
                    }
                },
                "messages": [
                    {
                        "event": "Comment.create",
                        "kind": "shared",
                        "when": {
                            "{body.actor.type}": "user"
                        },
                        "id": "{body.data.id}",
                        "space": "{body.data.issueId}",
                        "sender": "{body.actor.id}",
                        "text": "{body.data.body}"
                    }
                ],
                "reply": {
                    "credential": "api_key",
                    "request": "POST /graphql",
                    "static_body": {
                        "query": "mutation($input: CommentCreateInput!) { commentCreate(input: $input) { success comment { id } } }"
                    },
                    "body": {
                        "variables": {
                            "input": {
                                "issueId": "{address.space}",
                                "body": "{text}"
                            }
                        }
                    },
                    "expect": {
                        "data.commentCreate.success": true
                    },
                    "id": "{body.data.commentCreate.comment.id}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "requires": "A workspace admin, or an OAuth app with the admin scope.",
                "setup": [
                    "In Linear, open Settings, then API, and choose New webhook.",
                    "URL: {events_url}",
                    "Give it a label, choose the teams and the kinds of data to send, and save.",
                    "Open the new webhook and copy its signing secret into the box below."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "Linear-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}",
                    "timestamp": {
                        "value": "{body.webhookTimestamp}",
                        "unit": "ms",
                        "tolerance_seconds": 60
                    }
                },
                "event_type": "{body.type}.{body.action}",
                "event_id": "{header.Linear-Delivery}",
                "event_id_from": "signed_body_without_timestamp",
                "event_account": "{body.organizationId}",
                "field_formats": {
                    "account": "uuid"
                }
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Linear",
                "permissions": "What the signed-in person can see and do in Linear. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://mcp.linear.app/mcp"
            },
            "api_key": {
                "type": "secret",
                "label": "Personal API key",
                "permissions": "Everything the key's owner can do in Linear, unless the key was created with narrower access.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal API key",
                        "secret": true,
                        "placeholder": "lin_api_...",
                        "help": "Create one in Linear's settings."
                    }
                ]
            },
            "signing_secret": {
                "type": "secret",
                "label": "Webhook signing secret",
                "permissions": "Proves an event came from Linear. Grants no access to Linear.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "help": "Shown on the webhook's detail page in Linear after you create it."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://linear.app",
                    "https://linear.app/brand",
                    "https://linear.app/docs",
                    "https://linear.app/developers.md",
                    "https://linear.app/pricing",
                    "https://linear.app/changelog.md",
                    "https://linear.app/contact.md"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://linear.app/docs/mcp"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://linear.app/developers/graphql"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://linear.app/developers/webhooks"
                ]
            },
            "channel": {
                "read": "2026-12-08",
                "from": [
                    "https://linear.app/developers/webhooks",
                    "https://linear.app/developers/graphql"
                ]
            }
        }
    }
};
