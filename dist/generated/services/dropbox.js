export default {
    "format": 1,
    "id": "dropbox",
    "name": "Dropbox",
    "reference": {
        "domain": "dropbox.com",
        "categories": [
            "files"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.dropbox.com/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "actions",
                "base_url": "https://api.dropboxapi.com",
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "POST /2/users/get_current_account",
                    "account": "{name.display_name}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "app_secret"
                    }
                ],
                "requires": "A Dropbox app with the webhook address added in the Developer Console. Notifications are sent only for accounts connected to the app through OAuth, and for a scoped app the person must have authorized files.metadata.read.",
                "by_hand": true,
                "setup": [
                    "In the Dropbox Developer Console, open your app and its Settings tab.",
                    "In the Webhooks section, enter this as the full URI and click Add webhook: {events_url}",
                    "Dropbox sends a GET request with a challenge to the address; it must answer for the webhook to be added.",
                    "Copy the app secret from the same Settings tab into the box below."
                ],
                "handshake": {
                    "when": {
                        "method": "GET",
                        "query": "challenge"
                    },
                    "respond": {
                        "status": 200,
                        "headers": {
                            "Content-Type": "text/plain",
                            "X-Content-Type-Options": "nosniff"
                        },
                        "body": "{query.challenge}"
                    }
                },
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-Dropbox-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "event_type": "list_folder",
                "deliveries_repeat": true,
                "types": [
                    {
                        "type": "list_folder",
                        "summary": "Files changed for the listed accounts and users; the notification names them, and the changes are read with /files/list_folder/continue."
                    }
                ]
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Dropbox",
                "permissions": "The files, sharing links, file requests and Paper docs the signed-in person can already reach in Dropbox, read and changed through the MCP tools. Dropbox says the server acts through the authenticated account. This sign-in works on the MCP server only. A Dropbox admin may restrict which apps people can register or connect.",
                "discover": "https://mcp.dropbox.com/mcp",
                "token_url": "https://api.dropboxapi.com/oauth2/token",
                "client": {
                    "setup": [
                        "In the Dropbox App Console (dropbox.com/developers/apps), create an app with Scoped access and Full Dropbox access.",
                        "Enable the file, sharing, account and file request permissions.",
                        "Add this as a redirect URI in the app's OAuth 2 settings: {redirect_url}",
                        "Copy the app key and app secret into the boxes below. If you add a scope later, reconnect to the server."
                    ]
                }
            },
            "app_secret": {
                "type": "secret",
                "label": "App secret",
                "permissions": "Proves a notification came from Dropbox. The app secret is also what the app uses to prove itself when it signs in, so keep it private: anyone who holds it can send notifications that are accepted.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "App secret",
                        "secret": true,
                        "help": "In the Dropbox App Console, open your app and its Settings tab. The app secret is shown next to the app key."
                    }
                ]
            },
            "access_token": {
                "type": "secret",
                "label": "Dropbox access token",
                "permissions": "Everything the token's app and scopes allow in the owner's Dropbox, through requests the app writes itself. Dropbox says a token made with Generate access token is short-lived; a person signing in with the OAuth flow gets longer access.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "In the Dropbox App Console, open your app, then its Settings tab, and click Generate access token in the OAuth 2 section. The app needs the permissions its requests use."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.dropbox.com/",
                    "https://www.dropbox.com/branding",
                    "https://brand.dropbox.com/",
                    "https://docs.dropboxapi.com/dropbox-api/docs/developer-resources/branding-guide.md",
                    "https://help.dropbox.com/"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://help.dropbox.com/integrations/connect-dropbox-mcp-server"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.dropboxapi.com/dropbox-api/docs/get-started/authorization",
                    "https://docs.dropboxapi.com/dropbox-api/docs/oauth",
                    "https://help.dropbox.com/integrations/connect-dropbox-mcp-server"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.dropboxapi.com/dropbox-api/docs/webhooks"
                ]
            },
            "api": {
                "read": "2026-11-30",
                "from": [
                    "https://docs.dropboxapi.com/dropbox-api/docs/get-started/authorization.md",
                    "https://docs.dropboxapi.com/dropbox-api/docs/get-started/quick-start.md",
                    "https://docs.dropboxapi.com/dropbox-api/api-reference/user-endpoints/users/get-current-account.md"
                ]
            }
        }
    }
};
