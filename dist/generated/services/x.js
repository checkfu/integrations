export default {
    "format": 1,
    "id": "x",
    "name": "X",
    "reference": {
        "domain": "x.com",
        "categories": [
            "social"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://api.x.com/mcp",
                "registration": "preregistered",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    },
                    {
                        "credential": "app_bearer",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://docs.x.com/openapi.json",
                "document_operations": [
                    "getUsersMe"
                ],
                "document_response_schemas": false,
                "base_url": "https://api.x.com",
                "accepts": [
                    {
                        "credential": "oauth_app"
                    }
                ],
                "check": {
                    "request": "GET /2/users/me",
                    "account": "{data.username}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "requires": "An X app with OAuth 2.0 enabled, and an Account Activity subscription for the user whose events are wanted.",
                "setup": [
                    "Register the webhook with POST /2/webhooks, sending a JSON body with the url set to {events_url}, using the app's Bearer token.",
                    "X sends a GET with a crc_token query value, and expects JSON holding response_token, the base64 HMAC-SHA256 of the crc_token under the client secret, prefixed with sha256=. This catalog cannot answer it yet, so see the gap on events.",
                    "Subscribe the user to the webhook with POST /2/account_activity/webhooks/:webhook_id/subscriptions/all, which needs the user's OAuth 1.0a tokens.",
                    "Copy the app's OAuth 2.0 client secret into the box below."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "X-Twitter-Webhooks-Signature-OAuth2",
                    "header_format": "sha256={signature}",
                    "signed_content": "{body}"
                },
                "type_from_key": {
                    "in": "body",
                    "keys": [
                        "tweet_create_events",
                        "favorite_events",
                        "follow_events",
                        "unfollow_events",
                        "block_events",
                        "unblock_events",
                        "mute_events",
                        "unmute_events",
                        "user_event",
                        "direct_message_events",
                        "direct_message_indicate_typing_events",
                        "direct_message_mark_read_events",
                        "tweet_delete_events"
                    ]
                },
                "types": [
                    {
                        "type": "tweet_create_events",
                        "summary": "Post status for Posts, Retweets, Replies, @mentions, Quote Tweets, or Retweet of Quote Tweets."
                    },
                    {
                        "type": "favorite_events",
                        "summary": "Like event with user and target."
                    },
                    {
                        "type": "follow_events",
                        "summary": "Follow event with user and target."
                    },
                    {
                        "type": "unfollow_events",
                        "summary": "Unfollow event with user and target."
                    },
                    {
                        "type": "block_events",
                        "summary": "Block event with user and target."
                    },
                    {
                        "type": "unblock_events",
                        "summary": "Unblock event with user and target."
                    },
                    {
                        "type": "mute_events",
                        "summary": "Mute event with user and target."
                    },
                    {
                        "type": "unmute_events",
                        "summary": "Unmute event with user and target."
                    },
                    {
                        "type": "user_event",
                        "summary": "Revoke events when a user removes app authorization (subscription auto-deleted)."
                    },
                    {
                        "type": "direct_message_events",
                        "summary": "DM status for sent or received messages."
                    },
                    {
                        "type": "direct_message_indicate_typing_events",
                        "summary": "DM typing event with user and target."
                    },
                    {
                        "type": "direct_message_mark_read_events",
                        "summary": "DM read event with user and target."
                    },
                    {
                        "type": "tweet_delete_events",
                        "summary": "Notice of deleted Posts for compliance."
                    }
                ]
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.handshake_computed_response",
                "detail": "X sends a GET with a crc_token and expects response_token, the base64 HMAC-SHA256 of it under the client secret, prefixed with sha256=. A handshake cannot compute one, so X never validates the address."
            },
            {
                "surface": "events",
                "needs": "events.subscribe_several_ways",
                "detail": "A webhook is registered with POST /2/webhooks, but users are then subscribed through a separate Account Activity request that needs OAuth 1.0a tokens, and the delete request was not read, so no subscribe is written."
            }
        ],
        "credentials": {
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with your X app (MCP server)",
                "permissions": "What the signed-in X account can do through the tools the MCP server offers, limited to the scopes the sign-in is granted. X keeps one live grant per app and user, so signing in from a second client with the same app revokes the first client's tokens. This sign-in works on the MCP server only.",
                "discover": "https://api.x.com/mcp",
                "registration": "pre_registered",
                "client": {
                    "setup": [
                        "In the X Developer Console, create an app (or open an existing one).",
                        "In the app's authentication settings, turn on OAuth 2.0.",
                        "Add this callback URL: {redirect_url}",
                        "Copy the app's OAuth 2.0 Client ID (and, for a confidential app, its Client Secret) into the boxes below."
                    ]
                }
            },
            "oauth_app": {
                "type": "oauth",
                "label": "Sign in with your own X app",
                "permissions": "Access to X as the person who signs in, limited to the scopes granted. With offline.access the pass can be renewed without asking again. This sign-in works on the API only.",
                "authorization_url": "https://x.com/i/oauth2/authorize",
                "token_url": "https://api.x.com/2/oauth2/token",
                "scopes": [
                    "tweet.read",
                    "tweet.write",
                    "tweet.moderate.write",
                    "users.read",
                    "users.email",
                    "follows.read",
                    "follows.write",
                    "offline.access",
                    "space.read",
                    "mute.read",
                    "mute.write",
                    "like.read",
                    "like.write",
                    "list.read",
                    "list.write",
                    "block.read",
                    "block.write",
                    "bookmark.read",
                    "bookmark.write",
                    "dm.read",
                    "dm.write",
                    "media.write",
                    "broadcast.read",
                    "broadcast.write"
                ],
                "client_auth": "client_secret_basic",
                "client": {
                    "setup": [
                        "In the X Developer Console, create an app (or open an existing one).",
                        "In the app's authentication settings, turn on OAuth 2.0 and choose the app type (a confidential app gets a client secret).",
                        "Add this callback URL: {redirect_url}",
                        "Copy the app's OAuth 2.0 Client ID and Client Secret into the boxes below."
                    ]
                }
            },
            "app_bearer": {
                "type": "secret",
                "label": "App-only Bearer token",
                "permissions": "Read access to publicly available information on X as the app, with no user context. It cannot act as any account. On the MCP server it gives read-only access.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Bearer token",
                        "secret": true,
                        "help": "Generated for your app in the X Developer Console."
                    }
                ]
            },
            "webhook_secret": {
                "type": "secret",
                "label": "App client secret (webhook signing)",
                "permissions": "The app's OAuth 2.0 client secret signs every webhook delivery and the CRC response. Anyone holding it can also sign in as the app, so treat it as the app's own secret. It is not the App-only Bearer token.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "OAuth 2.0 client secret",
                        "secret": true,
                        "help": "Shown in the X Developer Console under your app's keys and tokens. The OAuth 1.0 consumer secret signs the legacy header instead."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.x.com/overview",
                    "https://docs.x.com/x-api/introduction.md",
                    "https://docs.x.com/x-api/getting-started/pricing.md",
                    "https://docs.x.com/make-your-first-request.md",
                    "https://docs.x.com/changelog"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.x.com/fundamentals/authentication/oauth-2-0/authorization-code.md",
                    "https://docs.x.com/tools/mcp.md",
                    "https://docs.x.com/fundamentals/authentication/overview.md"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.x.com/tools/mcp.md"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.x.com/openapi.json",
                    "https://docs.x.com/x-api/users/get-my-user",
                    "https://docs.x.com/x-api/users/get-my-user.md",
                    "https://docs.x.com/x-api/webhooks/create-webhook.md"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.x.com/x-api/webhooks/introduction.md",
                    "https://docs.x.com/x-api/webhooks/quickstart.md",
                    "https://docs.x.com/x-api/account-activity/introduction.md"
                ]
            }
        }
    }
};
