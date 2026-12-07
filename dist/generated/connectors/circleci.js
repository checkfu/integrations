export default {
    "name": "CircleCI",
    "mcp": {
        "url": "https://mcp.circleci.com/v1/mcp",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "api_token",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {token}"
                }
            }
        ]
    },
    "credentials": {
        "api_token": {
            "type": "secret",
            "label": "Personal API token",
            "permissions": "Everything its owner can do in CircleCI: tokens created manually in the web app grant full read and write permissions. Works on the API and on the hosted MCP server.",
            "fields": [
                {
                    "id": "token",
                    "label": "Personal API token",
                    "secret": true,
                    "help": "In the CircleCI application open User settings, then Personal API Tokens, and select Create New Token. Copy it at once, it cannot be shown again."
                }
            ]
        }
    }
};
export const preset = { "name": "CircleCI", "mcp": { "url": "https://mcp.circleci.com/v1/mcp", "auth": ["bearer"] } };
