export const webhooks = {
    "github": {
        "name": "GitHub",
        "protocol": "github-hmac",
        "setup": "generate",
        "events": [
            "issues.opened",
            "issues.closed",
            "pull_request.opened",
            "pull_request.closed"
        ]
    },
    "linear": {
        "name": "Linear",
        "protocol": "linear-hmac",
        "setup": "import",
        "events": [
            "Issue.create",
            "Issue.update"
        ]
    },
    "notion": {
        "name": "Notion",
        "protocol": "notion-hmac",
        "setup": "challenge",
        "events": [
            "page.created",
            "page.content_updated"
        ]
    }
};
