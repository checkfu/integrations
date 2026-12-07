export default {
    "name": "Gravity Forms",
    "mcp": {
        "url": "https://{host}/wp-json/mcp/gravityforms",
        "accepts": [
            {
                "credential": "app_password",
                "send": {
                    "basic": {
                        "username": "{username}",
                        "password": "{password}"
                    }
                }
            }
        ]
    },
    "credentials": {
        "app_password": {
            "type": "secret",
            "label": "WordPress Application Password",
            "fields": [
                {
                    "id": "username",
                    "label": "WordPress username",
                    "secret": false
                },
                {
                    "id": "password",
                    "label": "Application Password",
                    "secret": true
                }
            ]
        }
    },
    "settings": [
        {
            "id": "host",
            "label": "WordPress host",
            "placeholder": "forms.example.org",
            "host": {
                "owner_named": true
            }
        },
        {
            "id": "form_id",
            "label": "Existing form ID",
            "placeholder": "1",
            "pattern": "^[0-9]+$"
        }
    ]
};
export const preset = { "name": "Gravity Forms", "mcp": { "url": "https://{host}/wp-json/mcp/gravityforms", "auth": [] } };
