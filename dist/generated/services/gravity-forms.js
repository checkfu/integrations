export default {
    "format": 1,
    "id": "gravity-forms",
    "name": "Gravity Forms",
    "reference": {
        "domain": "gravityforms.com",
        "categories": [
            "forms"
        ],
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
        ],
        "credentials": {
            "read_key": {
                "type": "secret",
                "label": "Gravity Forms REST API Read key",
                "permissions": "Select Read when creating the key. Form reads require gravityforms_edit_forms by default for the assigned WordPress user.",
                "fields": [
                    {
                        "id": "consumer_key",
                        "label": "Consumer Key",
                        "secret": true
                    },
                    {
                        "id": "consumer_secret",
                        "label": "Consumer Secret",
                        "secret": true
                    }
                ]
            },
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
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{host}/wp-json/gf/v2",
                "accepts": [
                    {
                        "credential": "read_key",
                        "send": {
                            "basic": {
                                "username": "{consumer_key}",
                                "password": "{consumer_secret}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /forms/{form_id}?_fields=id&_envelope=1",
                    "expect": {
                        "status": 200
                    },
                    "response_fields": [
                        "body.id"
                    ]
                },
                "actions": [
                    {
                        "name": "get_form",
                        "request": "GET /forms/{form_id}",
                        "summary": "Read the configured form and its field definitions."
                    }
                ]
            },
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
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.gravityforms.com/rest-api-v2-authentication/",
                    "https://docs.gravityforms.com/gravity-forms-rest-api-settings/"
                ],
                "quote": "Basic Authentication is supported only over HTTPS."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.gravityforms.com/getting-forms-with-the-rest-api-v2/",
                    "https://developer.wordpress.org/rest-api/using-the-rest-api/global-parameters/"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.gravityforms.com/connecting-to-the-mcp-server/",
                    "https://docs.gravityforms.com/gravity-forms-mcp-server-overview/"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.gravityforms.com/managing-add-on-feeds-with-rest-api-v2/",
                    "https://docs.gravityforms.com/webhooks-feed-meta/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "mcp",
                "needs": "mcp.site_requirements",
                "detail": "Enable the Gravity Forms MCP server on self-hosted WordPress 6.9 or newer. The documented version uses an Application Password for authentication."
            },
            {
                "surface": "events",
                "needs": "events.configured_bearer",
                "detail": "A webhook feed can carry a receiver-chosen Authorization header. Feed creation needs a separate write-capable credential."
            }
        ]
    }
};
