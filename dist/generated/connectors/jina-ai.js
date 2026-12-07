export default {
    "name": "Jina AI",
    "mcp": {
        "url": "https://mcp.jina.ai/v1",
        "accepts": [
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
        "api_key": {
            "type": "secret",
            "label": "Jina AI API key",
            "fields": [
                {
                    "id": "token",
                    "label": "API key",
                    "secret": true
                }
            ]
        }
    }
};
export const preset = { "name": "Jina AI", "mcp": { "url": "https://mcp.jina.ai/v1", "auth": ["bearer"] } };
