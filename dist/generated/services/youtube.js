export default {
    "format": 1,
    "id": "youtube",
    "name": "YouTube",
    "reference": {
        "domain": "youtube.com",
        "categories": [
            "video"
        ],
        "surfaces": {
            "api": {
                "type": "discovery",
                "description": "https://youtube.googleapis.com/$discovery/rest?version=v3",
                "base_url": "https://youtube.googleapis.com",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ],
                "check": {
                    "request": "GET /youtube/v3/channels?part=snippet&mine=true",
                    "account": "{items.0.snippet.title}"
                }
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth",
                "label": "Sign in with Google, using your own OAuth client",
                "permissions": "As the person who signs in: read their YouTube account (youtube.readonly: \"View your YouTube account\", in Google's words), including their channel, playlists and liked videos, and read public videos, channels and playlists. The Discovery document lists no write method (uploads, ratings, comments, playlist changes) under this scope, so those tools need a wider scope that this entry does not ask for.",
                "authorization_url": "https://accounts.google.com/o/oauth2/v2/auth",
                "token_url": "https://oauth2.googleapis.com/token",
                "scopes": [
                    "https://www.googleapis.com/auth/youtube.readonly"
                ],
                "authorization_params": {
                    "access_type": "offline"
                },
                "client": {
                    "setup": [
                        "In the Google Cloud console, create or choose a project, then open the API Library and enable the YouTube Data API v3.",
                        "In Google Auth Platform, configure the OAuth consent screen and add the scope https://www.googleapis.com/auth/youtube.readonly.",
                        "In Google Auth Platform, Clients, choose Create client and set the application type to Web application.",
                        "Add this authorized redirect URI: {redirect_url}",
                        "Create the client, then copy its client ID and client secret into the boxes below."
                    ]
                }
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://about.youtube/",
                    "https://brand.youtube/",
                    "https://developers.google.com/youtube/data",
                    "https://developers.google.com/youtube/terms/branding-guidelines"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.google.com/youtube/data/guides/authentication",
                    "https://developers.google.com/identity/protocols/oauth2/web-server"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://youtube.googleapis.com/$discovery/rest?version=v3"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.google.com/youtube/data/guides/push_notifications",
                    "https://pubsubhubbub.github.io/PubSubHubbub/pubsubhubbub-core-0.4.html"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.cloud.google.com/mcp/supported-products",
                    "https://developers.google.com/workspace/guides/configure-mcp-servers"
                ]
            }
        }
    }
};
