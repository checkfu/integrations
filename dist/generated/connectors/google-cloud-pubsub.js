export default {
    "name": "Google Cloud Pub/Sub",
    "mcp": {
        "url": "https://pubsub.googleapis.com/mcp",
        "registration": "preregistered",
        "accepts": [
            {
                "credential": "sign_in"
            }
        ]
    },
    "credentials": {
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
    ]
};
export const preset = { "name": "Google Cloud Pub/Sub", "mcp": { "url": "https://pubsub.googleapis.com/mcp", "auth": ["oauth"] } };
