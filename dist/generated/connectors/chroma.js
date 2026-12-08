export default {
    "name": "Chroma",
    "mcp": {
        "url": "https://mcp.trychroma.com/package-search/v1",
        "accepts": [
            {
                "credential": "package_search_key",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {token}"
                }
            }
        ]
    },
    "credentials": {
        "package_search_key": {
            "type": "secret",
            "label": "Chroma Package Search API key",
            "permissions": "Use the key issued specifically for Package Search. Its tools search and retrieve code from supported public packages.",
            "fields": [
                {
                    "id": "token",
                    "label": "Package Search API key",
                    "secret": true,
                    "help": "Sign in from Chroma's Package Search page, choose Get API Key, then use the key shown under Other."
                }
            ]
        }
    },
    "settings": [
        {
            "id": "tenant",
            "label": "Chroma Cloud tenant UUID",
            "placeholder": "00000000-0000-4000-8000-000000000000",
            "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
            "help": "Copy the tenant UUID from Chroma Cloud."
        }
    ]
};
export const preset = { "name": "Chroma", "mcp": { "url": "https://mcp.trychroma.com/package-search/v1", "auth": ["bearer"] } };
