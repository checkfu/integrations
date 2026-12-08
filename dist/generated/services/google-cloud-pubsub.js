export default {
    "format": 1,
    "id": "google-cloud-pubsub",
    "name": "Google Cloud Pub/Sub",
    "reference": {
        "domain": "cloud.google.com",
        "categories": [
            "infrastructure"
        ],
        "settings": [
            {
                "id": "project",
                "label": "Google Cloud project identifier",
                "pattern": "^(?:[a-z][a-z0-9-]{4,28}[a-z0-9]|[0-9]{6,30})$",
                "placeholder": "example-project"
            },
            {
                "id": "topic",
                "label": "Topic ID",
                "pattern": "^(?!goog)[A-Za-z][A-Za-z0-9._~+-]{2,254}$",
                "placeholder": "example-topic",
                "help": "Enter one topic ID without the project or path prefix. This setup uses IDs without literal percent signs."
            }
        ],
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Google Cloud OAuth access token",
                "permissions": "The Pub/Sub OAuth scope allows management operations according to IAM. This credential check needs pubsub.topics.get on the configured topic and serviceusage.services.use on the quota project.",
                "fields": [
                    {
                        "id": "token",
                        "label": "OAuth access token",
                        "secret": true
                    }
                ]
            },
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with your own Google OAuth client",
                "permissions": "Allows tool calls with mcp.tools.call. Pub/Sub IAM permissions determine which calls can read or change topics, subscriptions and snapshots, or publish messages.",
                "discover": "https://pubsub.googleapis.com/mcp",
                "registration": "pre_registered",
                "client": {
                    "setup": [
                        "Enable the Pub/Sub API in the project. Ask its administrator for MCP Tool User and only the Pub/Sub IAM permissions needed for the intended operations.",
                        "Create a Web application OAuth client in Google Auth Platform and configure consent for the Google account and Pub/Sub scope.",
                        "Register this authorized redirect URI: {redirect_url}",
                        "Copy the client ID and client secret into the boxes below."
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://pubsub.googleapis.com",
                "headers": {
                    "X-Goog-User-Project": "{project}"
                },
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v1/projects/{project}/topics/{topic}",
                    "response_fields": [
                        "name"
                    ]
                },
                "actions": [
                    {
                        "name": "get_topic",
                        "request": "GET /v1/projects/{project}/topics/{topic}",
                        "summary": "Read the configured topic, including its labels, retention, key and schema references, and ingestion and transform settings."
                    }
                ]
            },
            "mcp": {
                "url": "https://pubsub.googleapis.com/mcp",
                "registration": "preregistered",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cloud.google.com/pubsub/docs/reference/rest/v1/projects.topics/get",
                    "https://docs.cloud.google.com/pubsub/docs/reference/rest/v1/projects.topics",
                    "https://docs.cloud.google.com/pubsub/docs/access-control",
                    "https://docs.cloud.google.com/pubsub/docs/pubsub-basics",
                    "https://docs.cloud.google.com/docs/authentication/rest#set-quota-project"
                ],
                "quote": "https://www.googleapis.com/auth/pubsub"
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/identity/protocols/oauth2/web-server#callinganapi"
                ],
                "quote": "Authorization: Bearer access_token"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cloud.google.com/pubsub/docs/use-pubsub-mcp",
                    "https://docs.cloud.google.com/mcp/set-up-authentication-mcp-servers",
                    "https://pubsub.googleapis.com/.well-known/oauth-protected-resource/mcp"
                ],
                "quote": "mcp.tools.call"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cloud.google.com/pubsub/docs/authenticate-push-subscriptions"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.pubsub_owner_read",
                "detail": "Verify the live topic read and quota project with an authorized Cloud principal."
            },
            {
                "surface": "mcp",
                "needs": "mcp.pubsub_owner_consent",
                "detail": "Public discovery and tool listing work. Verify a registered client's consent and an IAM-authorized tool call."
            },
            {
                "surface": "events",
                "needs": "events.pubsub_authenticated_push",
                "detail": "Authenticated push uses a Google-issued JWT with an expected audience and service account. That verification flow is pending."
            }
        ]
    }
};
