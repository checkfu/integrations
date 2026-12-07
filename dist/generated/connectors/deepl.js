export default {
    "name": "DeepL",
    "mcp": {
        "url": "https://mcp.deepl.com/v1/mcp",
        "registration": "client_id_document",
        "accepts": [
            {
                "credential": "mcp_oauth"
            }
        ]
    },
    "credentials": {
        "mcp_oauth": {
            "type": "oauth_discovered",
            "label": "DeepL account OAuth",
            "discover": "https://mcp.deepl.com/v1/mcp",
            "registration": "client_id_document",
            "permissions": "Signing in connects as the DeepL account user, with that user's individual permissions."
        }
    },
    "settings": [
        {
            "id": "endpoint",
            "label": "DeepL API endpoint",
            "help": "Use the standard endpoint for ordinary keys and the Free endpoint for keys ending in :fx. Regional endpoints require a participating plan and setup with DeepL.",
            "default": "pro",
            "choices": [
                {
                    "value": "pro",
                    "label": "Standard API endpoint",
                    "hosts": {
                        "api": "api.deepl.com"
                    }
                },
                {
                    "value": "free",
                    "label": "Free API endpoint (:fx keys)",
                    "hosts": {
                        "api": "api-free.deepl.com"
                    }
                },
                {
                    "value": "united_states",
                    "label": "United States region",
                    "hosts": {
                        "api": "api-us.deepl.com"
                    }
                },
                {
                    "value": "japan",
                    "label": "Japan region",
                    "hosts": {
                        "api": "api-jp.deepl.com"
                    }
                }
            ]
        }
    ]
};
export const preset = { "name": "DeepL", "mcp": { "url": "https://mcp.deepl.com/v1/mcp", "auth": ["oauth"] } };
