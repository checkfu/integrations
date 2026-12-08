export default {
    "format": 1,
    "id": "google-search-console",
    "name": "Google Search Console",
    "reference": {
        "domain": "google.com",
        "categories": [
            "analytics"
        ],
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Google Search Console OAuth access token",
                "permissions": "The webmasters.readonly scope reads Search Console data the signed-in user can access.",
                "fields": [
                    {
                        "id": "token",
                        "label": "OAuth access token",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://www.googleapis.com",
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /webmasters/v3/sites"
                },
                "actions": [
                    {
                        "name": "list_accessible_sites",
                        "request": "GET /webmasters/v3/sites",
                        "summary": "Enumerate the caller's Search Console sites and permission levels."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/webmaster-tools/v1/sites/list",
                    "https://developers.google.com/webmaster-tools/v1/sites"
                ],
                "quote": "https://www.googleapis.com/auth/webmasters.readonly"
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/identity/protocols/oauth2/web-server#callinganapi"
                ],
                "quote": "Authorization: Bearer access_token"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.search_console_owner_read",
                "detail": "Verify the live list with an authorized user and a known property."
            }
        ]
    }
};
