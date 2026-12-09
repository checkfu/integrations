export default {
    "format": 1,
    "id": "medium",
    "name": "Medium",
    "reference": {
        "domain": "medium.com",
        "categories": [
            "cms",
            "social"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "discovery",
                "url": "https://help.medium.com/hc/en-us/articles/213480228-API-Importing"
            }
        },
        "sources": {
            "lifecycle": {
                "read": "2026-12-08",
                "from": [
                    "https://help.medium.com/hc/en-us/articles/213480228-API-Importing"
                ],
                "quote": "All existing tokens will continue to work."
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://github.com/Medium/medium-api-docs"
                ],
                "quote": "The Medium API is no longer supported."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.medium_existing_entitlement",
                "detail": "Medium no longer issues integration tokens or accepts new API integrations. Its archived API documents a bearer-protected current-user read. Anonymous GET /v1/me still returned HTTP 401, and Medium says existing tokens will continue to work. Keep this as legacy API evidence pending a retained owner's receipt. The help center offers public RSS as an outbound option."
            }
        ]
    }
};
