export default {
    "name": "Coda",
    "mcp": {
        "url": "https://docs.superhuman.com/apis/mcp",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "token",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {token}"
                }
            }
        ]
    },
    "credentials": {
        "token": {
            "type": "secret",
            "label": "Personal access token",
            "permissions": "Acts as the account the token was made for, with the access the token was given (the help page says to select the MCP option when generating it).",
            "fields": [
                {
                    "id": "token",
                    "label": "Personal access token",
                    "secret": true,
                    "help": "Generate it from your Superhuman Docs account page with the MCP option selected."
                }
            ]
        }
    }
};
export const preset = { "name": "Coda", "mcp": { "url": "https://docs.superhuman.com/apis/mcp", "auth": ["bearer"] } };
