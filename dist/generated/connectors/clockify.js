export default {
    "name": "Clockify",
    "mcp": {
        "url": "https://api.clockify.me/mcp-server/mcp",
        "accepts": [
            {
                "credential": "api_key",
                "send": {
                    "header": "X-Api-Key",
                    "value": "{token}"
                }
            }
        ]
    },
    "credentials": {
        "api_key": {
            "type": "secret",
            "label": "Clockify API key",
            "permissions": "The key acts with its owner's Clockify roles and access. The credential check and project action use read endpoints.",
            "fields": [
                {
                    "id": "token",
                    "label": "API key",
                    "secret": true,
                    "help": "Generate the key in your Clockify profile's API settings. Send it as the value of X-Api-Key."
                }
            ]
        }
    },
    "settings": [
        {
            "id": "region",
            "label": "Clockify API data region",
            "help": "Select the data region of the workspace for REST API requests.",
            "default": "global",
            "choices": [
                {
                    "value": "global",
                    "label": "Global",
                    "hosts": {
                        "api": "api.clockify.me"
                    }
                },
                {
                    "value": "eu",
                    "label": "EU (Germany)",
                    "hosts": {
                        "api": "euc1.clockify.me"
                    }
                },
                {
                    "value": "us",
                    "label": "USA",
                    "hosts": {
                        "api": "use2.clockify.me"
                    }
                },
                {
                    "value": "uk",
                    "label": "UK",
                    "hosts": {
                        "api": "euw2.clockify.me"
                    }
                },
                {
                    "value": "au",
                    "label": "Australia",
                    "hosts": {
                        "api": "apse2.clockify.me"
                    }
                }
            ]
        }
    ]
};
export const preset = { "name": "Clockify", "mcp": { "url": "https://api.clockify.me/mcp-server/mcp", "auth": [] } };
