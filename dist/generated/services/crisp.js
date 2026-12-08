export default {
    "format": 1,
    "id": "crisp",
    "name": "Crisp",
    "reference": {
        "domain": "crisp.chat",
        "categories": [
            "customer-support"
        ],
        "settings": [
            {
                "id": "website_id",
                "label": "Website ID",
                "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
                "placeholder": "c388506d-84c9-4c84-a150-e6cb474e1315",
                "help": "Enter the website identifier for an installation of your Crisp plugin."
            }
        ],
        "credentials": {
            "plugin_token": {
                "type": "secret",
                "label": "Crisp plugin token",
                "permissions": "The token reaches websites where the plugin is installed, within its approved scopes. The declared read retrieves website metadata.",
                "two_secrets": {
                    "fields": [
                        "identifier",
                        "key"
                    ],
                    "reason": "Crisp uses the plugin token identifier and key as the HTTP Basic username and password.",
                    "join": "basic_pair"
                },
                "fields": [
                    {
                        "id": "identifier",
                        "label": "Token identifier",
                        "secret": true
                    },
                    {
                        "id": "key",
                        "label": "Token key",
                        "secret": true,
                        "help": "Copy the keypair from Tokens in the Crisp Marketplace plugin settings."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.crisp.chat/references/rest-api/v1/#get-a-website",
                "base_url": "https://api.crisp.chat/v1",
                "headers": {
                    "X-Crisp-Tier": "plugin"
                },
                "accepts": [
                    {
                        "credential": "plugin_token",
                        "send": {
                            "basic": {
                                "username": "{identifier}",
                                "password": "{key}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /website/{website_id}",
                    "expect": {
                        "error": false
                    },
                    "account": "{data.website_id}"
                },
                "actions": [
                    {
                        "name": "get_website",
                        "request": "GET /website/{website_id}",
                        "summary": "Read the configured website's ID, name, domain, custom logo URL, and verification and institutional flags."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.crisp.chat/guides/rest-api/authentication/plugin-token/"
                ],
                "quote": "Authorization: Basic BASE64(identifier:key)"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.crisp.chat/references/rest-api/v1/",
                    "https://docs.crisp.chat/guides/rest-api/authentication/plugin-token/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.crisp_owner_read_receipt",
                "detail": "A live read needs a valid plugin keypair and a website where that plugin is installed."
            }
        ]
    }
};
