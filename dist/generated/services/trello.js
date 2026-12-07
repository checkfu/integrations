export default {
    "format": 1,
    "id": "trello",
    "name": "Trello",
    "reference": {
        "domain": "trello.com",
        "categories": [
            "project-management"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.trello.com",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "OAuth oauth_consumer_key=\"{key}\", oauth_token=\"{token}\""
                        }
                    }
                ],
                "check": {
                    "request": "GET /1/members/me",
                    "account": "{username}"
                },
                "actions": [
                    {
                        "name": "get_me",
                        "request": "GET /1/members/me",
                        "summary": "Get the member the token belongs to."
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "app_secret"
                    }
                ],
                "setup": [
                    "Create a webhook with POST /1/tokens/{token}/webhooks (your key and token), or POST /1/webhooks with an OAuth 2.0 bearer token, sending this address as callbackURL, the id of the model to watch as idModel and an optional description. Trello first sends a HEAD request to the address and creates the webhook only if it answers 200 over a valid SSL certificate.",
                    "Callback address: {events_url}",
                    "Paste your application's secret into the box below.",
                    "Trello deletes the webhook if the address answers 410 Gone."
                ],
                "verify": {
                    "type": "hmac_sha1",
                    "encoding": "base64",
                    "header": "X-Trello-Webhook",
                    "header_format": "{signature}",
                    "signed_content": "{body}{url}"
                },
                "event_type": "{body.action.type}",
                "event_id": "{body.action.id}"
            }
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "API key and token",
                "permissions": "Whatever the person who authorized the token can do on Trello, narrowed to the scope chosen when the token was created (read, write, account) and to its expiration. The key identifies the Power-Up; the token carries the access.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "help": "Open trello.com/apps/admin, choose your Power-Up, open its Trello Auth tab and choose Generate a new API Key if it has none."
                    },
                    {
                        "id": "token",
                        "label": "Token",
                        "secret": true,
                        "help": "Open trello.com/1/authorize?expiration=1day&scope=read&response_type=token&key=YOUR_KEY (change expiration and scope as needed, for example scope=read,write), choose Allow, and copy the token shown."
                    }
                ]
            },
            "app_secret": {
                "type": "secret",
                "label": "Application secret",
                "permissions": "Proves a notification came from Trello. Grants no access to Trello.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Application secret",
                        "secret": true,
                        "help": "On trello.com/apps/admin, open your Power-Up and its Trello Auth tab. Trello signs webhooks with the application's secret."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://support.atlassian.com/trello/docs/trellos-trademark/",
                    "https://developer.atlassian.com/cloud/trello/",
                    "https://trello.com/pricing",
                    "https://trello.com/"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.atlassian.com/cloud/trello/guides/rest-api/authorization/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.atlassian.com/cloud/trello/guides/rest-api/authorization/"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.atlassian.com/cloud/trello/guides/rest-api/webhooks/",
                    "https://developer.atlassian.com/cloud/trello/guides/rest-api/action-types/"
                ]
            }
        }
    }
};
