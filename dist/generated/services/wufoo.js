export default {
    "format": 1,
    "id": "wufoo",
    "name": "Wufoo",
    "reference": {
        "domain": "wufoo.com",
        "categories": [
            "forms"
        ],
        "settings": [
            {
                "id": "subdomain",
                "label": "Wufoo account subdomain",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$",
                "help": "Enter your Wufoo account label before .wufoo.com without a scheme or path."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Wufoo API key",
                "permissions": "Wufoo API keys inherit their user's permissions. Use a sub-user who can see the intended forms. The named action reads one form's metadata.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "In Wufoo Forms, open the intended form's More menu and select API Information to find the key."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://wufoo.github.io/docs/",
                "base_url": "https://{subdomain}.wufoo.com/api/v3",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "basic": {
                                "username": "{token}",
                                "password": "wufoo"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /forms.json?limit=1&page=1",
                    "response_fields": [
                        "Forms"
                    ]
                },
                "actions": [
                    {
                        "name": "get_form",
                        "request": "GET /forms/{form_hash}.json",
                        "summary": "Read metadata for one form by its Wufoo form hash.",
                        "input": {
                            "form_hash": {
                                "type": "string",
                                "required": true,
                                "description": "The form hash shown in its API Information page."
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
                    "https://wufoo.github.io/docs/#authentication",
                    "https://help.surveymonkey.com/en/wufoo/integrations/wufoo-api/"
                ],
                "quote": "Each sub-user on your account has their own API Key."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://wufoo.github.io/docs/#forms",
                    "https://wufoo.github.io/docs/#form"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://wufoo.github.io/docs/#webhooks",
                    "https://wufoo.github.io/docs/#add-webhook",
                    "https://wufoo.github.io/docs/#remove-webhook",
                    "https://help.surveymonkey.com/en/wufoo/integrations/wufoo-api/",
                    "https://www.wufoo.com/guides/how-to-send-a-file-attachment/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.wufoo_live_forms",
                "detail": "The check reads at most one accessible form and accepts an empty Forms collection. A live sub-user key check is pending. The action surface omits the users endpoint, whose documented response includes users' API keys."
            },
            {
                "surface": "events",
                "needs": "events.wufoo_body_handshake_and_registration",
                "detail": "Form submissions POST data with a static HandshakeKey in the form fields when configured. The API sets a callback and handshake by form using idempotent PUT and returns the webhook Hash for DELETE. A body-signature contract is unverified. Host form parsing, replay identity and owner lifecycle checks remain pending."
            },
            {
                "surface": "mcp",
                "needs": "mcp.wufoo_first_party_endpoint",
                "detail": "Wufoo documents an account-specific REST API. A first-party Wufoo MCP setup and endpoint are unverified."
            }
        ]
    }
};
