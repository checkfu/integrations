export default {
    "name": "Mailjet",
    "mcp": {
        "url": "https://dev.mailjet.com/mcp"
    },
    "credentials": {},
    "settings": [
        {
            "id": "region",
            "label": "Mailjet API environment",
            "help": "Choose US architecture if Mailjet provisioned your account there.",
            "default": "standard",
            "choices": [
                {
                    "value": "standard",
                    "label": "Standard",
                    "hosts": {
                        "api": "api.mailjet.com"
                    }
                },
                {
                    "value": "us",
                    "label": "US architecture",
                    "hosts": {
                        "api": "api.us.mailjet.com"
                    }
                }
            ]
        }
    ]
};
export const preset = { "name": "Mailjet", "mcp": { "url": "https://dev.mailjet.com/mcp", "auth": [] } };
