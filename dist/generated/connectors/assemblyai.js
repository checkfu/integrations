export default {
    "name": "AssemblyAI",
    "mcp": {
        "url": "https://mcp.assemblyai.com/mcp",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "mcp_login"
            },
            {
                "credential": "api_key",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {token}"
                }
            }
        ]
    },
    "credentials": {
        "mcp_login": {
            "type": "oauth_discovered",
            "label": "Sign in to AssemblyAI MCP",
            "discover": "https://mcp.assemblyai.com/mcp",
            "registration": "dynamic",
            "permissions": "Sign in to an AssemblyAI account and approve the app. Calls can read transcripts, submit paid processing or delete transcripts under the account's permissions."
        },
        "api_key": {
            "type": "secret",
            "label": "AssemblyAI API key",
            "permissions": "Use a key from the intended AssemblyAI project. Hosted MCP can read full transcripts, submit paid processing and delete transcripts. Tools should be allowed for each task.",
            "fields": [
                {
                    "id": "token",
                    "label": "API key",
                    "secret": true,
                    "help": "Copy a key for the intended project from the AssemblyAI dashboard."
                }
            ]
        }
    }
};
export const preset = { "name": "AssemblyAI", "mcp": { "url": "https://mcp.assemblyai.com/mcp", "auth": ["bearer", "oauth"] } };
