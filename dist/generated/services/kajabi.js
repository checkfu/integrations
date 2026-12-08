export default {
    "format": 1,
    "id": "kajabi",
    "name": "Kajabi",
    "reference": {
        "domain": "kajabi.com",
        "categories": [
            "cms",
            "commerce"
        ],
        "settings": [
            {
                "id": "site_id",
                "label": "Kajabi site ID",
                "placeholder": "123",
                "help": "Use the site ID returned for a site your Kajabi API user can access."
            }
        ],
        "credentials": {
            "client": {
                "type": "secret",
                "label": "Kajabi access token",
                "permissions": "Give the API key only the permissions needed to view the intended site.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "Exchange a Kajabi User API Key and its secret for an access token using the documented client-credentials grant."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.kajabi.com/v1",
                "headers": {
                    "Accept": "application/vnd.api+json"
                },
                "accepts": [
                    {
                        "credential": "client",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /sites/{site_id}?fields%5Bsites%5D=title",
                    "expect": {
                        "data.type": "sites"
                    },
                    "response_fields": [
                        "data.id",
                        "data.attributes.title"
                    ]
                },
                "actions": [
                    {
                        "name": "get_site",
                        "request": "GET /sites/{site_id}",
                        "summary": "Read the selected site's title, subdomain, and timestamps."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://app.kajabi.com/developers"
                ],
                "quote": "Success, shows details of a specified site"
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://app.kajabi.com/developers",
                    "https://help.kajabi.com/en/articles/17175718-use-kajabi-s-public-api"
                ],
                "quote": "Use the `access_token` in your `Authorization` header as a"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.kajabi_owner_site_token",
                "detail": "Verify the selected site against an owner-authorized API credential. The guided credential accepts the exchanged access token and needs replacement on expiry."
            }
        ]
    }
};
