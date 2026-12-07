export default {
    "name": "Paddle",
    "mcp": {
        "url": "https://mcp.paddle.com/mcp",
        "registration": "client_id_document",
        "accepts": [
            {
                "credential": "api_key",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            }
        ]
    },
    "credentials": {
        "api_key": {
            "type": "secret",
            "label": "Paddle API key",
            "permissions": "Only the permissions chosen when the key was created; a request without the permission it needs is refused with 403. Paddle recommends the minimum the integration needs. A key belongs to either a live or a sandbox account and works only there. Creating a webhook destination needs notification_setting.write.",
            "fields": [
                {
                    "id": "key",
                    "label": "API key",
                    "secret": true,
                    "placeholder": "pdl_live_apikey_...",
                    "help": "In Paddle, open My account > Settings > Authentication, choose the API keys tab and New API key. The key is shown once. A sandbox account has its own keys and its own addresses; this entry covers live."
                }
            ]
        }
    }
};
export const preset = { "name": "Paddle", "mcp": { "url": "https://mcp.paddle.com/mcp", "auth": [] } };
