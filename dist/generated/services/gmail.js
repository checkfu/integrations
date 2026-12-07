export default {
    "format": 1,
    "id": "gmail",
    "name": "Gmail",
    "reference": {
        "domain": "google.com",
        "categories": [
            "email"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://gmailmcp.googleapis.com/mcp/v1",
                "registration": "preregistered",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "discovery",
                "description": "https://gmail.googleapis.com/$discovery/rest?version=v1",
                "base_url": "https://gmail.googleapis.com",
                "accepts": [
                    {
                        "credential": "api_sign_in"
                    }
                ],
                "check": {
                    "request": "GET /gmail/v1/users/me/profile",
                    "account": "{emailAddress}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "audience"
                    }
                ],
                "requires": "A Google Cloud project with a Pub/Sub topic that gives publish privileges to gmail-api-push@system.gserviceaccount.com, and a push subscription on it that uses authentication with a service account.",
                "setup": [
                    "Create a Pub/Sub topic and grant gmail-api-push@system.gserviceaccount.com publish privileges on it.",
                    "Create a push subscription on the topic with this endpoint URL: {events_url}",
                    "Turn on authentication for the subscription, choose a service account, and enter an audience. Copy the same audience and the service account's email into the boxes below and connect.",
                    "Call the Gmail API watch method for each mailbox, naming the topic, and repeat it at least every 7 days."
                ],
                "by_hand": true,
                "verify": {
                    "type": "jwt",
                    "header": "Authorization",
                    "keys": "https://www.googleapis.com/oauth2/v3/certs",
                    "algorithm": "RS256",
                    "issuer": "https://accounts.google.com",
                    "more_issuers": [
                        "accounts.google.com"
                    ],
                    "claims": {
                        "email": "{credential.service_account}",
                        "email_verified": true
                    }
                },
                "type_from_key": {
                    "in": "body",
                    "keys": [
                        "message"
                    ]
                }
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with your Google Cloud OAuth client",
                "permissions": "Whatever the Google account that signs in has allowed, among the Gmail scopes the server lists: read, compose, modify (read, write and send mail, but not permanent deletion) and, for create_filter only, basic settings. Gmail classes readonly, compose and modify as restricted scopes. This sign-in works on the MCP server only.",
                "discover": "https://gmailmcp.googleapis.com/mcp/v1",
                "registration": "pre_registered",
                "client": {
                    "setup": [
                        "Open the Google Cloud console and select or create a project.",
                        "Enable the Gmail API (gmail.googleapis.com) and the Gmail MCP API (gmailmcp.googleapis.com).",
                        "Under Google Auth Platform, configure the OAuth consent screen (Branding, Audience, Data Access). Name the app \"Gmail MCP Server\". If the audience is External, add yourself as a test user.",
                        "Under Data Access, add the scopes gmail.readonly, gmail.compose and gmail.modify, and gmail.settings.basic if the agent should create filters.",
                        "Under Clients choose Create Client, select the Web application type, and select \"Use this client for an AI-powered agent\".",
                        "Add this authorized redirect URI: {redirect_url}",
                        "Copy the client ID and secret into the boxes below."
                    ]
                }
            },
            "api_sign_in": {
                "type": "oauth",
                "label": "Sign in with your Google Cloud OAuth app",
                "permissions": "Acts as the Google account that signs in, within the Gmail scopes granted: read mail (gmail.readonly), create drafts and send (gmail.compose) and read, write and send mail without permanent deletion (gmail.modify). Gmail classes all three as restricted scopes.",
                "authorization_url": "https://accounts.google.com/o/oauth2/v2/auth",
                "token_url": "https://oauth2.googleapis.com/token",
                "authorization_params": {
                    "access_type": "offline"
                },
                "scopes": [
                    "https://www.googleapis.com/auth/gmail.readonly",
                    "https://www.googleapis.com/auth/gmail.compose",
                    "https://www.googleapis.com/auth/gmail.modify"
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
            "audience": {
                "type": "secret",
                "label": "Push subscription audience",
                "permissions": "Says which push subscription a request is meant for: a token whose audience differs, or that names another service account, is refused. Grants no access to Gmail.",
                "fields": [
                    {
                        "id": "audience",
                        "label": "Audience",
                        "secret": true,
                        "placeholder": "https://example.com/gmail-push",
                        "help": "The audience you enter as the push authentication audience when you create the subscription."
                    },
                    {
                        "id": "service_account",
                        "label": "Push auth service account",
                        "placeholder": "push-auth@your-project.iam.gserviceaccount.com",
                        "help": "The email of the service account you selected for the push subscription's authentication."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://workspace.google.com/intl/en/products/gmail/",
                    "https://developers.google.com/workspace/gmail/api/guides",
                    "https://developers.google.com/workspace/gmail/api/reference/rest",
                    "https://partnermarketinghub.withgoogle.com/brands/google/branding-guidelines/how-to-show-googles-brand/"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.google.com/workspace/gmail/api/guides/configure-mcp-server",
                    "https://gmailmcp.googleapis.com/.well-known/oauth-protected-resource/mcp/v1",
                    "https://accounts.google.com/.well-known/openid-configuration"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://gmail.googleapis.com/$discovery/rest?version=v1",
                    "https://www.googleapis.com/discovery/v1/apis?preferred=true"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.google.com/identity/protocols/oauth2/web-server",
                    "https://developers.google.com/workspace/gmail/api/auth/scopes"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.google.com/workspace/gmail/api/guides/push",
                    "https://docs.cloud.google.com/pubsub/docs/authenticate-push-subscriptions",
                    "https://accounts.google.com/.well-known/openid-configuration"
                ]
            }
        }
    }
};
