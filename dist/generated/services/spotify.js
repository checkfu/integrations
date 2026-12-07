export default {
    "format": 1,
    "id": "spotify",
    "name": "Spotify",
    "reference": {
        "domain": "spotify.com",
        "categories": [
            "streaming"
        ],
        "credentials": {
            "app": {
                "type": "client_credentials",
                "label": "Spotify app client ID and secret",
                "permissions": "The app token can read public Spotify catalog data without any user scopes.",
                "token_url": "https://accounts.spotify.com/api/token",
                "client_auth": "client_secret_basic",
                "scopes": [],
                "client": {
                    "setup": [
                        "Create a Web API app in the Spotify Developer Dashboard.",
                        "Copy the app's client ID and client secret from its settings.",
                        "Keep an active Spotify Premium subscription on the app owner's account when using Development Mode."
                    ]
                }
            }
        },
        "settings": [
            {
                "id": "artist_id",
                "label": "Spotify artist ID",
                "help": "The Spotify ID of a public artist to use for the credential check."
            }
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developer.spotify.com/documentation/web-api/reference",
                "base_url": "https://api.spotify.com/v1",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "app",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {access_token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /artists/{artist_id}",
                    "expect": {
                        "type": "artist"
                    }
                }
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.spotify.com/documentation/web-api/tutorials/client-credentials-flow",
                    "https://developer.spotify.com/documentation/web-api/tutorials/getting-started"
                ],
                "quote": "Authorization: Basic <base64 encoded client_id:client_secret>"
            },
            "token_endpoint": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.spotify.com/documentation/web-api/tutorials/client-credentials-flow"
                ],
                "quote": "https://accounts.spotify.com/api/token"
            },
            "development_mode": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.spotify.com/documentation/web-api/tutorials/february-2026-migration-guide"
                ]
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.spotify.com/documentation/web-api/concepts/api-calls",
                    "https://developer.spotify.com/documentation/web-api/reference/get-an-artist"
                ]
            },
            "openapi": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.spotify.com/documentation/web-api/tutorials/building-with-ai",
                    "https://developer.spotify.com/reference/web-api/open-api-schema.yaml"
                ]
            },
            "agent_use": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.spotify.com/policy"
                ],
                "quote": "otherwise ingest Spotify Content into a machine learning or AI model"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.spotify.com/documentation/web-api/reference",
                    "https://developer.spotify.com/documentation/web-playback-sdk/reference"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.spotify.com/documentation/web-api/tutorials/building-with-ai"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.spotify_ai_content",
                "detail": "Spotify's developer policy restricts ingesting Spotify Content into AI models. The catalog supplies an app credential check and omits agent tools and OpenAPI import for this service."
            },
            {
                "surface": "events",
                "needs": "events.vendor_webhook",
                "detail": "Spotify documents local Web Playback SDK event listeners. A Spotify Web API webhook remains unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.vendor_endpoint",
                "detail": "Spotify's developer guide for AI tools documents the Web API and OpenAPI spec. A first-party MCP endpoint for external clients remains unverified."
            }
        ]
    }
};
