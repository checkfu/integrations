export default {
    "name": "GitHub",
    "mcp": {
        "url": "https://api.githubcopilot.com/mcp/",
        "registration": "preregistered",
        "accepts": [
            {
                "credential": "token",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {token}"
                }
            },
            {
                "credential": "app"
            }
        ]
    },
    "credentials": {
        "token": {
            "type": "secret",
            "label": "Personal access token",
            "permissions": "Chosen when the token is created. A fine-grained token lists the repositories it can reach and read or write access for each area.",
            "fields": [
                {
                    "id": "token",
                    "label": "Personal access token",
                    "secret": true,
                    "placeholder": "github_pat_...",
                    "help": "Create a fine-grained token at github.com/settings/personal-access-tokens."
                }
            ]
        },
        "app": {
            "type": "oauth",
            "label": "Sign in with your GitHub App",
            "permissions": "Set on the GitHub App itself, not requested at sign-in. The person signing in can only grant what both they and the app are allowed to do.",
            "authorization_url": "https://github.com/login/oauth/authorize",
            "token_url": "https://github.com/login/oauth/access_token",
            "scopes": [],
            "client": {
                "setup": [
                    "Register a GitHub App at github.com/settings/apps/new.",
                    "Set its callback URL to: {redirect_url}",
                    "Choose the repository and account permissions the agent should have.",
                    "Generate a client secret, then copy the client ID and secret into the boxes below."
                ]
            },
            "refresh": {
                "rotates": true
            }
        }
    }
};
export const preset = { "name": "GitHub", "mcp": { "url": "https://api.githubcopilot.com/mcp/", "auth": ["bearer"] } };
