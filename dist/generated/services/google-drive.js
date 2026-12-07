export default {
    "format": 1,
    "id": "google-drive",
    "name": "Google Drive",
    "reference": {
        "domain": "google.com",
        "categories": [
            "storage"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://drivemcp.googleapis.com/mcp/v1",
                "registration": "preregistered",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "discovery",
                "description": "https://www.googleapis.com/discovery/v1/apis/drive/v3/rest",
                "base_url": "https://www.googleapis.com",
                "accepts": [
                    {
                        "credential": "api_sign_in"
                    }
                ],
                "check": {
                    "request": "GET /drive/v3/about?fields=user",
                    "account": "{user.emailAddress}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "channel_token"
                    }
                ],
                "requires": "A Google account that can read the file or changes, and an OAuth access token allowed to call the Drive API's watch methods.",
                "setup": [
                    "Pick a channel token: any text up to 256 characters, and enter it in the box below.",
                    "Send POST https://www.googleapis.com/drive/v3/files/FILE_ID/watch (one file) or POST https://www.googleapis.com/drive/v3/changes/watch (all changes) with an OAuth bearer token and a JSON body holding a unique id (up to 64 characters), type set to web_hook, address set to {events_url}, and token set to the channel token.",
                    "Google sends a sync message first, then a notification each time the watched resource changes. A notification has no body: call the Drive API (files.get or changes.list) to read what changed.",
                    "Google does not renew a channel. A files channel lasts at most one day and a changes channel at most one week (one hour if no expiration is given). Before it expires, call watch again with a new unique id."
                ],
                "verify": {
                    "type": "token",
                    "header": "X-Goog-Channel-Token"
                },
                "event_type": "{header.X-Goog-Resource-State}",
                "event_id": "{header.X-Goog-Channel-ID}:{header.X-Goog-Message-Number}",
                "ignore_types": [
                    "sync"
                ],
                "types": [
                    {
                        "type": "add",
                        "summary": "A file watched through files.watch was created or shared."
                    },
                    {
                        "type": "remove",
                        "summary": "A file watched through files.watch was deleted or unshared."
                    },
                    {
                        "type": "update",
                        "summary": "A watched file's content, properties, parents, children or permissions changed (X-Goog-Changed says which)."
                    },
                    {
                        "type": "trash",
                        "summary": "A file watched through files.watch was moved to the trash."
                    },
                    {
                        "type": "untrash",
                        "summary": "A file watched through files.watch was restored from the trash."
                    },
                    {
                        "type": "change",
                        "summary": "Items were added to the changelog of a changes.watch channel; Google's page lists change for changes channels but its own example shows changed."
                    }
                ]
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Google, using your own OAuth client",
                "permissions": "Through the Drive MCP server, as the person who signs in: search, read, download, create, copy, update and trash files, read their permissions and revisions, and list shared drives. Google's configuration page asks for two scopes: drive.readonly and drive.file (files the app creates or opens). The server's own metadata also lists the full drive scope. This sign-in works on the MCP server only.",
                "discover": "https://drivemcp.googleapis.com/mcp/v1",
                "registration": "pre_registered",
                "client": {
                    "setup": [
                        "In Google Cloud, create or choose a project, and enable the Google Drive API (drive.googleapis.com) and the Drive MCP API (drivemcp.googleapis.com).",
                        "In Google Auth Platform, configure the OAuth consent screen (Branding, Audience, Data Access). Name the app \"Drive MCP Server\", set the audience to Internal, or to External with test users added, and under Data Access add the scopes drive.readonly and drive.file (each under https://www.googleapis.com/auth/).",
                        "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}",
                        "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."
                    ]
                }
            },
            "api_sign_in": {
                "type": "oauth",
                "label": "Sign in with your Google Cloud OAuth app",
                "permissions": "Acts as the Google account that signs in: read all its files (drive.readonly) and see and change files the app creates or opens (drive.file).",
                "authorization_url": "https://accounts.google.com/o/oauth2/v2/auth",
                "token_url": "https://oauth2.googleapis.com/token",
                "authorization_params": {
                    "access_type": "offline"
                },
                "scopes": [
                    "https://www.googleapis.com/auth/drive.readonly",
                    "https://www.googleapis.com/auth/drive.file"
                ],
                "client": {
                    "setup": [
                        "Open the Google Auth Platform Clients page (https://console.developers.google.com/auth/clients) and choose Create Client.",
                        "Select the Web application application type.",
                        "Fill in the form, add this authorized redirect URI: {redirect_url}, and choose Create.",
                        "Copy the client ID and client secret into the boxes below."
                    ]
                }
            },
            "channel_token": {
                "type": "secret",
                "label": "Notification channel token",
                "permissions": "Proves a notification came from a channel you created. Grants no access to Google Drive.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Channel token",
                        "secret": true,
                        "help": "Any text up to 256 characters that you choose. Send the same text as the token field when you create the watch channel. Google says not to put sensitive data in it."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://workspace.google.com/intl/en/products/drive/",
                    "https://developers.google.com/workspace/drive/api/guides/about-sdk",
                    "https://developers.google.com/workspace/drive/api/reference/rest/v3",
                    "https://developers.google.com/workspace/drive/release-notes",
                    "https://developers.google.com/workspace/drive/api/guides/branding",
                    "https://partnermarketinghub.withgoogle.com/brands/google/branding-guidelines/how-to-show-googles-brand/"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.google.com/workspace/drive/api/guides/configure-mcp-server",
                    "https://drivemcp.googleapis.com/.well-known/oauth-protected-resource/mcp/v1",
                    "https://developers.google.com/workspace/guides/mcp-server-tools"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://www.googleapis.com/discovery/v1/apis/drive/v3/rest",
                    "https://www.googleapis.com/discovery/v1/apis?preferred=true"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.google.com/identity/protocols/oauth2/web-server",
                    "https://developers.google.com/workspace/drive/api/guides/configure-mcp-server",
                    "https://developers.google.com/workspace/drive/api/guides/push"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.google.com/workspace/drive/api/guides/push"
                ]
            }
        }
    }
};
