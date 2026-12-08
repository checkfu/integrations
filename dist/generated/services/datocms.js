export default {
    "format": 1,
    "id": "datocms",
    "name": "DatoCMS",
    "reference": {
        "domain": "datocms.com",
        "categories": [
            "cms"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "DatoCMS Content Management API token",
                "permissions": "Use a project token that can read the site's Content Management API details.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Content Management API token",
                        "secret": true,
                        "help": "Use a project API token with Content Management API access."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://www.datocms.com/docs/content-management-api/resources/site/self?language=http",
                "base_url": "https://site-api.datocms.com",
                "headers": {
                    "Accept": "application/json",
                    "X-Api-Version": "3"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /site?fields%5Bsite%5D=name",
                    "response_fields": [
                        "data.id",
                        "data.attributes.name"
                    ]
                }
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://www.datocms.com/docs/content-management-api",
                    "https://www.datocms.com/docs/content-management-api/resources/site/self?language=http"
                ],
                "quote": "X-Api-Version: 3"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://www.datocms.com/docs/content-management-api/resources/site/self?language=http"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.datocms_owner_read_receipt",
                "detail": "Confirm an owner-issued token returns the site's name using the sparse fieldset. The documented full representation can include unrelated configuration fields."
            }
        ]
    }
};
