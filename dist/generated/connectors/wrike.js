export default {
    "name": "Wrike",
    "mcp": {
        "url": "https://mcp.wrike.com/v2",
        "accepts": [
            {
                "credential": "permanent_token",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {token}"
                }
            }
        ]
    },
    "credentials": {
        "permanent_token": {
            "type": "secret",
            "label": "Wrike Permanent Access Token",
            "permissions": "The token inherits the permissions of the user who creates it. The REST credential check and account action use read endpoints.",
            "fields": [
                {
                    "id": "token",
                    "label": "Permanent Access Token",
                    "secret": true,
                    "help": "Create the token in the API tab under Apps & Integrations in your Wrike profile."
                }
            ]
        }
    },
    "settings": [
        {
            "id": "api_host",
            "label": "Wrike account hostname",
            "help": "Copy the hostname from your Wrike account URL. Use the hostname where the token's account is hosted.",
            "placeholder": "www.wrike.com",
            "pattern": "^(?:www|app-(?:eu|us2|ap))\\.wrike\\.com$",
            "host": {
                "suffixes": [
                    "wrike.com"
                ]
            }
        }
    ]
};
export const preset = { "name": "Wrike", "mcp": { "url": "https://mcp.wrike.com/v2", "auth": ["bearer"] } };
