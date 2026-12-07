export default {
    "name": "Bitly",
    "mcp": {
        "url": "https://api-ssl.bitly.com/v4/mcp",
        "accepts": [
            {
                "credential": "access_token",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {token}"
                }
            }
        ]
    },
    "credentials": {
        "access_token": {
            "type": "secret",
            "label": "Bitly access token",
            "permissions": "The token acts as the Bitly user who generated it. The credential check and group action use read endpoints.",
            "fields": [
                {
                    "id": "token",
                    "label": "Access token",
                    "secret": true,
                    "help": "Generate a generic access token in your Bitly API settings."
                }
            ]
        }
    }
};
export const preset = { "name": "Bitly", "mcp": { "url": "https://api-ssl.bitly.com/v4/mcp", "auth": ["bearer"] } };
