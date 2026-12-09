export default {
    "format": 1,
    "id": "synthesia",
    "name": "Synthesia",
    "reference": {
        "domain": "synthesia.io",
        "categories": [
            "video"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Synthesia Video API key",
                "permissions": "The check lists one accessible video. Select only the video read permission where key scopes are available.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Video API key",
                        "secret": true
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Synthesia MCP",
                "permissions": "The hosted tools can act on videos in your authorized workspace. Review the consent before connecting.",
                "discover": "https://mcp.synthesia.io/mcp",
                "registration": "dynamic"
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.synthesia.io/docs/video-api-reference/videos/list-videos",
                "base_url": "https://api.synthesia.io/v2",
                "headers": {
                    "Accept": "application/json"
                },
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
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.synthesia.io/v2/videos?limit=1"
                            },
                            "auth_headers": {
                                "Authorization": "fixture"
                            },
                            "response": {
                                "body": {
                                    "videos": []
                                },
                                "account": null
                            },
                            "action": "list_first_video",
                            "denied_status": 403
                        }
                    ],
                    "request": "GET /videos?limit=1",
                    "response_fields": [
                        "videos"
                    ]
                },
                "actions": [
                    {
                        "name": "list_first_video",
                        "request": "GET /videos?limit=1",
                        "response_media_type": "application/json",
                        "summary": "Read metadata for up to one accessible video."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.synthesia.io/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.synthesia.io/docs/video-api-reference/videos/list-videos",
                    "https://developers.synthesia.io/docs/scopes"
                ]
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.synthesia.io/docs/synthesia-mcp",
                    "https://mcp.synthesia.io/.well-known/oauth-protected-resource/mcp",
                    "https://login.synthesia.io/.well-known/oauth-authorization-server"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.synthesia.io/docs/verifying-synthesia-signatures",
                    "https://developers.synthesia.io/docs/webhook-events"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.synthesia_owner_video_receipt",
                "detail": "Verify a video-list response with an authorized key in a controlled workspace."
            },
            {
                "surface": "mcp",
                "needs": "mcp.synthesia_owner_consent",
                "detail": "Complete OAuth consent and tool discovery in an authorized workspace."
            },
            {
                "surface": "events",
                "needs": "events.synthesia_delivery_identity",
                "detail": "Confirm timestamp serialization, a replay-stable event identity, and owner-authorized registration and removal."
            }
        ]
    }
};
